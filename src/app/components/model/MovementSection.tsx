import SpecBlock from "@/app/components/model/SpecBlock";
import {
  CaliberTechinicalDetailskeyToDisplayTextmappings,
  type Caliber,
} from "@/app/data/caliberTypes";
import { resolveUsefulLink } from "@/app/services/commonFunctions";
import Link from "next/link";

/**
 * A calibre's specification, description and useful links. One block for the
 * model page's Movement section and the calibre page, so the two cannot drift.
 */
export default function MovementSection({
  caliber,
  title,
  titleHref,
}: {
  caliber: Pick<Caliber, "details" | "description" | "usefullLinks">;
  title: string;
  titleHref?: string;
}) {
  const links = Object.entries(caliber.usefullLinks ?? {});

  return (
    <>
      <SpecBlock
        title={title}
        titleHref={titleHref}
        values={caliber.details as unknown as Record<string, string>}
        labels={CaliberTechinicalDetailskeyToDisplayTextmappings}
      />
      {caliber.description && (
        <p className="mt-4 max-w-[65ch] whitespace-pre-line text-[0.88rem] leading-relaxed text-muted-foreground">
          {caliber.description}
        </p>
      )}
      {links.length > 0 && (
        <ul className="mt-4 flex list-none flex-wrap gap-x-6 gap-y-2 p-0">
          {links.map(([label, href]) => (
            <li key={href}>
              <Link
                href={resolveUsefulLink(href)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-brand underline-offset-4 hover:underline"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
