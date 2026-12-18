import { CopyEmail } from "@/components/CopyEmail";
import { Arrow, shell } from "@/components/portfolio-ui";
import { profile } from "@/lib/data";

export function Contact() {
  return (
    <section id="contact" className="on-dark bg-navy text-white">
      <div className={`${shell} py-20 sm:py-28`}>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-peach">Contact</p>
        <h2 className="mt-4 max-w-3xl font-serif text-4xl leading-tight tracking-tight sm:text-6xl">
          {profile.availability}.
        </h2>
        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-block break-all font-serif text-2xl italic text-peach underline decoration-peach/40 underline-offset-8 transition-colors hover:decoration-peach sm:text-4xl"
        >
          {profile.email}
        </a>
        <div className="mt-10 flex flex-wrap gap-3">
          <CopyEmail email={profile.email} />
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex h-12 items-center gap-1.5 rounded-full border border-white/25 px-6 text-sm font-medium transition-colors hover:border-peach hover:text-peach"
          >
            {profile.githubLabel} <Arrow />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex h-12 items-center gap-1.5 rounded-full border border-white/25 px-6 text-sm font-medium transition-colors hover:border-peach hover:text-peach"
          >
            {profile.linkedinLabel} <Arrow />
          </a>
          <a
            href={profile.cv}
            download
            className="inline-flex h-12 items-center rounded-full border border-white/25 px-6 text-sm font-medium transition-colors hover:border-peach hover:text-peach"
          >
            Download CV (PDF)
          </a>
        </div>
      </div>
      <footer className="border-t border-white/15">
        <div className={`${shell} flex flex-wrap justify-between gap-2 py-6 font-mono text-xs text-white/60`}>
          <p>© 2026 {profile.name}</p>
          <p>Built with Next.js, React and Tailwind CSS</p>
        </div>
      </footer>
    </section>
  );
}
