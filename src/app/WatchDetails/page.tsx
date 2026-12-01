import { notFound, redirect } from "next/navigation";

import { brandsDB } from "../data/brands";
import { routeToCollectionBrandPage } from "../services/commonFunctions";

/**
 * Legacy URL support. The old app linked a watch as
 *   /WatchDetails?model=<year> <brand> <model>
 * so the brand, one or two words after the year, is resolved and the visitor
 * sent to its page. Anything else is a real 404.
 *
 * A server page on purpose. This used to run in the root not-found page, a
 * client component bundled into every page, which put the whole brand list in
 * every visitor's JavaScript.
 */
export default async function WatchDetails({
  searchParams,
}: {
  searchParams: Promise<{ model?: string | string[] }>;
}) {
  const { model } = await searchParams;
  const words = (Array.isArray(model) ? model[0] : model)?.split(" ") ?? [];

  for (const brand of [words[1], words.slice(1, 3).join(" ")]) {
    if (brand && brandsDB.some((b) => b.name === brand)) {
      redirect(routeToCollectionBrandPage(brand));
    }
  }

  notFound();
}
