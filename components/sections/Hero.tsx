import Image from "next/image";
import { Arrow, shell } from "@/components/portfolio-ui";
import { facts, profile } from "@/lib/data";

export function Hero() {
  return (
    <section id="top" className={`${shell} pb-16 pt-14 sm:pb-24 sm:pt-20`}>
      <div className="grid items-end gap-12 lg:grid-cols-[1fr_340px]">
        <div>
          <p
            className="rise inline-flex items-center gap-2.5 rounded-full border border-line bg-card px-4 py-1.5 text-sm"
            style={{ "--i": 0 } as React.CSSProperties}
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-flame opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-flame" />
            </span>
            {profile.availability}
          </p>
          <h1
            className="rise mt-7 font-serif text-[2.75rem] leading-[1.03] tracking-tight sm:text-7xl"
            style={{ "--i": 1 } as React.CSSProperties}
          >
            {profile.name},<br />
            <span className="italic text-accent">software engineer</span> in Romania.
          </h1>
          <p
            className="rise mt-7 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl"
            style={{ "--i": 2 } as React.CSSProperties}
          >
            I build React and Next.js applications from initial setup to release. I have worked in web
            development since 2014, across frontend and full-stack work, and AI is now central to how I
            plan, write, review and test code.
          </p>
          <div className="rise mt-9 flex flex-wrap gap-3" style={{ "--i": 3 } as React.CSSProperties}>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex h-12 items-center rounded-full bg-navy px-6 text-sm font-medium text-white transition-colors hover:bg-accent"
            >
              Email me
            </a>
            <a
              href={profile.cv}
              download
              className="inline-flex h-12 items-center rounded-full border border-ink/25 px-6 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
            >
              Download CV (PDF)
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex h-12 items-center gap-1.5 rounded-full border border-ink/25 px-6 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
            >
              GitHub <Arrow />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex h-12 items-center gap-1.5 rounded-full border border-ink/25 px-6 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
            >
              LinkedIn <Arrow />
            </a>
          </div>
        </div>

        <div className="rise mx-auto w-full max-w-70 lg:max-w-none" style={{ "--i": 2 } as React.CSSProperties}>
          <div className="relative">
            <div aria-hidden="true" className="absolute -bottom-3 -right-3 size-full rounded-t-full rounded-b-2xl bg-flame" />
            <div className="relative overflow-hidden rounded-t-full rounded-b-2xl border border-line bg-white">
              <Image
                src="/dragos.jpg"
                alt="Portrait of Dragos Ilie"
                width={900}
                height={1124}
                priority
                sizes="(min-width: 1024px) 340px, 280px"
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </div>

      <dl className="mt-16 grid grid-cols-2 border-t border-line sm:mt-24 lg:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact.label} className="border-b border-line py-6 pr-6 lg:border-b-0">
            <dt className="sr-only">{fact.label}</dt>
            <dd>
              <span className="block font-serif text-5xl tracking-tight text-accent">{fact.value}</span>
              <span className="mt-2 block text-sm leading-snug text-muted">{fact.label}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
