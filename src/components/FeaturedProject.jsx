import { projects } from "../data/portfolio";
import Reveal from "./Reveal";

export default function FeaturedProject() {
  const project = projects.find((p) => p.featured);
  if (!project) return null;

  return (
    <section className="relative py-28 bg-ink border-t border-line overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <p className="font-mono text-signal text-xs uppercase tracking-[0.3em] mb-4">03 — Flagship</p>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div className="relative aspect-video rounded-lg border border-line bg-panel2 overflow-hidden card-hover">
              {project.image ? (
                <img src={project.image} alt={project.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-mist">
                  <div className="w-14 h-14 rounded-full border border-line flex items-center justify-center font-display text-xl text-signal">
                    CB
                  </div>
                  <p className="font-mono text-xs uppercase tracking-widest">Add project screenshot</p>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-panel via-transparent to-transparent pointer-events-none" />
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="font-mono text-xs uppercase tracking-widest text-spark mb-3">{project.tag}</p>
            <h3 className="font-display font-semibold text-4xl md:text-5xl mb-5 gradient-text">
              {project.name}
            </h3>
            <p className="text-mist text-base md:text-lg leading-relaxed mb-6">{project.description}</p>

            <div className="flex flex-wrap gap-2 mb-8">
              {project.features.map((f) => (
                <span key={f} className="text-xs font-mono px-2.5 py-1 border border-line rounded text-mist">
                  {f}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
              {project.stack.map((s) => (
                <span key={s} className="text-xs font-mono text-signal">
                  #{s.replace(/\s+/g, "")}
                </span>
              ))}
            </div>

            <div className="flex gap-4">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 bg-signal text-ink font-mono text-xs uppercase tracking-widest font-medium hover:bg-paper transition-colors"
                >
                  Live Demo ↗
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 border border-line font-mono text-xs uppercase tracking-widest hover:border-signal hover:text-signal transition-colors"
                >
                  GitHub ↗
                </a>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
