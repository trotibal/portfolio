import { SectionHeading, shell } from "@/components/portfolio-ui";
import { experience, profile } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="border-y border-line bg-card">
      <div className={`${shell} py-20 sm:py-28`}>
        <SectionHeading label="Experience" title="Where I have worked" />
        <ol>
          {experience.map((job) => (
            <li
              key={`${job.company}-${job.period}`}
              className="grid gap-2 border-t border-line py-7 first:border-t-0 first:pt-0 md:grid-cols-[220px_1fr] md:gap-10"
            >
              <p className="font-mono text-xs uppercase tracking-wider text-muted md:pt-1.5">{job.period}</p>
              <div>
                <h3 className="text-lg font-semibold">
                  {job.title} <span className="font-normal text-accent">· {job.company}</span>
                </h3>
                <p className="mt-0.5 text-sm text-muted">{job.meta}</p>
                <p className="mt-3 max-w-3xl leading-relaxed text-ink/85">{job.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <a
          href={profile.cv}
          download
          className="mt-8 inline-flex text-sm font-medium underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
        >
          Download the full CV (PDF)
        </a>
      </div>
    </section>
  );
}
