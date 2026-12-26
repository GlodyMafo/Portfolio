
import { ArrowUpRight } from "lucide-react";
import experiences from "../../data/experience";

function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="relative overflow-hidden px-5 pt-16 pb-24 sm:px-8 sm:pt-20 sm:pb-28 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section introduction */}
        <div className="relative mb-16 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:mb-20">
          <div className="relative">
            <p className="mb-5 text-[10px] font-medium uppercase tracking-[0.25em] text-steel">
              04 / Professional journey
            </p>

            <h2
              id="experience-title"
              className="font-display text-4xl font-semibold leading-[1.05] tracking-[-0.065em] text-ivory sm:text-5xl lg:text-6xl"
            >
              Experience
              <br />
              <span className="text-white/40">& growth.</span>
            </h2>
          </div>

          <div className="relative lg:mt-12">
            <p className="max-w-md text-sm leading-8 text-silver">
              Each experience has shaped the way I think, build, solve
              problems and collaborate with people.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <span className="h-px w-10 bg-steel/60" />
              <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-white/35">
                A continuous journey
              </span>
            </div>
          </div>

          {/* Decorative number */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-2 -top-10 hidden select-none font-display text-[190px] font-semibold leading-none tracking-[-0.1em] text-white/[0.018] lg:block"
          >
            04
          </span>
        </div>

        {/* Timeline */}
        <div className="relative border-t border-white/10">
          {experiences.map((experience, index) => (
            <article
              key={experience.id}
              className="group relative grid grid-cols-[90px_22px_minmax(0,1fr)] gap-3 border-b border-white/10 py-9 transition-colors duration-500 hover:bg-white/[0.015] sm:grid-cols-[150px_30px_minmax(0,1fr)] sm:gap-6 sm:py-12"
            >
              {/* Period */}
              <div className="pt-1">
                <span className="block text-[11px] font-medium leading-6 text-silver sm:text-xs">
                  {experience.period}
                </span>

                <span className="mt-2 inline-block text-[8px] uppercase tracking-[0.16em] text-white/30 sm:text-[9px] sm:tracking-[0.2em]">
                  {experience.type}
                </span>
              </div>

              {/* Timeline rail */}
              <div className="relative flex justify-center">
                <span
                  aria-hidden="true"
                  className="absolute -top-9 bottom-[-37px] w-px bg-white/10 transition-colors duration-500 group-hover:bg-steel/40 sm:-top-12 sm:bottom-[-49px]"
                />

                <span
                  aria-hidden="true"
                  className="relative z-10 mt-2 flex h-3 w-3 items-center justify-center rounded-full border border-white/25 bg-[#111315] transition-all duration-500 group-hover:scale-125 group-hover:border-steel group-hover:shadow-[0_0_18px_rgba(125,155,190,0.3)]"
                >
                  <span className="h-1 w-1 rounded-full bg-white/50 transition-colors duration-500 group-hover:bg-steel" />
                </span>
              </div>

              {/* Experience content */}
              <div className="min-w-0">
                <div className="mb-3 flex items-center gap-3">
                  <span className="text-[9px] font-medium tabular-nums tracking-[0.2em] text-steel">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="h-px w-6 bg-white/15 transition-all duration-500 group-hover:w-10 group-hover:bg-steel/60" />
                </div>

                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="font-display text-xl font-medium leading-tight tracking-[-0.045em] text-ivory transition-colors duration-300 group-hover:text-white sm:text-2xl">
                      {experience.role}
                    </h3>

                    <p className="mt-2 text-xs font-medium text-silver sm:text-sm">
                      {experience.company}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={17}
                    aria-hidden="true"
                    className="hidden shrink-0 text-white/20 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-steel sm:block"
                  />
                </div>

                <p className="mt-5 max-w-xl text-xs leading-7 text-white/45 transition-colors duration-300 group-hover:text-silver sm:mt-6">
                  {experience.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Closing signature */}
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-xs leading-7 text-white/40">
            Every chapter brings new perspectives, skills and opportunities
            to grow.
          </p>

          <a
            href="#expertise"
            className="group inline-flex items-center gap-2 text-xs font-medium text-ivory transition-colors duration-300 hover:text-steel"
          >
            Explore technical expertise

            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Experience;
