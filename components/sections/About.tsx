import { SectionHeading, shell } from "@/components/portfolio-ui";
import { education, howIWork, languages, story } from "@/lib/data";

export function About() {
  return (
    <section id="about" className={`${shell} py-20 sm:py-28`}>
      <SectionHeading label="About" title="How I got here, and how I work" />
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-5 text-lg leading-relaxed text-ink/85">
          {story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="border-t border-line pt-5 text-base text-muted">
            {education}
            <br />
            {languages.join(" · ")}
          </p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {howIWork.map((item) => (
            <li
              key={item.title}
              className="rounded-2xl border border-line bg-card p-6 transition-transform duration-300 hover:-translate-y-1 motion-reduce:transform-none"
            >
              <h3 className="font-serif text-xl leading-snug tracking-tight">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
