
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
            className="relative isolate flex min-h-screen items-center overflow-hidden px-5 pb-16 pt-30 sm:px-8 lg:px-20 lg:pt-26"
        >
            {/* =================================
          CINEMATIC SMOKE BACKGROUND
      ================================= */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
            >
                <div className="hero-smoke hero-smoke-one" />
                <div className="hero-smoke hero-smoke-two" />
                <div className="hero-smoke hero-smoke-three" />
                <div className="hero-atmosphere" />
                <div className="hero-grain" />
            </div>

            <div className="mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">

                {/* TEXT CONTENT */}
                <div className="relative z-10">

                    {/* Availability */}
                    <div className="mb-9 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 backdrop-blur-xl">
                        <span className="relative flex size-2">
                            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-40" />
                            <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                        </span>

                        <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-silver">
                            Available for opportunities
                        </span>
                    </div>

                    {/* Introduction */}
                    <p className="mb-5 text-xs font-medium uppercase tracking-[0.25em] text-steel">
                        Independent thinking. Thoughtful engineering.
                    </p>

                    <h1
                        id="hero-title"
                        className="max-w-3xl font-display text-[clamp(3.5rem,8vw,7.5rem)] font-semibold leading-[0.94] tracking-[-0.075em] text-ivory"
                    >
                        Glody
                        <br />
                        <span className="text-white/45">Mafo</span>
                        <span className="text-steel">.</span>
                    </h1>

                    <div className="mt-8 flex items-center gap-4">
                        <span className="h-px w-10 bg-steel/80" />
                        <p className="text-sm font-medium tracking-wide text-ivory sm:text-base">
                            Software Developer
                        </p>
                    </div>

                    {/* Description */}
                    <p className="mt-7 max-w-xl text-sm leading-8 text-silver sm:text-base">
                        I build thoughtful web applications, combining clean interfaces
                        with reliable engineering to create useful digital experiences.
                    </p>

                    {/* Actions */}
                    <div className="mt-10 flex flex-wrap items-center gap-3">

                        <a
                            href="#projects"
                            className="group inline-flex min-h-12 items-center gap-3 rounded-full border border-steel/40 bg-steel/10 px-6 py-3 text-xs font-semibold text-ivory backdrop-blur-xl transition-all duration-300  hover:border-steel/70 hover:bg-steel/10"
                        >
                            Explore my work
                            <ArrowDownRight
                                size={16}
                                className="text-steel transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                            />
                        </a>


                        <a
                            href="#contact"
                            className="group inline-flex min-h-12 items-center gap-3 rounded-full border border-white/15 px-6 py-3 text-xs font-medium text-ivory transition-all duration-300 hover:border-steel/60 hover:bg-white/[0.04]"
                        >
                            Get in touch

                            <ArrowUpRight
                                size={15}
                                className="text-steel transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                        </a>
                    </div>

                    {/* Social links */}
                    <div className="mt-14 flex items-center gap-5 border-t border-white/[0.09] pt-6">
                        <span className="mr-2 text-[9px] font-medium uppercase tracking-[0.2em] text-white/35">
                            Find me on
                        </span>

                        <a
                            href="https://github.com/GlodyMafo"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="GitHub"
                            className="text-silver transition-colors hover:text-ivory"
                        >
                            <Github size={17} strokeWidth={1.6} />
                        </a>

                        <a
                            href="https://www.linkedin.com/in/glodymafo"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="LinkedIn"
                            className="text-silver transition-colors hover:text-ivory"
                        >
                            <Linkedin size={17} strokeWidth={1.6} />
                        </a>

                        <a
                            href="mailto:glodymafokis@gmail.com"
                            aria-label="Email"
                            className="text-silver transition-colors hover:text-ivory"
                        >
                            <Mail size={17} strokeWidth={1.6} />
                        </a>
                    </div>
                </div>

                {/* PORTRAIT */}
                <div className="relative mx-auto hidden w-full max-w-[440px] md:block lg:ml-auto lg:mr-0">

                    {/* Decorative frame */}
                    <div className="absolute -inset-3 rounded-[2rem] border border-white/[0.07]" />

                    <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem] border border-white/10 bg-graphite">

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
                        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-7">
                            <div>
                                <p className="text-[9px] font-medium uppercase tracking-[0.22em] text-white/55">
                                    Based in Lubumbashi, DRC
                                </p>

                                <p className="mt-1 text-sm font-medium text-white">
                                    Software Developer
                                </p>
                            </div>

                            <span className="rounded-full border border-white/20 bg-black/25 px-3 py-1.5 text-[9px] uppercase tracking-[0.16em] text-white/75 backdrop-blur-xl">
                                Portfolio · 2026
                            </span>
                        </div>
                    </div>

                    {/* Floating detail */}
                    <div className="absolute -bottom-7 -left-5 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#171c23]/90 p-4 shadow-2xl backdrop-blur-2xl sm:flex lg:-left-12">
                        <div className="flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05]">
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

            {/* Bottom page indicator */}
            <div className="absolute bottom-7 right-8 hidden items-center gap-3 xl:flex">
                <span className="text-[9px] uppercase tracking-[0.2em] text-white/30">
                    Scroll to discover
                </span>

                <span className="h-px w-10 bg-white/20" />
            </div>
        </section>
    );
}

export default Hero;
