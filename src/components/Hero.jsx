import { useEffect, useState } from "react";
import ThreeBackground from "./ThreeBackground";
import { profile } from "../data/portfolio";
import { profileDevansh } from "../data/images";

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((i) => (i + 1) % profile.rolesLoop.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden bg-ink">
      <div className="absolute inset-0 bg-grid bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]" />
      <ThreeBackground />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full pt-24 grid lg:grid-cols-[1fr_auto] gap-12 items-center">
        <div>
          <p className="font-mono text-signal text-xs uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-signal pulse-dot" />
            Available for internships
          </p>

          <h1 className="font-display font-semibold text-[13vw] leading-[0.95] md:text-[6.5vw] tracking-tight">
            {profile.name}
          </h1>

          <div className="h-10 md:h-14 mt-4 overflow-hidden">
            <p
              key={roleIndex}
              className="font-mono text-lg md:text-2xl text-mist animate-[fadeUp_0.5s_ease]"
            >
              <span className="text-spark">/</span> {profile.rolesLoop[roleIndex]}
            </p>
          </div>

          <p className="mt-6 max-w-xl text-mist text-base md:text-lg leading-relaxed">
            {profile.tagline}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#work"
              className="px-6 py-3 bg-signal text-ink font-mono text-xs uppercase tracking-widest font-medium hover:bg-paper transition-colors"
            >
              View Work
            </a>
            <a
              href={profile.resumeUrl}
              download
              className="px-6 py-3 border border-line font-mono text-xs uppercase tracking-widest hover:border-signal hover:text-signal transition-colors"
            >
              Download Resume
            </a>
          </div>
        </div>

        <div className="hidden lg:flex justify-center">
          <div className="relative w-64 h-64 xl:w-72 xl:h-72 shrink-0">
            <div className="absolute -inset-3 rounded-full bg-[conic-gradient(from_0deg,#5EEAD4,#8B7CF6,#5EEAD4)] opacity-70 blur-md animate-[spin_8s_linear_infinite]" />
            <div className="absolute inset-0 rounded-full border border-line" />
            <img
              src={profileDevansh}
              alt={profile.name}
              className="absolute inset-[6px] rounded-full object-cover w-[calc(100%-12px)] h-[calc(100%-12px)]"
            />
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-mist z-10">
        <span className="font-mono text-[10px] uppercase tracking-widest">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-signal to-transparent" />
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
