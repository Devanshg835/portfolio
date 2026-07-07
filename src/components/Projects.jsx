import { projects } from "../data/portfolio";
import Reveal from "./Reveal";

export default function Projects() {
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="work" className="relative py-28 bg-panel border-t border-line">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <p className="font-mono text-signal text-xs uppercase tracking-[0.3em] mb-4">04 — Work</p>
          <h2 className="font-display font-semibold text-3xl md:text-4xl mb-14">More builds.</h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 0.08}>
              <div className="group border border-line rounded-lg p-6 h-full flex flex-col card-hover bg-ink/50">
                <div className="flex items-start justify-between mb-4">
                  <span className="font-mono text-xs uppercase tracking-widest text-spark">{p.tag}</span>
                  <span className="font-mono text-xs text-mist">{String(i + 1).padStart(2, "0")}</span>
                </div>

                <h3 className="font-display font-semibold text-xl mb-3 group-hover:text-signal transition-colors">
                  {p.name}
                </h3>
                <p className="text-sm text-mist leading-relaxed mb-5 flex-1">{p.description}</p>

                {p.status && (
                  <p className="text-xs font-mono text-amber mb-4">{p.status}</p>
                )}

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {p.stack.slice(0, 4).map((s) => (
                    <span key={s} className="text-[11px] font-mono px-2 py-1 border border-line rounded text-mist">
                      {s}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 mt-auto pt-2 border-t border-line">
                  {p.live ? (
                    <a href={p.live} target="_blank" rel="noopener noreferrer" className="font-mono text-xs uppercase tracking-widest text-signal hover:text-paper">
                      Live ↗
                    </a>
                  ) : (
                    <span className="font-mono text-xs uppercase tracking-widest text-mist/50">Private</span>
                  )}
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noopener noreferrer" className="font-mono text-xs uppercase tracking-widest text-mist hover:text-signal">
                      GitHub ↗
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
