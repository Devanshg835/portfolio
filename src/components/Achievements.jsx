import { achievements } from "../data/portfolio";
import Reveal from "./Reveal";

export default function Achievements() {
  const loopItems = [...achievements, ...achievements];

  return (
    <section id="achievements" className="relative py-28 bg-ink border-t border-line overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <p className="font-mono text-signal text-xs uppercase tracking-[0.3em] mb-4">05 — Milestones</p>
          <h2 className="font-display font-semibold text-3xl md:text-4xl mb-14">Achievements & certifications.</h2>
        </Reveal>
      </div>

      <div className="relative flex overflow-hidden mask-fade">
        <div className="flex gap-6 animate-marquee whitespace-nowrap pr-6">
          {loopItems.map((a, i) => (
            <div
              key={i}
              className="shrink-0 border border-line rounded-lg px-6 py-5 bg-panel2 flex items-center gap-4 min-w-[320px]"
            >
              <span className="text-signal font-mono text-lg">◆</span>
              <p className="text-sm text-paper/90 whitespace-normal">{a}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .mask-fade {
          mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
        }
      `}</style>
    </section>
  );
}
