import { SectionHeading, shell } from "@/components/portfolio-ui";
import { skills } from "@/lib/data";

export function Skills() {
  return (
    <section id="skills" className="border-t border-line">
      <div className={`${shell} py-20 sm:py-28`}>
        <SectionHeading label="Skills" title="Tools I work with" />
        <dl>
          {skills.map((skill) => (
            <div key={skill.group} className="grid gap-3 border-t border-line py-6 md:grid-cols-[260px_1fr] md:gap-10">
              <dt className="font-semibold">{skill.group}</dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <li key={item} className="rounded-full border border-line bg-card px-3.5 py-1.5 text-sm">
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
