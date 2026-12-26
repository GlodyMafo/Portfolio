
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

const principles = [
  {
    number: "01",
    title: "Problem solving",
    description:
      "Understanding real needs and turning challenges into practical digital solutions.",
  },
  {
    number: "02",
    title: "Design with intention",
    description:
      "Combining clarity, usability and visual consistency in every experience.",
  },
  {
    number: "03",
    title: "Continuous growth",
    description:
      "Learning through exploration, practice and the challenges of building.",
  },
];

function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative overflow-hidden px-5 pt-12 pb-24 sm:px-8 sm:pt-16 sm:pb-28 lg:px-12 lg:pt-20 lg:pb-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Main editorial layout */}
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* Left column */}
          <div className="relative flex flex-col">
            <p className="mb-10 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.25em] text-steel">
              <span className="h-px w-7 bg-steel" />
              02 / About me
            </p>

            <div className="relative">
              {/* Subtle editorial background detail */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-5 -top-10 select-none font-display text-[clamp(9rem,18vw,17rem)] font-semibold leading-none tracking-[-0.1em] text-white/[0.025]"
              >
                02
              </span>

              <h2
                id="about-title"
                className="relative font-display text-5xl font-semibold leading-[0.98] tracking-[-0.07em] text-ivory sm:text-6xl lg:text-7xl"
              >
                Beyond
                <br />
                <span className="text-white/35">the code.</span>
              </h2>
            </div>

            <div className="mt-10 flex items-center gap-4">
              <span className="h-px w-12 bg-steel" />
              <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-silver">
                Lubumbashi, DRC
              </span>
            </div>

            {/* Editorial coordinates */}
            <div className="mt-16 hidden items-center gap-4 border-t border-white/10 pt-5 lg:flex">
              <span className="text-[9px] uppercase tracking-[0.2em] text-white/30">
                Personal profile
              </span>
              <span className="h-px flex-1 bg-white/10" />
              <span className="font-mono text-[10px] text-white/40">
                GM — 02
              </span>
            </div>
          </div>

          {/* Right column */}
          <div className="lg:pt-16">
            {/* Main statement */}
            <div className="relative border-l border-steel/50 pl-6 sm:pl-8">
              <p className="max-w-2xl text-xl leading-[1.65] tracking-[-0.035em] text-ivory sm:text-2xl">
                I'm Glody Mafo Kisanga, a Software Developer with a background
                in software development and a passion for building meaningful
                digital solutions.
              </p>
            </div>

            {/* Supporting content */}
            <div className="mt-9 max-w-2xl space-y-5 pl-6 text-sm leading-[1.9] text-silver sm:pl-8">
              <p>
                I approach development with a focus on functionality, structure
                and problem-solving. I enjoy turning ideas into reliable
                applications that address practical needs and create value for
                the people who use them.
              </p>

              <p>
                My background in graphic design has influenced how I build
                digital experiences. It has taught me to pay attention to
                visual hierarchy, typography, consistency and the relationship
                between design and usability.
              </p>

              <p>
                From exploring new technologies to developing complete
                projects, I see every challenge as an opportunity to improve my
                craft and create something meaningful.
              </p>
            </div>

            {/* Contact link */}
            <div className="mt-10 pl-6 sm:pl-8">
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 border-b border-white/20 pb-2 text-xs font-medium text-ivory transition-all duration-300 hover:border-steel hover:text-steel"
              >
                Let's work together
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Principles */}
        <div className="mt-24 border-y border-white/10 sm:mt-28">
          <div className="flex items-center justify-between py-5">
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-silver">
              How I approach my work
            </p>

            <ArrowDownRight
              size={15}
              className="text-steel"
              aria-hidden="true"
            />
          </div>

          <div className="grid border-t border-white/10 sm:grid-cols-3">
            {principles.map((principle, index) => (
              <article
                key={principle.number}
                className={`group relative py-8 transition-colors duration-300 hover:bg-white/[0.02] sm:px-7 sm:py-9 lg:px-9 ${index !== 0 ? "border-t border-white/10 sm:border-l sm:border-t-0" : ""
                  }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.15em] text-steel">
                    {principle.number}
                  </span>

                  <span className="h-px w-7 bg-white/15 transition-all duration-300 group-hover:w-12 group-hover:bg-steel" />
                </div>

                <h3 className="mt-7 font-display text-lg font-medium tracking-[-0.035em] text-ivory transition-colors duration-300 group-hover:text-steel sm:text-xl">
                  {principle.title}
                </h3>

                <p className="mt-3 max-w-xs text-xs leading-7 text-silver">
                  {principle.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Bottom signature */}
        <div className="mt-7 flex items-center justify-between gap-4">
          <p className="text-[9px] uppercase tracking-[0.18em] text-white/30">
            Thoughtfully built. Intentionally designed.
          </p>

          <span className="font-mono text-[9px] tracking-wider text-white/30">
            GM / 2026
          </span>
        </div>
      </div>
    </section>
  );
}

export default About;
