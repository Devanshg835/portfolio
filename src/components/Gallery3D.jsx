import { useEffect, useRef, useState } from "react";
import { gallery } from "../data/portfolio";
import { images } from "../data/images";
import Reveal from "./Reveal";

export default function Gallery3D() {
  const stageRef = useRef(null);
  const [angle, setAngle] = useState(0);
  const [active, setActive] = useState(null);
  const dragState = useRef({ dragging: false, startX: 0, startAngle: 0 });
  const autoplayRef = useRef(null);

  const count = gallery.length;
  const step = 360 / count;
  const radius = Math.round((count * 95) / (2 * Math.PI)); // spacing-based radius

  useEffect(() => {
    const tick = () => setAngle((a) => a + 0.05);
    autoplayRef.current = setInterval(tick, 40);
    return () => clearInterval(autoplayRef.current);
  }, []);

  const pause = () => clearInterval(autoplayRef.current);
  const resume = () => {
    clearInterval(autoplayRef.current);
    autoplayRef.current = setInterval(() => setAngle((a) => a + 0.05), 40);
  };

  const onPointerDown = (e) => {
    pause();
    dragState.current = {
      dragging: true,
      startX: e.clientX ?? e.touches?.[0]?.clientX ?? 0,
      startAngle: angle,
    };
  };
  const onPointerMove = (e) => {
    if (!dragState.current.dragging) return;
    const x = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
    const delta = x - dragState.current.startX;
    setAngle(dragState.current.startAngle + delta * 0.3);
  };
  const onPointerUp = () => {
    dragState.current.dragging = false;
    resume();
  };

  return (
    <section className="relative py-28 bg-ink border-t border-line overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <p className="font-mono text-signal text-xs uppercase tracking-[0.3em] mb-4">09 — Field Notes</p>
          <h2 className="font-display font-semibold text-3xl md:text-4xl mb-4">
            Moments from the journey.
          </h2>
          <p className="text-mist text-sm mb-4">Drag to look around ↔</p>
        </Reveal>
      </div>

      <div
        className="relative h-[420px] md:h-[480px] select-none cursor-grab active:cursor-grabbing"
        style={{ perspective: "1400px" }}
        onMouseDown={onPointerDown}
        onMouseMove={onPointerMove}
        onMouseUp={onPointerUp}
        onMouseLeave={onPointerUp}
        onTouchStart={onPointerDown}
        onTouchMove={onPointerMove}
        onTouchEnd={onPointerUp}
      >
        <div
          ref={stageRef}
          className="absolute left-1/2 top-1/2 w-[220px] h-[300px] md:w-[260px] md:h-[340px]"
          style={{
            transformStyle: "preserve-3d",
            transform: `translate(-50%, -50%) rotateY(${angle}deg)`,
          }}
        >
          {gallery.map((g, i) => {
            const itemAngle = i * step;
            return (
              <div
                key={g.image}
                data-cursor
                onClick={() => setActive(g)}
                className="absolute inset-0 rounded-lg overflow-hidden border border-line bg-panel2 cursor-pointer group"
                style={{
                  transform: `rotateY(${itemAngle}deg) translateZ(${radius}px)`,
                  transformStyle: "preserve-3d",
                  backfaceVisibility: "hidden",
                }}
              >
                <img
                  src={images[g.image]}
                  alt={g.caption}
                  className="w-full h-full object-cover group-hover:brightness-110 transition-all"
                  draggable={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
                <p className="absolute bottom-3 left-3 right-3 text-xs text-paper/90 font-mono leading-snug">
                  {g.caption}
                </p>
              </div>
            );
          })}
        </div>

        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink to-transparent pointer-events-none" />
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[999] bg-ink/95 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setActive(null)}
        >
          <div className="max-w-xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={images[active.image]}
              alt={active.caption}
              className="w-full rounded-lg border border-line max-h-[75vh] object-contain"
            />
            <div className="flex items-center justify-between mt-4">
              <p className="text-sm text-mist font-mono">{active.caption}</p>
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
