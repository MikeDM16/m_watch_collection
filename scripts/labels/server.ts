/**
 * server.ts — the label editor: `npm run labels` opens it in the browser.
 *
 * A table of labels, each filled from a catalogue model (every model file,
 * hidden ones included) and editable, with the brands, case materials,
 * movement types and calibres offered as you type; and beside it the sheet
 * exactly as it prints (sheet.ts), checked card by card for the 3 mm safe
 * area. Save writes scripts/labels/labels.json; Make PDF saves and writes the
 * PDFs (pdf.ts) to scripts/labels/out/.
 *
 * Local only: it listens on 127.0.0.1, answers only requests addressed to
 * that host (no DNS rebinding), and takes POSTs only as JSON from its own
 * page (no cross-site writes). The one file it writes is labels.json.
 *
 * Usage: npm run labels              (Ctrl+C to stop)
 *        npm run labels -- --no-open (don't open the browser)
 *
 * `npm run labels` runs under `tsx watch`: a change to any file it loads
 * (this, sheet.ts, logos.ts, the catalogue…) or to editor.html or
 * preview.html restarts it, and the open pages, listening on /api/events, see
 * the new server and reload (the editor after the next Save when it has
 * unsaved changes). The browser opens on the first start only.
 */

import { spawn } from "child_process";
import fs from "fs";
import http from "http";
import path from "path";

import { loadCatalogue, type Catalogue } from "./catalogue";
import { getLogo } from "./logos";
import { FitError, LABELS_DIR, OUT_DIR, readLabels, renderPdfs, writeLabels } from "./pdf";
import { buildSheetHtml, OUT_NAME, type LabelEntry, type Mode } from "./sheet";

const FIRST_PORT = 4590;
const EDITOR_FILE = path.join(LABELS_DIR, "editor.html");
/** The sheets alone, for a window beside the editor (its "Preview window" button). */
const PREVIEW_FILE = path.join(LABELS_DIR, "preview.html");
const FONTS_DIR = path.join(LABELS_DIR, "fonts");
const OUT_FILES = new Set(Object.values(OUT_NAME).flatMap((n) => [`${n}.pdf`, `${n}.png`]));
const MAX_BODY = 2_000_000;
const MAX_LABELS = 150;
/** This server's start: a page that loaded from an older one reloads. */
const BOOT = String(Date.now());
/** Holds the watcher's process id, so a restart under `tsx watch` doesn't open another tab. */
const SESSION_FILE = path.join(OUT_DIR, ".editor-session");

class HttpError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

function send(
  res: http.ServerResponse,
  status: number,
  type: string,
  body: string | Buffer,
  cache = "no-store",
) {
  res.writeHead(status, {
    "Content-Type": type,
    "Cache-Control": cache,
    "X-Content-Type-Options": "nosniff",
  });
  res.end(body);
}

const sendJson = (res: http.ServerResponse, status: number, data: unknown) =>
  send(res, status, "application/json; charset=utf-8", JSON.stringify(data));

function readBody(req: http.IncomingMessage): Promise<unknown> {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks: Buffer[] = [];
    req.on("data", (c: Buffer) => {
      size += c.length;
      if (size > MAX_BODY) {
        reject(new HttpError(413, "Too large"));
        req.destroy();
      } else chunks.push(c);
    });
    req.on("end", () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf-8")));
      } catch {
        reject(new HttpError(400, "Not JSON"));
      }
    });
    req.on("error", reject);
  });
}

const FIELDS = [
  "brand",
  "year",
  "model",
  "size",
  "material",
  "movement",
  "calibre",
  "jewels",
  "beat",
] as const;

