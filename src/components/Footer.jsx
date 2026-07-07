import { profile } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="bg-ink border-t border-line py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-mist uppercase tracking-widest">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p className="text-mist/50">Built with React · Three.js · GSAP</p>
      </div>
    </footer>
  );
}
