import { SITE_URL } from "@/app/siteConfig";
import Link from "next/link";

/** An absolute URL for the JSON-LD. Home's "/#" loses its empty fragment. */
function absolute(href: string) {
  const url = new URL(href, SITE_URL);
  if (!url.hash) url.hash = "";
  return url.href;
}

export interface Crumb {
  label: string;
  href?: string;
}

/**
 * Breadcrumb trail. `onPhoto` renders it against the scrim inside a hero band;
 * the default renders it on the page surface.
 *
 * It also writes the trail as schema.org BreadcrumbList JSON-LD, so search
 * results can show the path instead of the URL. The last crumb is the page
 * itself and, as schema.org allows, carries no URL.
 */
export default function Breadcrumbs({
  items,
  onPhoto = false,
}: {
  items: Crumb[];
  onPhoto?: boolean;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href && { item: absolute(c.href) }),
    })),
  };

  return (
    <nav aria-label="Breadcrumb">
      <script
        type="application/ld+json"
        // Escaped as the Next guide does: a "<" in a label cannot close the tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <ol
        className={`m-0 flex list-none flex-wrap items-center gap-x-2 gap-y-1 p-0 font-mono text-[0.62rem] uppercase tracking-[0.1em] ${
          onPhoto ? "text-scrim-foreground/75" : "text-muted-foreground"
        }`}
      >
        {items.map((c, i) => (
          <li key={`${c.label}-${i}`} className="flex items-center gap-2">
            {c.href ? (
              <Link href={c.href} className="no-underline transition-colors hover:text-brand">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page">{c.label}</span>
            )}
            {i < items.length - 1 && <span aria-hidden>/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
