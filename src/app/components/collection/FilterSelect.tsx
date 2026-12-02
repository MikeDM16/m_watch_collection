export interface FilterOption {
  value: string;
  label: string;
  /** Watches behind this option under the other filters. */
  count: number;
}

/**
 * One filter in /collection's column: a label over a native dropdown, styled
 * like the search box. Native on purpose: on a phone it opens the system
 * picker, and no custom popup can be clipped by the column's own scroll.
 */
export default function FilterSelect({
  id,
  label,
  value,
  allLabel,
  options,
  onChange,
}: {
  id: string;
  label: string;
  value: string | null;
  /** The empty choice: "All brands", "Any". */
  allLabel: string;
  options: FilterOption[];
  onChange: (value: string | null) => void;
}) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="lab mb-1.5 block">
        {label}
      </label>
      <span className="relative block">
        <select
          id={id}
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value || null)}
          className="h-9 w-full appearance-none truncate rounded-full border border-border bg-background pl-4 pr-8 text-sm [&>option]:bg-background [&>option]:text-foreground"
        >
          <option value="">{allLabel}</option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label} ({o.count})
            </option>
          ))}
        </select>
        <span
          aria-hidden
          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[0.6rem] text-muted-foreground"
        >
          &#9662;
        </span>
      </span>
    </div>
  );
}
