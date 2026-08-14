import { cn } from "@/lib/utils";

export function Logo({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <span className="flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className="grid size-9 shrink-0 place-items-center rounded-xl bg-[image:var(--gradient-accent)] shadow-[var(--shadow-glow)]"
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
          <path
            d="M5 19V5l14 14V5"
            stroke="white"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span
        className={cn(
          "font-display text-[1.05rem] font-bold tracking-tight",
          tone === "dark" ? "text-ink-foreground" : "text-foreground",
        )}
      >
        NEXORA<span className="text-primary"> TECH</span>
      </span>
    </span>
  );
}
