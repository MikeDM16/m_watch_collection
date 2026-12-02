/**
 * A movement's type in one word, for tiles and filter chips: a calibre's
 * `details.type` on /movements, a watch's `information.movementType` on
 * /collection. One mapping, so the two pages agree.
 *
 * Meca-quartz and solar count as quartz. Anything else (the one Dynotron, an
 * electronically controlled balance) has no kind and shows only under "All".
 */
export type MovementKind = "Manual" | "Automatic" | "Quartz";

export function toMovementKind(type: string | undefined | null): MovementKind | null {
  if (!type) return null;
  if (/automatic/i.test(type)) return "Automatic";
  if (/quartz|solar/i.test(type)) return "Quartz";
  if (/mechanical|manual|hand/i.test(type)) return "Manual";
  return null;
}
