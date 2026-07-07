import { timeline } from "../data/portfolio";
import Reveal from "./Reveal";

export default function Timeline() {
  return (
    <section className="relative py-28 bg-panel border-t border-line">
      <div className="max-w-4xl mx-auto px-6">
        <Reveal>
          <p className="font-mono text-signal text-xs uppercase tracking-[0.3em] mb-4">06 — Journey</p>
          <h2 className="font-display font-semibold text-3xl md:text-4xl mb-16">How it's gone so far.</h2>
        </Reveal>

        <div className="relative pl-8 signal-line">
          {timeline.map((item, i) => (
            <Reveal key={item.year} delay={i * 0.1} className="relative pb-14 last:pb-0">
              <span className="absolute -left-[38px] top-1 w-3.5 h-3.5 rounded-full bg-ink border-2 border-signal pulse-dot" />
              <p className="font-mono text-signal text-sm mb-1">{item.year}</p>
              <h3 className="font-display font-semibold text-xl mb-2">{item.title}</h3>
              <p className="text-mist text-sm leading-relaxed max-w-lg">{item.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
