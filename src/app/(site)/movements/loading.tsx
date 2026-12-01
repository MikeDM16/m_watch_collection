/**
 * Shown while /movements resolves. Mirrors the compact header, the maker column
 * and the first rows of calibre tiles so nothing shifts when the page lands.
 */
function Bar({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-sm bg-muted ${className}`} />;
}

export default function Loading() {
  return (
    <div className="mx-auto max-w-shell px-[clamp(1rem,4vw,3.5rem)] pt-24">
      <div className="border-b border-border pb-4">
        <Bar className="h-2.5 w-48" />
      </div>

      <div className="py-10">
        <Bar className="h-12 w-[min(20rem,60%)]" />
        <Bar className="mt-4 h-3.5 w-[min(32rem,90%)]" />
        <div className="mt-6 flex gap-10">
          {[0, 1, 2].map((i) => (
            <div key={i}>
              <Bar className="h-2.5 w-16" />
              <Bar className="mt-2 h-3.5 w-10" />
            </div>
          ))}
        </div>
      </div>

      {/* The filter row: the text box and the type chips. */}
      <div className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Bar className="h-9 w-full rounded-full sm:w-72" />
        <Bar className="h-6 w-64" />
      </div>

      <div className="lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-12">
        <div className="hidden lg:block">
          {Array.from({ length: 12 }, (_, i) => (
            <Bar key={i} className="mb-3 ml-4 h-3.5 w-[70%]" />
          ))}
        </div>
        <div className="border-t border-border pt-6">
          <Bar className="h-6 w-40" />
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {Array.from({ length: 10 }, (_, i) => (
              <figure key={i} className="m-0">
                <Bar className="aspect-square w-full" />
                <Bar className="mx-auto mt-3 h-3.5 w-[70%]" />
                <Bar className="mx-auto mt-2 h-2.5 w-[50%]" />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
