import { COHOSTS } from "@/lib/partner-events";

/**
 * Equal-weight co-host lockup. Both names share one size, weight and colour.
 * Text lockup because no approved logo marks are on file for both hosts.
 */
export function CoHostLockup({
  tone = "dark",
  center = false,
  className = "",
}: {
  tone?: "dark" | "light";
  center?: boolean;
  className?: string;
}) {
  const text = tone === "dark" ? "text-[#fbf3e4]" : "text-[#10261f]";
  const muted = tone === "dark" ? "text-[#fbf3e4]/80" : "text-[#10261f]/75";
  const rule = tone === "dark" ? "bg-[#fbf3e4]/40" : "bg-[#10261f]/35";
  return (
    <p className={`flex flex-wrap items-center gap-x-3 gap-y-1 ${center ? "justify-center text-center" : ""} ${className}`}>
      <span className={`text-[11px] font-bold uppercase tracking-[0.18em] ${muted}`}>
        Co-hosted by
      </span>
      <span className={`flex flex-wrap items-center gap-x-3 gap-y-0.5 font-serif text-base font-semibold sm:text-lg ${center ? "justify-center" : ""} ${text}`}>
        <span>{COHOSTS[0].name}</span>
        <span aria-hidden="true" className={`hidden h-4 w-px sm:block ${rule}`} />
        <span className="sr-only"> and </span>
        <span>{COHOSTS[1].name}</span>
      </span>
    </p>
  );
}
