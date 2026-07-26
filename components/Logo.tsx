import { cn } from "@/lib/cn";

type Props = {
  variant?: "nav" | "footer" | "hero";
  tone?: "dark" | "light";
  className?: string;
};

// Existing brand mark: stack bars + broadcast arc, Electric Cyan.
export default function Logo({ variant = "nav", tone = "light", className }: Props) {
  const sizes = { nav: "h-7", footer: "h-6", hero: "h-9" };
  const text = tone === "light" ? "text-offwhite" : "text-navy";

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
        className={cn(sizes[variant], "w-auto shrink-0")}
      >
        <rect x="4" y="6" width="20" height="2.5" fill="#00C2FF" rx="0.5" />
        <rect x="4" y="12" width="14" height="2.5" fill="#00C2FF" opacity="0.7" rx="0.5" />
        <rect x="4" y="18" width="9" height="2.5" fill="#00C2FF" opacity="0.4" rx="0.5" />
        <path
          d="M20 8 Q26 10 26 16 Q26 22 20 24"
          stroke="#00C2FF"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
          opacity="0.9"
        />
        <path
          d="M20 10 Q24 12 24 16 Q24 20 20 22"
          stroke="#00C2FF"
          strokeWidth="1.2"
          fill="none"
          strokeLinecap="round"
          opacity="0.6"
        />
      </svg>
      <span
        className={cn(
          "font-display text-xl leading-none tracking-wide",
          variant === "footer" && "text-lg",
          text
        )}
      >
        STACK <span className="text-cyan">&amp;</span> SIGNAL
      </span>
    </span>
  );
}
