const phrases = [
  "0% Commission",
  "Digital Menu",
  "AI Powered",
  "Built-in Marketing",
  "Full Ownership",
  "No Platform Lock-in",
  "Direct Orders",
  "Kitchen Integration",
];

export default function Marquee({ dark = true }: { dark?: boolean }) {
  const row = (ariaHidden: boolean) => (
    <ul
      aria-hidden={ariaHidden || undefined}
      className="flex shrink-0 items-center"
    >
      {phrases.map((p) => (
        <li
          key={p + (ariaHidden ? "-b" : "")}
          className={`flex items-center gap-6 pr-6 text-sm font-medium tracking-wide whitespace-nowrap ${
            dark ? "text-silver/70" : "text-ink-soft"
          }`}
        >
          {p}
          <span
            className={`h-1 w-1 rounded-full ${
              dark ? "bg-silver/40" : "bg-ink/30"
            }`}
          />
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className={`relative overflow-hidden border-y py-4 ${
        dark ? "border-line-dark bg-graphite" : "border-line bg-paper"
      }`}
    >
      <div className="flex w-max animate-marquee motion-reduce:animate-none">
        {row(false)}
        {row(true)}
      </div>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r ${
          dark ? "from-graphite" : "from-paper"
        } to-transparent`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l ${
          dark ? "from-graphite" : "from-paper"
        } to-transparent`}
      />
    </div>
  );
}
