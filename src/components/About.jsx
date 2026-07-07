import { profile } from "../data/portfolio";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="relative py-28 bg-ink border-t border-line">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-12 gap-12">
        <Reveal className="md:col-span-4">
          <p className="font-mono text-signal text-xs uppercase tracking-[0.3em] mb-4">01 — About</p>
          <h2 className="font-display font-semibold text-3xl md:text-4xl leading-tight">
            Generalist by
            <br />
            design.
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-8 space-y-8">
          <p className="text-lg md:text-xl text-paper/90 leading-relaxed">
            {profile.bio}
          </p>

          <div className="grid sm:grid-cols-2 gap-6 pt-4">
            <div className="border-l border-line pl-5">
              <p className="font-mono text-xs uppercase tracking-widest text-mist mb-1">Education</p>
              <p className="font-medium">{profile.education.degree}</p>
              <p className="text-sm text-mist">{profile.education.school}</p>
              <p className="text-sm text-mist">{profile.education.years}</p>
            </div>
            <div className="border-l border-line pl-5">
              <p className="font-mono text-xs uppercase tracking-widest text-mist mb-1">Based In</p>
              <p className="font-medium">{profile.location}</p>
              <p className="text-sm text-mist mt-3 font-mono uppercase tracking-widest">Focus Areas</p>
              <p className="text-sm text-mist">Full-Stack · AI/ML · IoT</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
