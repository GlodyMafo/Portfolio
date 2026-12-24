
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navigation = [
  { label: "Software Projects", href: "#projects" },
  { label: "Design Projects", href: "#visual-design" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },

];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;

      ticking = true;

      window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 50);
        ticking = false;
      });
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Main navigation"
        className={`water-navbar relative mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-5 py-3 sm:px-7 ${
          scrolled ? "water-navbar-active" : "water-navbar-idle"
        }`}
      >
        {/* Subtle glass reflections */}
        <span
          className={`water-navbar-reflection ${
            scrolled ? "water-reflection-visible" : ""
          }`}
          aria-hidden="true"
        />

        {/* Brand */}
        <a
          href="#home"
          onClick={closeMenu}
          aria-label="Glody Mafo — Home"
          className="group relative z-10 flex items-center gap-3"
        >
          <span className="font-display text-xl font-extrabold tracking-[-0.09em] text-ivory">
            GM<span className="text-steel">.</span>
          </span>

          <span className="hidden border-l border-white/15 pl-3 text-[10px] font-medium uppercase leading-tight tracking-[0.16em] text-silver sm:block">
            Software
            <br />
            Developer
          </span>
        </a>

        {/* Desktop navigation */}
        <div className="relative z-10 hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[12px] font-medium tracking-wide text-silver transition-colors duration-300 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Desktop contact */}
        <a
          href="#contact"
          className="group relative z-10 hidden items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-ivory transition-all duration-300 hover:border-white/35 hover:bg-white/[0.06] md:inline-flex"
        >
          Let's talk
          <ArrowUpRight
            size={14}
            className="text-steel transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="relative z-10 flex size-10 items-center justify-center rounded-full border border-white/10 text-ivory transition-colors hover:bg-white/[0.07] md:hidden"
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </nav>

      {/* Mobile navigation */}
      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        className={`mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border border-white/[0.09] bg-[#11151bf2] shadow-2xl backdrop-blur-2xl transition-all duration-300 md:hidden ${
          menuOpen
            ? "max-h-96 translate-y-0 opacity-100"
            : "pointer-events-none max-h-0 -translate-y-2 border-transparent opacity-0"
        }`}
      >
        <div className="flex flex-col p-3">
          {navigation.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
              className="flex items-center justify-between rounded-xl px-4 py-3.5 text-sm text-silver transition-colors hover:bg-white/[0.05] hover:text-ivory"
            >
              <span>{item.label}</span>
              <span className="text-[10px] text-white/30">
                0{index + 1}
              </span>
            </a>
          ))}

          <a
            href="#contact"
            onClick={closeMenu}
            tabIndex={menuOpen ? 0 : -1}
            className="mt-2 flex items-center justify-between rounded-xl bg-white/[0.06] px-4 py-3.5 text-sm font-medium text-ivory"
          >
            Let's talk
            <ArrowUpRight size={16} className="text-steel" />
          </a>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
