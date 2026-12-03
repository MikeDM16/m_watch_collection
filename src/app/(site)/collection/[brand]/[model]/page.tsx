import Breadcrumbs from "@/app/components/common/Breadcrumbs";
import WatchTile from "@/app/components/common/WatchTile";
import { InTheJournalLine } from "@/app/components/journal/InTheJournal";
import ContactSheet from "@/app/components/model/ContactSheet";
import HeroPhoto from "@/app/components/model/HeroPhoto";
import ModelPrevNext from "@/app/components/model/ModelPrevNext";
import MovementSection from "@/app/components/model/MovementSection";
import PinnedSpecViewer, { type PinnedFrame } from "@/app/components/model/PinnedSpecViewer";
import SpecBlock from "@/app/components/model/SpecBlock";
import type { CollectionIndexEntry } from "@/app/data/collectionIndex";
import {
  BraceletInformationToDisplayTextMapping,
  CaseInformationKeyToDisplayTextMapping,
  DialInformationToDisplayTextMapping,
  ModelInformationKeyToDisplayTextMapping,
} from "@/app/data/watchDetails";
import { parseSeries } from "@/app/data/watchModels/seriesGroup";
import type { FeatureStruct } from "@/app/enums/featuresEnum";
import {
  getColumnBraceletBackgroud,
  getColumnCaseBackgroud,
  getColumnDialBackgroud,
} from "@/app/modelPage/technicalInformationUtils";
import brandsService from "@/app/services/brandsService";
import collectionService from "@/app/services/collectionService";
import {
  getExternalResource,
  getImgURLForSizeType,
  getPathParameter,
  getSaleReportImage,
  routeToCollection,
  routeToCollectionBrandModelPage,
  routeToCollectionBrandPage,
  routeToMainPageHeader,
  routeToMovement,
  SizeType,
} from "@/app/services/commonFunctions";
import { formatSaleDate } from "@/app/services/formatDate";
import journalService from "@/app/services/journalService";
import movementService from "@/app/services/movementService";
import { modelCardPath, socialCard } from "@/app/siteConfig";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

// An unknown model, or a real model under another brand's URL, is a real 404.
// Calling notFound() in the page is not enough: loading.tsx makes the response
// stream, so it would go out as a 200.
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.values(collectionService.getAllCollectionItems()).map((entry) => ({
    brand: entry.brand,
    model: entry.legend,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ brand: string; model: string }>;
}): Promise<Metadata> {
  const { brand: rawBrand, model: rawModel } = await params;
  const model = getPathParameter(rawModel);
  const entry = collectionService.getIndexEntry(model);
  if (!entry) return { title: getPathParameter(rawBrand) };

  const title = `${entry.year} ${entry.legend}`;
  const description = `${entry.legend}, ${entry.year}. ${entry.movementTitle ? `Movement: ${entry.movementTitle}. ` : ""}Photographs and full specification from the M Watch Collection archive.`;

  return {
    title,
    description,
    // Encoded: 32 legends contain a "/" ("Limited 457/1000"), which a raw
    // template would turn into an extra path segment.
    alternates: { canonical: routeToCollectionBrandModelPage(entry.brand, entry.legend) },
    // A pre-made 1200x630 card, not the square photograph, which Facebook and
    // LinkedIn crop into a strip. See socialCard.
    openGraph: {
      title,
      description,
      images: [socialCard(modelCardPath(entry.modelFile), entry.legend)],
    },
  };
}

