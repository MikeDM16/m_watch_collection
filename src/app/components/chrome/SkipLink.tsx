/**
 * "Skip to content", the first stop for the keyboard: hidden until focused,
 * then over the header. Every page with the site header has one; the 404 and
 * error pages render their own header, so they render this too.
 */
export default function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-sm focus:bg-brand focus:px-4 focus:py-2 focus:text-brand-foreground"
    >
      Skip to content
    </a>
  );
}
