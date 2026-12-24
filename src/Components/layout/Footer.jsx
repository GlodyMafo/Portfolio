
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
    <footer className="border-t border-white/10 px-5 py-8 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <a
          href="#home"
          className="text-sm font-semibold tracking-[-0.04em] text-[#F1F0EC]"
        >
          GM<span className="text-[#7898BC]">.</span>
        </a>

        <p className="text-xs text-[#777F8B]">
          © {currentYear} Glody Mafo Kisanga. All rights reserved.
        </p>

        <div className="flex items-center gap-5">
          {socialLinks.map((link) => {
            const Icon = link.icon;

            return (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={
                  link.href.startsWith("mailto:")
                    ? undefined
                    : "noopener noreferrer"
                }
                aria-label={link.label}
                className="text-[#777F8B] transition-colors hover:text-[#F1F0EC]"
              >
                <Icon size={17} />
              </a>
            );
          })}

          <span className="mx-1 h-4 w-px bg-white/10" />

          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-[#A3AAB4] transition-all hover:border-[#7898BC]/50 hover:text-[#F1F0EC]"
          >
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
