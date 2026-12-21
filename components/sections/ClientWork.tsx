import { Arrow, Phone, SectionHeading, Shot, Tag, shell } from "@/components/portfolio-ui";
import { DesignWorkflowPreview } from "@/components/DesignWorkflowPreview";
import { projects } from "@/lib/data";

export function ClientWork() {
  return (
    <section className={`${shell} py-20 sm:py-28`}>
      <SectionHeading
        label="Client work"
        title="Travel, law, commerce and publishing"
        sub="Projects I built at SBM Development for Granite Digital clients, and on contract for Fine Software."
      />
      <ol className="border-t border-ink/80">
        {projects.map((project, i) => (
          <li key={project.name} className="group/item grid items-start gap-8 border-b border-line py-12 lg:grid-cols-2 lg:gap-14">
            <div className="lg:sticky lg:top-24 lg:group-even/item:order-2">
              {project.brands ? (
                <ul className="grid grid-cols-2 gap-x-5 gap-y-8">
                  {project.brands.map((brand, b) => (
                    <li key={brand.name} className={b === 0 ? "col-span-2" : ""}>
                      <div className="relative pb-6 pr-4">
                        <Shot
                          src={brand.desktop}
                          alt={`Screenshot of the ${brand.name} website on desktop`}
                          sizes={b === 0 ? "(min-width: 1024px) 520px, 100vw" : "(min-width: 1024px) 250px, 50vw"}
                        />
                        <div className="absolute bottom-0 right-0 w-[24%]">
                          <Phone src={brand.mobile} alt={`Screenshot of the ${brand.name} website on mobile`} />
                        </div>
                      </div>
                      <p className="mt-3 font-mono text-xs text-muted">{brand.name}</p>
                    </li>
                  ))}
                </ul>
              ) : project.image ? (
                <div className={`relative ${project.mobile ? "pb-6 pr-4" : ""}`}>
                  <Shot
                    src={project.image}
                    alt={project.caption ? `${project.name}: ${project.caption}` : `Screenshot of the ${project.name.split(",")[0]} website on desktop`}
                    sizes="(min-width: 1024px) 520px, 100vw"
                  />
                  {project.mobile ? (
                    <div className="absolute bottom-0 right-0 w-[24%]">
                      <Phone src={project.mobile} alt={project.caption ? `${project.name} on mobile` : `Screenshot of the ${project.name.split(",")[0]} website on mobile`} />
                    </div>
                  ) : null}
                  {project.caption ? (
                    <p className="mt-3 max-w-[70%] font-mono text-xs text-muted">{project.caption}</p>
                  ) : null}
                </div>
              ) : project.preview === "design-workflow" ? (
                <DesignWorkflowPreview title={project.highlight.value} caption={project.highlight.label} />
              ) : (
                <div className="flex aspect-[16/10] flex-col justify-end rounded-xl bg-navy p-8 text-white">
                  <p className="font-serif text-7xl tracking-tight text-peach sm:text-8xl">{project.highlight.value}</p>
                  <p className="mt-2 text-lg text-white/80">{project.highlight.label}</p>
                </div>
              )}
            </div>
            <div>
              <p className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 font-serif text-2xl leading-tight tracking-tight sm:text-3xl">{project.name}</h3>
              <p className="mt-2 text-sm text-muted">{project.context}</p>
              {project.image ? (
                <p className="mt-5 flex flex-wrap items-baseline gap-x-3 border-l-2 border-flame pl-4">
                  <span className="font-serif text-3xl tracking-tight text-accent">{project.highlight.value}</span>
                  <span className="text-sm text-muted">{project.highlight.label}</span>
                </p>
              ) : null}
              <ul className="mt-5 space-y-3">
                {project.points.map((point) => (
                  <li key={point} className="relative pl-5 leading-relaxed text-ink/85">
                    <span aria-hidden="true" className="absolute left-0 top-[0.7em] size-1.5 rounded-full bg-flame" />
                    {point}
                  </li>
                ))}
              </ul>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technology used">
                {project.stack.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1.5">
                {project.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-1 text-sm font-medium underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                    >
                      {link.label} <Arrow />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
