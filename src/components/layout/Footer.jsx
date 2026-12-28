
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/GlodyMafo",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/glodymafo",
    icon: Linkedin,
  },
  {
    label: "Email",
    href: "mailto:glodymafokis@gmail.com",
    icon: Mail,
  },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] px-5 py-8 sm:px-8 sm:py-9 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">

          {/* Brand */}
          <a
            href="#home"
            aria-label="Glody Mafo — Back to home"
            className="group flex w-fit items-center gap-3"
          >
            <span className="font-display text-xl font-semibold tracking-[-0.07em] text-[#F1F0EC] transition-colors duration-300 group-hover:text-white">

              <img
                src="/favicon.png"
                alt="Glody Mafo"
                className="w-12 h-12 object-contain"
                width="48"
                height="48"
              />

            </span>

            <span className="h-6 w-px bg-white/10" />

            <span className="text-[9px] uppercase tracking-[0.2em] text-[#777F8B] transition-colors duration-300 group-hover:text-[#A3AAB4]">
              Software Developer
            </span>
          </a>

          {/* Copyright */}
          <p className="order-3 text-[10px] tracking-[0.04em] text-[#777F8B] sm:order-2">
            © {currentYear} Glody Mafo Kisanga.
            <span className="ml-1 text-white/30">
              All rights reserved.
            </span>
          </p>

          {/* Social links */}
          <div className="order-2 flex items-center gap-4 sm:order-3 sm:gap-5">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              const isEmail = link.href.startsWith("mailto:");

              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={isEmail ? undefined : "_blank"}
                  rel={isEmail ? undefined : "noopener noreferrer"}
                  aria-label={link.label}
                  title={link.label}
                  className="flex size-9 items-center justify-center rounded-full border border-transparent text-[#777F8B] transition-all duration-300 hover:-translate-y-0.5 hover:border-white/10 hover:bg-white/[0.035] hover:text-[#7898BC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7898BC]"
                >
                  <Icon size={16} strokeWidth={1.6} />
                </a>
              );
            })}

            <span className="mx-1 h-5 w-px bg-white/10" />

            <a
              href="#home"
              aria-label="Back to top"
              title="Back to top"
              className="group flex size-9 items-center justify-center rounded-full border border-white/10 text-[#A3AAB4] transition-all duration-300 hover:-translate-y-1 hover:border-[#7898BC]/50 hover:bg-[#7898BC]/[0.06] hover:text-[#F1F0EC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7898BC]"
            >
              <ArrowUp
                size={16}
                strokeWidth={1.6}
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>

        {/* Bottom signature */}
        <div className="mt-8 flex items-center justify-between border-t border-white/[0.06] pt-5">
          <p className="text-[9px] uppercase tracking-[0.18em] text-white/25">
            Designed & developed with intention.
          </p>

          <span className="flex items-center gap-2 text-[9px] uppercase tracking-[0.16em] text-white/25">
            <span className="size-1.5 rounded-full bg-[#7898BC]/70" />
            Lubumbashi, DRC
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
