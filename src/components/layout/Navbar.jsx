import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navigation = [
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("");

  const menuButtonRef = useRef(null);

  const closeMenu = () => setMenuOpen(false);

  const handleNavigation = (href) => {
    setActiveLink(href);
    closeMenu();
  };

  // =========================================
  // NAVBAR SCROLL EFFECT
  // =========================================

  useEffect(() => {
    let frameId = null;

    const handleScroll = () => {
      if (frameId !== null) return;

      frameId = window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 50);
        frameId = null;
      });
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  // =========================================
  // ACTIVE SECTION SYNCHRONIZATION
  // =========================================

  useEffect(() => {
    const sections = navigation
      .map((item) => document.querySelector(item.href))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visibleSections.length > 0) {
          const currentSection = `#${visibleSections[0].target.id}`;

          setActiveLink((previous) =>
            previous === currentSection
              ? previous
              : currentSection
          );
        }
      },
      {
        root: null,
        rootMargin: "-20% 0px -65% 0px",
        threshold: [0, 0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
    };
  }, []);

  // =========================================
  // MOBILE MENU ACCESSIBILITY
  // =========================================

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeMenu();
        menuButtonRef.current?.focus();
      }
    };

    const desktopMedia = window.matchMedia("(min-width: 768px)");

    const handleBreakpointChange = (event) => {
      if (event.matches) {
        closeMenu();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    desktopMedia.addEventListener("change", handleBreakpointChange);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);

      desktopMedia.removeEventListener(
        "change",
        handleBreakpointChange
      );
    };
  }, [menuOpen]);

  // =========================================
  // NAVIGATION LINK STYLES
  // =========================================

  const desktopLinkClass = (href) => `
    whitespace-nowrap
    text-[11px] lg:text-xs
    font-medium tracking-wide
    transition-colors duration-300
    ${activeLink === href
      ? "!text-[#7898BC]"
      : "text-[#A3AAB4] hover:!text-[#7898BC]"
    }
  `;

  const mobileLinkClass = (href) => `
    flex min-h-12 items-center justify-between
    rounded-xl px-4 py-3 text-sm
    transition-colors duration-300
    hover:bg-white/[0.05]
    ${activeLink === href
      ? "!text-[#7898BC] bg-white/[0.04]"
      : "text-[#A3AAB4] hover:!text-[#7898BC]"
    }
  `;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Main navigation"
        className={`water-navbar relative mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-3 sm:px-7 ${scrolled
            ? "water-navbar-active"
            : "water-navbar-idle"
          }`}
      >
        {/* Glass reflection */}
        <span
          className={`water-navbar-reflection ${scrolled ? "water-reflection-visible" : ""
            }`}
          aria-hidden="true"
        />

        {/* Brand */}
        <a
          href="#home"
          onClick={() => {
            closeMenu();
            setActiveLink("");
          }}
          aria-label="Glody Mafo — Home"
          className="group relative z-10 flex shrink-0 items-center gap-3"
        >
          <span className="font-display text-xl font-extrabold tracking-[-0.09em] text-ivory">
            <img
              src="/favicon.png"
              alt="Glody Mafo"
              className="w-12 h-12 object-contain"
              width="48"
              height="48"
            />
          </span>

          <span className="hidden border-l border-white/15 pl-3 text-[10px] font-medium uppercase leading-tight tracking-[0.16em] text-silver sm:block">
            Software
            <br />
            Developer
          </span>
        </a>

        {/* Desktop navigation */}
        <div className="relative z-10 hidden items-center gap-5 md:flex lg:gap-8">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => handleNavigation(item.href)}
              aria-current={
                activeLink === item.href
                  ? "location"
                  : undefined
              }
              className={desktopLinkClass(item.href)}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Desktop contact */}
        <a
          href="#contact"
          onClick={() => handleNavigation("#contact")}
          aria-current={
            activeLink === "#contact" ? "location" : undefined
          }
          className={`group relative z-10 hidden shrink-0 items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-medium transition-all duration-300 hover:border-white/35 hover:bg-white/[0.06] md:inline-flex ${activeLink === "#contact"
              ? "!text-[#7898BC]"
              : "text-ivory"
            }`}
        >
          Let's talk

          <ArrowUpRight
            size={14}
            aria-hidden="true"
            className="text-steel transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>

        {/* Mobile menu button */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-ivory transition-colors hover:bg-white/[0.07] focus-visible:outline-offset-4 md:hidden"
        >
          {menuOpen ? (
            <X size={19} aria-hidden="true" />
          ) : (
            <Menu size={19} aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile navigation */}
      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        className={`mx-auto mt-2 max-w-6xl overflow-y-auto overscroll-contain rounded-2xl border border-white/[0.09] bg-[#11151bf2] shadow-2xl backdrop-blur-2xl transition-all duration-300 md:hidden ${menuOpen
            ? "max-h-[80vh] translate-y-0 opacity-100"
            : "pointer-events-none max-h-0 -translate-y-2 border-transparent opacity-0"
          }`}
      >
        <div className="flex flex-col gap-1 p-3">
          {navigation.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => handleNavigation(item.href)}
              tabIndex={menuOpen ? 0 : -1}
              aria-current={
                activeLink === item.href
                  ? "location"
                  : undefined
              }
              className={mobileLinkClass(item.href)}
            >
              <span>{item.label}</span>

              <span className="text-[10px] text-white/30">
                0{index + 1}
              </span>
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => handleNavigation("#contact")}
            tabIndex={menuOpen ? 0 : -1}
            aria-current={
              activeLink === "#contact" ? "location" : undefined
            }
            className={`mt-2 flex min-h-12 items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors duration-300 hover:bg-white/[0.1] ${activeLink === "#contact"
                ? "!text-[#7898BC] bg-white/[0.1]"
                : "bg-white/[0.06] text-ivory hover:!text-[#7898BC]"
              }`}
          >
            Let's talk

            <ArrowUpRight
              size={16}
              aria-hidden="true"
              className="text-steel"
            />
          </a>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
