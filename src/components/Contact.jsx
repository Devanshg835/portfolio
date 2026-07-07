import { profile } from "../data/portfolio";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="relative py-32 bg-ink border-t border-line overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <Reveal>
          <p className="font-mono text-signal text-xs uppercase tracking-[0.3em] mb-6">07 — Contact</p>
          <h2 className="font-display font-semibold text-4xl md:text-7xl leading-[0.95] mb-8">
            Let's build something
            <br />
            <span className="gradient-text">worth shipping.</span>
          </h2>
          <a
            href={`mailto:${profile.email}`}
            className="inline-block font-mono text-lg md:text-2xl border-b border-signal text-signal hover:text-paper hover:border-paper transition-colors"
          >
            {profile.email}
          </a>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="flex justify-center gap-8 mt-14 font-mono text-xs uppercase tracking-widest text-mist">
            <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="hover:text-signal transition-colors">
              GitHub
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-signal transition-colors">
              LinkedIn
            </a>
            <a href={profile.socials.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-signal transition-colors">
              Instagram
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
