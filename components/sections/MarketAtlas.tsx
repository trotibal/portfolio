import { Arrow, Shot, Tag, shell } from "@/components/portfolio-ui";
import { marketAtlas } from "@/lib/data";

export function MarketAtlas() {
  return (
    <section id="work" className="on-dark bg-navy text-white">
      <div className={`${shell} py-20 sm:py-28`}>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-peach">Selected work · Own product first</p>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-serif text-5xl tracking-tight sm:text-7xl">{marketAtlas.name}</h2>
          <a
            href={marketAtlas.url}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex h-12 items-center gap-1.5 rounded-full bg-accent px-6 text-sm font-medium text-white transition-colors hover:bg-white hover:text-navy"
          >
            Visit {marketAtlas.urlLabel} <Arrow />
          </a>
        </div>
        <p className="mt-3 font-mono text-xs text-white/60">{marketAtlas.kind}</p>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl">{marketAtlas.summary}</p>

        <div className="mt-12">
          <Shot
            dark
            src={marketAtlas.image}
            width={1800}
            height={917}
            alt="Market Atlas watchlist view: a sector heatmap of 76 stocks with a company detail panel and an economic events sidebar"
            sizes="(min-width: 1152px) 1088px, 100vw"
          />
        </div>

        <ol className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-white/15 sm:grid-cols-2">
          {marketAtlas.points.map((point, i) => (
            <li key={point.title} className="bg-navy p-6 transition-colors hover:bg-white/4 sm:p-8">
              <span className="font-mono text-xs text-peach">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-serif text-2xl tracking-tight">{point.title}</h3>
              <p className="mt-3 leading-relaxed text-white/75">{point.body}</p>
            </li>
          ))}
        </ol>

        <ul className="mt-8 flex flex-wrap gap-2" aria-label="Technology used">
          {marketAtlas.stack.map((item) => (
            <Tag key={item} dark>
              {item}
            </Tag>
          ))}
        </ul>
      </div>
    </section>
  );
}
