import { LocalTime } from "@/components/LocalTime";
import { shell } from "@/components/portfolio-ui";
import { profile } from "@/lib/data";


const nav = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/85 backdrop-blur-md">
      <div className={`${shell} flex h-16 items-center justify-between gap-4`}>
        <a href="#top" className="flex shrink-0 items-baseline gap-3 whitespace-nowrap">
          <span className="font-serif text-xl tracking-tight">{profile.name}</span>
          <span className="hidden font-mono text-[11px] text-muted lg:inline">
            {profile.location} · <LocalTime timeZone={profile.timeZone} />
          </span>
        </a>
        <nav aria-label="Primary" className="flex items-center gap-1 sm:gap-2">
          <ul className="hidden items-center md:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="whitespace-nowrap rounded-full px-3 py-2 text-sm text-muted transition-colors hover:text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="whitespace-nowrap rounded-full bg-navy px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent"
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
