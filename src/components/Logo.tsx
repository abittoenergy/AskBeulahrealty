export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M3 21 24 5l21 16"
        stroke="#e7b92c"
        strokeWidth="4"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M10 19v17h28V19"
        stroke="#e7b92c"
        strokeWidth="4"
        strokeLinecap="square"
      />
      <rect x="19.5" y="22" width="9" height="14" fill="#e7b92c" />
    </svg>
  );
}

export function Logo({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <span className="inline-flex items-center gap-3">
      <LogoMark className="h-9 w-auto" />
      <span className="flex flex-col leading-none">
        <span
          className={`text-xl font-extrabold uppercase tracking-tight ${
            tone === "light" ? "text-white" : "text-plum-800"
          }`}
        >
          AskBeulah
        </span>
        <span className="mt-1 text-[0.62rem] font-bold uppercase tracking-[0.5em] text-gold-400">
          Realty
        </span>
      </span>
    </span>
  );
}
