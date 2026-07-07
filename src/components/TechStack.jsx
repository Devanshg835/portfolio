import { techStack } from "../data/portfolio";

export default function TechStack() {
  const loop = [...techStack, ...techStack];
  return (
    <div className="border-y border-line bg-ink py-5 overflow-hidden">
      <div className="flex gap-10 animate-marquee whitespace-nowrap">
        {loop.map((t, i) => (
          <span key={i} className="font-mono text-sm text-mist/60 flex items-center gap-10">
            {t}
            <span className="text-signal/40">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
