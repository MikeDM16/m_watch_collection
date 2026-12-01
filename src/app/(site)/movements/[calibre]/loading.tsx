/**
 * Shown while a calibre page resolves. Mirrors its breadcrumb row and hero
 * plate, so the catalogue's skeleton never stands in for it.
 */
function Bar({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-sm bg-muted ${className}`} />;
}

export default function Loading() {
  return (
    <div className="mx-auto max-w-shell px-[clamp(1rem,4vw,3.5rem)] pt-24">
      <div className="border-b border-border pb-4">
        <Bar className="h-2.5 w-64" />
      </div>

      <div className="grid items-center gap-8 py-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
        <Bar className="aspect-square max-h-[58vh] w-full" />
        <div>
          <Bar className="h-2.5 w-24" />
          <Bar className="mt-3 h-12 w-[min(22rem,80%)]" />
          <Bar className="mt-3 h-3.5 w-28" />
          <div className="mt-8 grid grid-cols-2 gap-px">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="p-3">
                <Bar className="h-2.5 w-16" />
                <Bar className="mt-2 h-3.5 w-24" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
