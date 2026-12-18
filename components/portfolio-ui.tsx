import Image from "next/image";
import type { ReactNode } from "react";

export const shell = "mx-auto w-full max-w-6xl px-5 sm:px-8";

export function Arrow() {
  return (
    <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
      ↗
    </span>
  );
}

export function SectionHeading({ label, title, sub }: { label: string; title: string; sub?: string }) {
  return (
    <div className="mb-10 sm:mb-14">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{label}</p>
      <h2 className="mt-3 font-serif text-4xl tracking-tight sm:text-5xl">{title}</h2>
      {sub ? <p className="mt-4 max-w-2xl text-lg text-muted">{sub}</p> : null}
    </div>
  );
}

export function Tag({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <li
      className={`rounded-full border px-3 py-1 font-mono text-[11px] ${
        dark ? "border-white/20 text-white/80" : "border-line text-muted"
      }`}
    >
      {children}
    </li>
  );
}

export function Shot({
  src,
  alt,
  sizes,
  dark = false,
  width = 1440,
  height = 900,
}: {
  src: string;
  alt: string;
  sizes: string;
  dark?: boolean;
  width?: number;
  height?: number;
}) {
  return (
    <div
      className={`overflow-hidden rounded-xl border shadow-[0_24px_60px_-30px_rgba(23,32,58,0.55)] ${
        dark ? "border-white/15 bg-white/10" : "border-line bg-card"
      }`}
    >
      <div aria-hidden="true" className={`flex h-7 items-center gap-1.5 border-b px-3 ${dark ? "border-white/15" : "border-line"}`}>
        {[0, 1, 2].map((i) => (
          <span key={i} className={`size-2 rounded-full ${dark ? "bg-white/30" : "bg-line"}`} />
        ))}
      </div>
      <Image src={src} alt={alt} width={width} height={height} sizes={sizes} className="h-auto w-full" />
    </div>
  );
}

export function Phone({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="overflow-hidden rounded-[14%/7%] border-[3px] border-navy bg-navy shadow-[0_18px_40px_-18px_rgba(23,32,58,0.7)]">
      <Image src={src} alt={alt} width={780} height={1600} sizes="140px" className="h-auto w-full" />
    </div>
  );
}