/** Labels as the page sent them, kept to known string fields of sane length. */
function cleanLabels(x: unknown): LabelEntry[] {
  if (!Array.isArray(x)) throw new HttpError(400, "labels must be a list");
  if (x.length > MAX_LABELS) throw new HttpError(400, `At most ${MAX_LABELS} labels`);
  return x.map((raw) => {
    const e = (raw ?? {}) as Record<string, unknown>;
    const str = (v: unknown) => (typeof v === "string" ? v.slice(0, 200) : "");
    const scale = Number(e.logoScale);
    const edition = str(e.edition).trim().slice(0, 60);
    return {
      ...(typeof e.source === "string" && e.source ? { source: e.source.slice(0, 200) } : {}),
      ...(Object.fromEntries(FIELDS.map((k) => [k, str(e[k])])) as Omit<
        LabelEntry,
        "source" | "edition" | "logoScale" | "logoBlack"
      >),
      ...(edition ? { edition } : {}),
      logoScale: Number.isFinite(scale)
        ? Math.min(2.5, Math.max(0.3, Math.round(scale * 100) / 100))
        : 1,
      ...(e.logoBlack === true ? { logoBlack: true } : {}),
    };
  });
}

function cleanMode(x: unknown): Mode {
  return x === "none" ? "none" : "gold";
}

let busy: Promise<unknown> = Promise.resolve();
/** One PDF at a time. */
function serial<T>(task: () => Promise<T>): Promise<T> {
  const next = busy.then(task, task);
  busy = next.catch(() => undefined);
  return next;
}

function openBrowser(url: string) {
  const [cmd, args] =
    process.platform === "win32"
      ? ["cmd", ["/c", "start", "", url]]
      : process.platform === "darwin"
        ? ["open", [url]]
        : ["xdg-open", [url]];
  spawn(cmd, args, { detached: true, stdio: "ignore", windowsHide: true }).unref();
}

/** True on the first start of `npm run labels`, false when `tsx watch` restarts it. */
function firstStart(): boolean {
  const session = String(process.ppid);
  const last = fs.existsSync(SESSION_FILE) ? fs.readFileSync(SESSION_FILE, "utf-8") : "";
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(SESSION_FILE, session);
  return last !== session;
}

function listen(server: http.Server, port: number): Promise<number> {
  return new Promise((resolve, reject) => {
    const onError = (err: NodeJS.ErrnoException) => {
      server.off("listening", onListening);
      if (err.code === "EADDRINUSE" && port < FIRST_PORT + 10) resolve(listen(server, port + 1));
      else reject(err);
    };
    const onListening = () => {
      server.off("error", onError);
      resolve(port);
    };
    server.once("error", onError);
    server.once("listening", onListening);
    server.listen(port, "127.0.0.1");
  });
}

