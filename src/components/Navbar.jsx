import { useEffect, useState } from "react";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-ink/80 backdrop-blur-md border-b border-line" : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <a href="#top" className="font-display font-semibold text-lg tracking-tight">
          DG<span className="text-signal">.</span>
        </a>

        <ul className="hidden md:flex items-center gap-8 font-mono text-xs uppercase tracking-widest text-mist">
          {links.map((l, i) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="hover:text-signal transition-colors relative group"
              >
                <span className="text-signal/60 mr-1">0{i + 1}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden md:inline-block border border-line px-4 py-2 text-xs font-mono uppercase tracking-widest hover:border-signal hover:text-signal transition-colors"
        >
          Let's Talk
        </a>

        <button
          className="md:hidden text-paper"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <div className="w-6 h-4 flex flex-col justify-between">
            <span className={`h-px bg-paper transition-transform ${open ? "rotate-45 translate-y-[7px]" : ""}`} />
            <span className={`h-px bg-paper transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`h-px bg-paper transition-transform ${open ? "-rotate-45 -translate-y-[7px]" : ""}`} />
          </div>
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-ink border-b border-line px-6 pb-6 flex flex-col gap-4 font-mono text-sm uppercase tracking-widest">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-mist hover:text-signal">
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