export default async function BrandModelPage({
  params,
}: {
  params: Promise<{ brand: string; model: string }>;
}) {
  const { brand: rawBrand, model: rawModel } = await params;
  const brand = getPathParameter(rawBrand);
  const model = getPathParameter(rawModel);
  const brandDetails = brandsService.getBrandInformation(brand);
  const indexEntry = collectionService.getIndexEntry(model);

  // The index is keyed by legend alone, so the brand is checked here too.
  if (!brand || !brandDetails || !model || !indexEntry || indexEntry.brand !== brand) notFound();

  const watch = await collectionService.getModelDetails(model);
  if (!watch) notFound();

  const tech = watch.technicalData;
  const caliber = tech.movement;
  const heroSrc = getExternalResource(getImgURLForSizeType(indexEntry.srcImage, SizeType.FULL_HD));

  // The pinned photograph advances through the watch's own gallery as the
  // specification scrolls past. It makes no claim that a given frame shows the
  // case rather than the dial (nothing in the data records that); it walks the
  // photographs in order, and swaps to genuinely matching images where they do
  // exist, at the movement and the auction sheet.
  //
  const gallery = (watch.sliderImages ?? []).filter((s) => s !== indexEntry.srcImage);

  // WatchDetails.description is deprecated and deliberately not read.
  // Caliber.description and FeatureStruct.description are unrelated fields and
  // are still rendered below.
  const hasFeatures = (tech.features?.length ?? 0) > 0;

  // The stored series carries both levels as "<group> — <sub>"; the spec row
  // shows the group, since the sub-label is already a pill on every tile.
  const modelInformation = {
    ...(tech.information as unknown as Record<string, string>),
    ...(tech.information?.series ? { series: parseSeries(tech.information.series).group } : {}),
  };

  // Fibonacci strides, so each step jumps further than the last. Walking the
  // gallery 0, 1, 2, 3 showed the same angle one shutter apart and looked
  // static; widening gaps land on genuinely different shots. The small leading
  // terms (1, 1, 2) are skipped because they are the clustered ones.
  const FIB_STRIDE = [0, 3, 5, 8, 13, 21, 34, 55];
  const pickIndex = (n: number) =>
    gallery.length ? FIB_STRIDE[n % FIB_STRIDE.length] % gallery.length : 0;

  // The raw path travels with the frame. `gallery` has the hero filtered out,
  // so a stride index is not an index into `watch.sliderImages`; the raw path
  // is what maps a pinned photograph back onto the contact sheet, and it is
  // also what the lightbox takes.
  const galleryFrame = (n: number, label: string) => {
    const raw = gallery.length ? gallery[pickIndex(n)] : indexEntry.srcImage;
    return {
      key: `sec-${n}`,
      label,
      images: [
        {
          src: getExternalResource(getImgURLForSizeType(raw, SizeType.GALLERY)),
          alt: watch.title,
          raw,
        },
      ],
    };
  };

  // Sections are pushed in render order, so each one takes the next gallery
  // photograph and the page and the viewer cannot drift apart.
  const frames: PinnedFrame[] = [];
  const pushSection = (label: string) => {
    const f = galleryFrame(frames.length, label);
    frames.push(f);
    return f.key;
  };

  const keyFeatures = hasFeatures ? pushSection("Features") : null;
  const keyModel = pushSection("Model");
  const keyCase = pushSection("Case");
  const keyDial = pushSection("Dial");
  const keyBracelet = pushSection("Bracelet");

  // The movement block cycles through every movement photograph it has. Those
  // are a separate album from the watch's own, so zooming one pages through the
  // movement set rather than the record it is not part of. The fallback frame
  // is a gallery photograph, so it goes back to the record like the rest.
  const keyMovement = "movement";
  const hasMovementImages = (caliber.sliderImages?.length ?? 0) > 0;
  const movementImages = hasMovementImages
    ? caliber.sliderImages
    : [gallery[0] ?? indexEntry.srcImage];
  frames.push({
    key: keyMovement,
    label: caliber.title,
    images: movementImages.map((raw) => ({
      src: getExternalResource(getImgURLForSizeType(raw, SizeType.GALLERY)),
      alt: `${caliber.title} movement`,
      raw,
    })),
    zoomSet: hasMovementImages ? caliber.sliderImages : undefined,
  });

  const keySale = "sale";
  if (watch.saleReport) {
    const saleRaw = getSaleReportImage(indexEntry.srcImage);
    frames.push({
      key: keySale,
      label: "Sale report",
      // zoomSet null: saleReport.JPG is served full-size and deliberately has
      // no size variants (scripts/README.md), so the lightbox's five-tier
      // srcSet would be four 404s. The listing has its own link in the hero.
      images: [{ src: getExternalResource(saleRaw), alt: "Auction listing", raw: saleRaw }],
      zoomSet: null,
    });
  }

  // The brand's watches as its page lists them, year newest first: the pager's
  // order, and the pool for "More from".
  const brandModels = collectionService
    .getCollectionModelsByBrand(brand, false)
    .flatMap((g) => g.subGroups.flatMap((s) => s.models));
  const position = brandModels.findIndex((e) => e.legend === indexEntry.legend);
  const older = brandModels[position + 1];
  const newer = position > 0 ? brandModels[position - 1] : undefined;

  // Related pieces, nearest in year first: the same registered calibre in any
  // brand, then the rest of the brand, its own series first. A watch shown in
  // the first row is not repeated in the second.
  const RELATED = 6;
  const nearest = (a: CollectionIndexEntry, b: CollectionIndexEntry) =>
    Math.abs(a.year - indexEntry.year) - Math.abs(b.year - indexEntry.year) || b.year - a.year;
  const sameCalibreAll = indexEntry.movementSlug
    ? movementService
        .getWatches(indexEntry.movementSlug)
        .filter((e) => e.legend !== indexEntry.legend)
    : [];
  const sameCalibre = [...sameCalibreAll].sort(nearest).slice(0, RELATED);
  const shown = new Set(sameCalibre.map((e) => e.legend));
  const group = parseSeries(indexEntry.series).group;
  const inGroup = (e: CollectionIndexEntry) =>
    group !== "" && parseSeries(e.series).group === group ? 1 : 0;
  const brandRest = brandModels.filter(
    (e) => e.legend !== indexEntry.legend && !shown.has(e.legend),
  );
  const moreFromBrand = [...brandRest]
    .sort((a, b) => inGroup(b) - inGroup(a) || nearest(a, b))
    .slice(0, RELATED);

  // A registered calibre has its own page; an inline movement has none.
  const calibreHref = indexEntry.movementSlug
    ? routeToMovement(indexEntry.movementSlug)
    : undefined;

  const glance: { label: string; value?: string; href?: string }[] = [
    { label: "Diameter", value: tech.case?.diameter },
    { label: "Movement", value: tech.information?.movementType },
    { label: "Calibre", value: caliber.title, href: calibreHref },
    { label: "Water res.", value: tech.case?.waterResistance },
  ];

  return (
    <>
      <div className="mx-auto max-w-shell px-[clamp(1rem,4vw,3.5rem)] pt-24">
        <div className="flex flex-wrap items-center gap-4 border-b border-border pb-4">
          <Breadcrumbs
            items={[
              { label: "M Watch Collection", href: routeToMainPageHeader() },
              { label: "Collection", href: routeToCollection() },
              { label: brand, href: routeToCollectionBrandPage(brand) },
              { label: indexEntry.legend },
            ]}
          />
          {brandDetails.logoImg && (
            <Link
              href={routeToCollectionBrandPage(brand)}
              className="ml-auto shrink-0"
              aria-label={`All ${brand} models`}
            >
              {/* Sized box plus `fill` — see the note on the brand page. */}
              <span className="relative block h-6 w-[110px]">
                <Image
                  src={getExternalResource(brandDetails.logoImg)}
                  alt={brand}
                  fill
                  unoptimized
                  className="logo-mono object-contain object-right"
                />
              </span>
            </Link>
          )}
          {/* The local editor for this watch. NODE_ENV is inlined at build, so a
              production build renders nothing here. */}
          {process.env.NODE_ENV !== "production" && (
            <Link
              href={`/admin/models?file=${encodeURIComponent(indexEntry.modelFile)}`}
              className={cn(
                "lab shrink-0 text-muted-foreground no-underline transition-colors hover:text-brand",
                !brandDetails.logoImg && "ml-auto",
              )}
            >
              Edit
            </Link>
          )}
        </div>

        {/* Hero plate */}
        <section className="grid items-center gap-8 py-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
          {/* A client component that opens the viewer. Its <Image> is
              unoptimized: see the note on getExternalResource. Vercel's own
              /_next/image endpoint is 402ing every cache MISS right now (the
              account is over its monthly transformation quota, and changing
              the origin URL busts every existing cache key), so this bypasses
              it rather than depend on quota or plan. The source is already a
              correctly-sized, optimised JPEG from
              scripts/images/2_make_variants.py — this ships that file directly
              instead of a Vercel-recompressed WebP. */}
          <HeroPhoto
            src={heroSrc}
            raw={indexEntry.srcImage}
            photos={watch.sliderImages ?? []}
            alt={watch.title}
          />

          <div>
            <p className="lab">
              {indexEntry.year} · {brand}
            </p>
            <h1 className="mt-2 font-display text-display-l font-medium">{watch.title}</h1>
            {tech.information?.catalogueReference && (
              <p className="num mt-2 text-sm text-muted-foreground">
                {tech.information.catalogueReference}
              </p>
            )}

            <dl className="mt-8 grid grid-cols-2 gap-px border border-border bg-border">
              {glance
                .filter((g) => g.value)
                .map((g) => (
                  <div key={g.label} className="bg-background p-3">
                    <dt className="lab">{g.label}</dt>
                    <dd className="num mt-1 text-sm">
                      {g.href ? (
                        <Link
                          href={g.href}
                          className="text-brand underline-offset-4 hover:underline"
                        >
                          {g.value}
                        </Link>
                      ) : (
                        g.value
                      )}
                    </dd>
                  </div>
                ))}
            </dl>

            {watch.saleReport && (
              <div className="mt-6 flex flex-wrap items-baseline gap-3 border-t border-border pt-4">
                <span className="num text-xl font-medium text-brand">
                  €{watch.saleReport.price.toLocaleString("en-GB")}
                </span>
                <span className="num text-xs text-muted-foreground">
                  Sold {formatSaleDate(watch.saleReport.date)}
                </span>
                {watch.saleReport.url && (
                  <Link
                    href={watch.saleReport.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lab ml-auto text-brand underline-offset-4 hover:underline"
                  >
                    View the lot
                  </Link>
                )}
              </div>
            )}

            {/* Sent back to the seller, or gone with no public sale record: no price to show. */}
            {!watch.saleReport && (watch.returned || watch.sold) && (
              <div className="mt-6 border-t border-border pt-4">
                <span className="num text-xs text-muted-foreground">Sold</span>
              </div>
            )}

            <InTheJournalLine featuring={journalService.getFeaturing(indexEntry.modelFile)} />
          </div>
        </section>

        {/* The whole photographic record, before the detail. The page reads as:
            this is the watch, here is everything I photographed, now the specs. */}
        <ContactSheet images={watch.sliderImages ?? []} />

        {/* Pinned viewer: photograph left, specification right */}
        <PinnedSpecViewer frames={frames} photos={watch.sliderImages ?? []}>
          {tech.features?.length > 0 && (
            <section data-frame={keyFeatures!} className="border-t border-border pt-6">
              <h2 className="font-display text-lg font-medium tracking-tight">Features</h2>
              <div className="mt-4 grid gap-5 sm:grid-cols-2">
                {tech.features.filter(Boolean).map((f: string | FeatureStruct, i: number) =>
                  typeof f === "string" ? (
                    <div key={`f-${i}`}>
                      <p className="text-sm font-medium">{f}</p>
                    </div>
                  ) : (
                    <div key={`f-${i}`}>
                      <p className="text-sm font-medium">{f.name}</p>
                      <p className="mt-1 text-[0.82rem] leading-relaxed text-muted-foreground">
                        {f.description}
                      </p>
                    </div>
                  ),
                )}
              </div>
            </section>
          )}

          <div data-frame={keyModel}>
            <SpecBlock
              title="Model"
              values={modelInformation}
              labels={ModelInformationKeyToDisplayTextMapping}
            />
          </div>

          <div data-frame={keyCase}>
            <SpecBlock
              title="Case"
              values={tech.case as unknown as Record<string, string>}
              labels={CaseInformationKeyToDisplayTextMapping}
              image={getColumnCaseBackgroud(tech)}
              imageAlt=""
            />
          </div>

          <div data-frame={keyDial}>
            <SpecBlock
              title="Dial"
              values={tech.dial as unknown as Record<string, string>}
              labels={DialInformationToDisplayTextMapping}
              image={getColumnDialBackgroud(tech)}
              imageAlt=""
            />
          </div>

          <div data-frame={keyBracelet}>
            <SpecBlock
              title="Bracelet"
              values={tech.bracelet as unknown as Record<string, string>}
              labels={BraceletInformationToDisplayTextMapping}
              image={getColumnBraceletBackgroud(tech.bracelet)}
              imageAlt=""
            />
          </div>

          <div data-frame={keyMovement}>
            <MovementSection
              caliber={caliber}
              title={`Movement · ${caliber.title}`}
              titleHref={calibreHref}
            />
          </div>

          {watch.saleReport && (
            <section data-frame={keySale} className="border-t border-border pt-6">
              <h2 className="font-display text-lg font-medium tracking-tight">Sale report</h2>
              <dl className="mt-4 grid gap-2">
                <div className="flex flex-wrap items-baseline gap-x-4">
                  <dt className="lab min-w-[9.5rem] flex-none">Hammer price</dt>
                  <dd className="num text-spec text-brand">
                    €{watch.saleReport.price.toLocaleString("en-GB")}
                  </dd>
                </div>
                <div className="flex flex-wrap items-baseline gap-x-4">
                  <dt className="lab min-w-[9.5rem] flex-none">Date</dt>
                  <dd className="num text-spec">{formatSaleDate(watch.saleReport.date)}</dd>
                </div>
              </dl>
              {watch.saleReport.url && (
                <Link
                  href={watch.saleReport.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lab mt-4 inline-block text-brand underline-offset-4 hover:underline"
                >
                  Original auction lot
                </Link>
              )}
            </section>
          )}
        </PinnedSpecViewer>

        <ModelPrevNext older={older} newer={newer} brand={brand} />

        {sameCalibre.length > 0 && (
          <RelatedRow
            title={`Also with the ${indexEntry.movementTitle}`}
            entries={sameCalibre}
            all={
              calibreHref && sameCalibreAll.length > sameCalibre.length
                ? { href: calibreHref, label: `All ${sameCalibreAll.length + 1}` }
                : undefined
            }
          />
        )}

        {moreFromBrand.length > 0 && (
          <RelatedRow
            title={`More from ${brand}`}
            entries={moreFromBrand}
            all={
              brandRest.length > moreFromBrand.length
                ? { href: routeToCollectionBrandPage(brand), label: `All ${brandModels.length}` }
                : undefined
            }
          />
        )}
      </div>
    </>
  );
}

/** A row of related watches, with a link to the full list when it is longer. */
function RelatedRow({
  title,
  entries,
  all,
}: {
  title: string;
  entries: CollectionIndexEntry[];
  all?: { href: string; label: string };
}) {
  return (
    <section className="mt-16 border-t border-border pt-8">
      <div className="flex flex-wrap items-baseline gap-4">
        <h2 className="font-display text-title">{title}</h2>
        {all && (
          <Link
            href={all.href}
            className="lab ml-auto text-brand no-underline underline-offset-4 hover:underline"
          >
            {all.label} →
          </Link>
        )}
      </div>
      <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
        {entries.map((e) => (
          <WatchTile
            key={e.legend}
            brand={e.brand}
            legend={e.legend}
            year={e.year}
            srcImage={e.srcImage}
            hoverSrc={e.hoverSrc}
            sold={e.saleReport !== null || e.returned || e.sold}
          />
        ))}
      </div>
    </section>
  );
}
