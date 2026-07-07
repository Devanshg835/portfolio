import { skills } from "../data/portfolio";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 bg-panel border-t border-line">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <p className="font-mono text-signal text-xs uppercase tracking-[0.3em] mb-4">02 — Stack</p>
          <h2 className="font-display font-semibold text-3xl md:text-4xl mb-14">
            Tools I build with.
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
          {skills.map((group, i) => (
            <Reveal key={group.category} delay={i * 0.05}>
              <div className="flex items-baseline justify-between border-b border-line pb-3 mb-4">
                <h3 className="font-display font-medium text-lg">{group.category}</h3>
                <span className="font-mono text-xs text-mist">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 border border-line rounded-full text-sm text-mist hover:text-signal hover:border-signal transition-colors font-mono"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
