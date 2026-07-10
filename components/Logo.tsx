export default function Logo({
  dark = false,
  className = "",
}: {
  dark?: boolean;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="sb-metal" x1="4" y1="2" x2="28" y2="30">
            <stop offset="0%" stopColor="#f2f4f7" />
            <stop offset="45%" stopColor="#aeb6c2" />
            <stop offset="70%" stopColor="#e6e9ee" />
            <stop offset="100%" stopColor="#8b95a5" />
          </linearGradient>
        </defs>
        {/* Ingot — an octagonal "bit" */}
        <path
          d="M10 2h12l8 8v12l-8 8H10l-8-8V10l8-8Z"
          fill="url(#sb-metal)"
        />
        <path
          d="M19.6 9.2c-.9-.5-2.1-.8-3.4-.8-2.9 0-4.9 1.5-4.9 3.8 0 4.4 7 3 7 5.6 0 1-.9 1.6-2.3 1.6-1.5 0-3-.6-4.1-1.5v3.3c1.1.7 2.6 1 4.1 1 3 0 5-1.5 5-3.9 0-4.5-7-3.2-7-5.6 0-.9.8-1.5 2.2-1.5 1.2 0 2.4.4 3.4 1V9.2Z"
          fill="#0b0d12"
        />
      </svg>
      <span
        className={`font-display text-[1.35rem] leading-none tracking-tight ${
          dark ? "text-silver-bright" : "text-ink"
        }`}
      >
        Silver&nbsp;Bits
      </span>
    </span>
  );
}
