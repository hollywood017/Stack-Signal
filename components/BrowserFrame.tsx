import Image from "next/image";
import { cn } from "@/lib/cn";

type Props = {
  src: string;
  alt: string;
  url: string;
  /** Chrome-bar label — defaults to the business name, not the raw URL */
  label?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

// Screenshot inside a minimal browser chrome — the proof artifact.
export default function BrowserFrame({ src, alt, url, label, className, sizes, priority }: Props) {
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-md border border-navy/10 bg-void shadow-deep",
        className
      )}
    >
      <div className="flex items-center gap-2 border-b border-offwhite/10 bg-navy px-3 py-2">
        <span className="flex gap-1.5" aria-hidden>
          <i className="h-2 w-2 rounded-full bg-offwhite/25" />
          <i className="h-2 w-2 rounded-full bg-offwhite/25" />
          <i className="h-2 w-2 rounded-full bg-cyan/60" />
        </span>
        <span className="ml-1 truncate rounded-sm bg-void/60 px-2 py-0.5 font-mono text-[0.6rem] text-offwhite/60">
          {label ?? url.replace("https://", "")}
        </span>
      </div>
      <div className="relative aspect-[16/11] w-full">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes ?? "(min-width: 768px) 40vw, 90vw"}
          priority={priority}
          className="object-cover object-top"
        />
      </div>
    </figure>
  );
}
