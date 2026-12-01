import SiteFooter from "@/app/components/chrome/SiteFooter";

/** The movements catalogue owns its footer, like every other group under (site). */
export default function MovementsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <SiteFooter seed="movements" />
    </>
  );
}
