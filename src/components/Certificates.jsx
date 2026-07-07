import { useState } from "react";
import { certificates } from "../data/portfolio";
import { images } from "../data/images";
import Reveal from "./Reveal";

export default function Certificates() {
  const [active, setActive] = useState(null);

  return (
    <section id="certificates" className="relative py-28 bg-panel border-t border-line">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <p className="font-mono text-signal text-xs uppercase tracking-[0.3em] mb-4">08 — Proof of Work</p>
          <h2 className="font-display font-semibold text-3xl md:text-4xl mb-14">
            Certifications & recognitions.
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certificates.map((c, i) => (
            <Reveal key={c.name} delay={(i % 3) * 0.06}>
              <button
                onClick={() => setActive(c)}
                data-cursor
                className="group text-left w-full border border-line rounded-lg overflow-hidden card-hover bg-ink/50 flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-panel2 relative">
                  <img
                    src={images[c.image]}
                    alt={c.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-signal">View full ↗</span>
                  </div>
                </div>
                <div className="p-4">
                  <p className="font-display text-sm font-medium leading-snug mb-1">{c.name}</p>
                  <p className="text-xs text-mist">{c.issuer}</p>
                  <p className="text-[11px] font-mono text-spark mt-2">{c.date}</p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[999] bg-ink/95 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setActive(null)}
        >
          <div className="max-w-2xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={images[active.image]}
              alt={active.name}
              className="w-full rounded-lg border border-line max-h-[75vh] object-contain bg-white"
            />
            <div className="flex items-start justify-between mt-4">
              <div>
                <p className="font-display font-medium">{active.name}</p>
                <p className="text-sm text-mist">{active.issuer} · {active.date}</p>
              </div>
              <button
                onClick={() => setActive(null)}
                className="font-mono text-xs uppercase tracking-widest text-mist hover:text-signal shrink-0 ml-4"
              >
                Close ✕
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
