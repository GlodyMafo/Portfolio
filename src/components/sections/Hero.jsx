import {
  ArrowDownRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";

function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-obsidian px-5 pb-24 pt-28 sm:px-8 sm:py-24 lg:px-18"
    >
      {/* Mobile background portrait */}
      <div className="absolute inset-0 -z-10 md:hidden">
        <img
          src="/images/profile/glody.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-[center_20%] opacity-65"
          fetchPriority="high"
          decoding="async"
        />

        {/* Dark overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#090B0F]/65 via-[#090B0F]/45 to-[#090B0F]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#090B0F]/55 via-transparent to-transparent" />
      </div>

      {/* Desktop and tablet layout */}
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 md:grid-cols-[1.1fr_0.9fr] md:gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">

        {/* Text content */}
        <div className="relative z-10 min-w-0">

          {/* Availability */}
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 backdrop-blur-xl sm:mb-9">
            <span className="relative flex size-2 shrink-0">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-40 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>

            <span className="text-[9px] font-medium uppercase tracking-[0.13em] text-silver sm:text-[10px] sm:tracking-[0.16em]">
              Available for opportunities
            </span>
          </div>

          {/* Introduction */}
          <p className="mb-5 max-w-md text-[10px] font-medium uppercase leading-relaxed tracking-[0.18em] text-steel sm:text-xs sm:tracking-[0.25em]">
            Independent thinking. Thoughtful engineering.
          </p>

          {/* Name */}
          <h1
            id="hero-title"
            className="max-w-3xl font-display text-[clamp(4rem,15vw,6rem)] font-semibold leading-[0.86] tracking-[-0.08em] text-ivory md:text-[clamp(3.5rem,6.5vw,5.5rem)] lg:text-[clamp(5rem,7.5vw,7.5rem)]"
          >
            Glody
            <br />
            <span className="text-white/65">Mafo</span>
            <span className="text-steel">.</span>
          </h1>

          {/* Profession */}
          <div className="mt-7 flex items-center gap-4 sm:mt-8">
            <span className="h-px w-8 shrink-0 bg-steel/80 sm:w-10" />

            <p className="text-sm font-medium tracking-wide text-ivory sm:text-base">
              Software Developer
            </p>
          </div>

          {/* Description */}
          <p className="mt-6 max-w-xl text-[13px] leading-7 text-white/75 sm:mt-7 sm:text-base sm:leading-8 md:text-silver">
            I build thoughtful web applications, combining clean interfaces
            with reliable engineering to create useful digital experiences.
          </p>

          {/* Actions */}
          <div className="mt-8 flex w-full flex-col gap-3 min-[420px]:flex-row sm:mt-10 sm:w-auto sm:flex-row sm:flex-wrap">
            <a
              href="#projects"
              className="group inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-[#F1F0EC] px-6 py-3 text-xs font-semibold !text-[#090B0F] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-steel min-[420px]:w-auto"
            >
              <span className="!text-[#090B0F]">
                Explore my work
              </span>

              <ArrowDownRight
                size={16}
                aria-hidden="true"
                className="!text-[#090B0F] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </a>

            <a
              href="#contact"
              className="group inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full border border-white/25 bg-black/20 px-6 py-3 text-xs font-medium text-ivory backdrop-blur-md transition-all duration-300 hover:border-steel/60 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-steel min-[420px]:w-auto"
            >
              Get in touch

              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="text-steel transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>

          {/* Social links */}
          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/15 pt-6 sm:mt-14 md:border-white/[0.09]">
            <span className="mr-1 text-[9px] font-medium uppercase tracking-[0.2em] text-white/45 md:text-white/35">
              Find me on
            </span>

            <a
              href="https://github.com/GlodyMafo"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex min-h-10 min-w-10 items-center justify-center text-white/75 transition-colors hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-steel md:text-silver"
            >
              <Github size={18} strokeWidth={1.6} aria-hidden="true" />
            </a>

            <a
              href="https://www.linkedin.com/in/glodymafo"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex min-h-10 min-w-10 items-center justify-center text-white/75 transition-colors hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-steel md:text-silver"
            >
              <Linkedin size={18} strokeWidth={1.6} aria-hidden="true" />
            </a>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=glodymafokis@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Send me an email"
              title="Send me an email"
              className="inline-flex min-h-10 min-w-10 items-center justify-center text-white/75 transition-colors hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-steel md:text-silver"
            >
              <Mail size={18} strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Desktop and tablet portrait */}
        <div className="relative mx-auto hidden w-full max-w-[320px] md:block lg:ml-auto lg:mr-0 lg:max-w-[440px]">

          {/* Decorative frame */}
          <div className="absolute -inset-2 rounded-[1.6rem] border border-white/[0.07] sm:-inset-3 sm:rounded-[2rem]" />

          {/* Image */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.3rem] border border-white/10 bg-graphite sm:rounded-[1.6rem]">
            <img
              src="/images/profile/glody.png"
              alt="Portrait professionnel de Glody Mafo Kisanga"
              className="h-full w-full object-cover object-top"
              fetchPriority="high"
              decoding="async"
            />

            {/* Image overlay */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/5" />

            {/* Portrait caption */}
            <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-3 p-4 sm:flex-row sm:items-end sm:justify-between sm:p-6 lg:p-7">
              <div>
                <p className="text-[9px] font-medium uppercase tracking-[0.22em] text-white/55">
                  Based in Lubumbashi, DRC
                </p>

                <p className="mt-1 text-sm font-medium text-white">
                  Lubumbashi, DRC
                </p>
              </div>

              <span className="rounded-full border border-white/20 bg-black/25 px-3 py-1.5 text-[9px] uppercase tracking-[0.16em] text-white/75 backdrop-blur-xl">
                Portfolio · 2026
              </span>
            </div>
          </div>

          {/* Floating detail */}
          <div className="absolute -bottom-7 -left-5 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#171c23]/90 p-4 shadow-2xl backdrop-blur-2xl sm:flex lg:-left-12">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05]">
              <span className="font-display text-sm font-bold tracking-tight text-steel">
                GM
              </span>
            </div>

            <div>
              <p className="text-xs font-medium text-ivory">
                Building with purpose
              </p>

              <p className="mt-0.5 text-[10px] text-silver">
                Code · Design · Problem solving
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Centered scroll indicator */}
      <a
        href="#projects"
        aria-label="Scroll down to discover my projects"
        className="group absolute bottom-1 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-3 text-white/45 transition-colors duration-300 hover:text-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-steel"
      >
        <span className="whitespace-nowrap text-[9px] font-medium uppercase tracking-[0.22em] pb-2">
          Scroll to discover
        </span>

        {/* Animated mouse */}
        <span className="relative flex h-10 w-[25px] items-start justify-center rounded-[13px] border border-white/45 transition-colors duration-300 group-hover:border-white/80">
          <span className="mt-[8px] h-[9px] w-[3px] rounded-full bg-white/70 motion-safe:animate-bounce motion-reduce:animate-none" />
        </span>
      </a>
    </section>
  );
}

export default Hero;