async function main() {
  const started = Date.now();
  console.log("Reading the catalogue…");
  const catalogue: Catalogue = await loadCatalogue();
  console.log(
    `  ${catalogue.models.length} models, ${catalogue.brands.length} brands with logos, ` +
      `${catalogue.calibres.length} calibres (${((Date.now() - started) / 1000).toFixed(1)} s)`,
  );

  let port = FIRST_PORT;
  const hosts = () => new Set([`127.0.0.1:${port}`, `localhost:${port}`]);
  const origins = () => new Set([`http://127.0.0.1:${port}`, `http://localhost:${port}`]);

  // Open pages, told which server they talk to; a comment now and then keeps them connected.
  const listeners = new Set<http.ServerResponse>();
  setInterval(() => listeners.forEach((r) => r.write(": ping\n\n")), 30_000).unref();

  const server = http.createServer(async (req, res) => {
    try {
      if (!hosts().has(req.headers.host ?? "")) throw new HttpError(421, "Wrong host");
      const url = new URL(req.url ?? "/", `http://${req.headers.host}`);

      if (req.method === "GET") {
        if (url.pathname === "/") {
          return send(res, 200, "text/html; charset=utf-8", fs.readFileSync(EDITOR_FILE));
        }
        if (url.pathname === "/preview") {
          return send(res, 200, "text/html; charset=utf-8", fs.readFileSync(PREVIEW_FILE));
        }
        if (url.pathname === "/api/state") {
          return sendJson(res, 200, { labels: readLabels(), catalogue, boot: BOOT });
        }
        if (url.pathname === "/api/events") {
          res.writeHead(200, {
            "Content-Type": "text/event-stream",
            "Cache-Control": "no-store",
            "X-Content-Type-Options": "nosniff",
          });
          res.write(`retry: 1000\nevent: boot\ndata: ${BOOT}\n\n`);
          listeners.add(res);
          req.on("close", () => listeners.delete(res));
          return;
        }
        if (url.pathname.startsWith("/fonts/")) {
          const name = decodeURIComponent(url.pathname.slice("/fonts/".length));
          if (!fs.readdirSync(FONTS_DIR).includes(name)) throw new HttpError(404, "Not found");
          return send(
            res,
            200,
            "font/woff2",
            fs.readFileSync(path.join(FONTS_DIR, name)),
            "max-age=86400",
          );
        }
        if (url.pathname === "/logo") {
          const logo = await getLogo(
            url.searchParams.get("brand") ?? "",
            url.searchParams.get("black") === "1",
          );
          if (!logo) throw new HttpError(404, "No logo");
          // Not cached: a restarted editor may draw a logo differently.
          return send(res, 200, "image/png", logo.png);
        }
        if (url.pathname.startsWith("/out/")) {
          const name = url.pathname.slice("/out/".length);
          const file = path.join(OUT_DIR, name);
          if (!OUT_FILES.has(name) || !fs.existsSync(file)) throw new HttpError(404, "Not found");
          return send(
            res,
            200,
            name.endsWith(".pdf") ? "application/pdf" : "image/png",
            fs.readFileSync(file),
          );
        }
        throw new HttpError(404, "Not found");
      }

      if (req.method === "POST") {
        if (!origins().has(req.headers.origin ?? ""))
          throw new HttpError(403, "Cross-site request refused");
        if (!(req.headers["content-type"] ?? "").startsWith("application/json")) {
          throw new HttpError(415, "JSON only");
        }
        const body = (await readBody(req)) as { labels?: unknown; mode?: unknown };
        const labels = cleanLabels(body.labels);

        if (url.pathname === "/api/preview") {
          const logos = await Promise.all(labels.map((l) => getLogo(l.brand, !!l.logoBlack)));
          const html = buildSheetHtml({
            entries: labels,
            logos,
            logoSrc: (i) =>
              `/logo?brand=${encodeURIComponent(labels[i].brand)}${labels[i].logoBlack ? "&black=1" : ""}`,
            mode: cleanMode(body.mode),
            fontBase: "/fonts/",
            preview: true,
          });
          return sendJson(res, 200, { html });
        }
        if (url.pathname === "/api/save") {
          writeLabels(labels);
          console.log(`Saved ${labels.length} labels`);
          return sendJson(res, 200, { ok: true });
        }
        if (url.pathname === "/api/pdf") {
          writeLabels(labels);
          try {
            const result = await serial(() => renderPdfs(labels, ["none", "gold"]));
            console.log(`PDFs written: ${result.files.join(", ")}`);
            return sendJson(res, 200, {
              files: result.files.map((f) => `/out/${path.basename(f)}`),
              notes: result.notes,
            });
          } catch (err) {
            if (err instanceof FitError) return sendJson(res, 422, { problems: err.problems });
            throw err;
          }
        }
        throw new HttpError(404, "Not found");
      }
      throw new HttpError(405, "Method not allowed");
    } catch (err) {
      const status = err instanceof HttpError ? err.status : 500;
      if (status === 500) console.error(err);
      sendJson(res, status, { error: err instanceof Error ? err.message : String(err) });
    }
  });

  port = await listen(server, FIRST_PORT);
  const url = `http://127.0.0.1:${port}/`;
  console.log(`Label editor: ${url}  (Ctrl+C to stop)`);
  if (firstStart() && !process.argv.includes("--no-open")) openBrowser(url);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
