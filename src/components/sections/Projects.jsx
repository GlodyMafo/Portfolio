import { ArrowUpRight } from "lucide-react";
import projects from "../../data/projects";

function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-12 flex flex-col justify-between gap-5 border-b border-white/10 pb-7 sm:mb-14 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.25em] text-steel">
              01 / Selected work
            </p>

            <h2
              id="projects-title"
              className="font-display text-4xl font-semibold tracking-[-0.06em] text-ivory sm:text-5xl lg:text-6xl"
            >
              Things I've
              <br />
              <span className="text-white/40">worked on.</span>
            </h2>
          </div>

          <p className="max-w-xs text-sm leading-7 text-silver">
            A selection of projects exploring web development, digital
            products and practical solutions.
          </p>
        </div>

        {/* Featured project */}
        <article className="group relative mb-16 overflow-hidden rounded-[1.75rem] border border-white/10 bg-graphite sm:mb-20">
          <div className="grid min-h-[400px] lg:grid-cols-[1fr_1fr]">
            {/* Typographic visual */}
            <div className="relative flex min-h-[260px] flex-col justify-between overflow-hidden border-b border-white/10 p-7 sm:p-9 lg:border-b-0 lg:border-r">
              <div className="absolute -right-20 -top-16 size-80 rounded-full border border-white/[0.06]" />
              <div className="absolute -right-8 -top-4 size-56 rounded-full border border-white/[0.06]" />
              <div className="absolute -bottom-24 -left-16 size-72 rounded-full bg-steel/[0.06] blur-3xl" />

              <div className="relative flex items-center justify-between gap-3">
                <span className="text-[10px] uppercase tracking-[0.2em] text-silver">
                  Featured project / 01
                </span>

                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-1.5 text-[9px] uppercase tracking-[0.15em] text-emerald-300">
                  <span className="size-1.5 rounded-full bg-emerald-400" />
                  In progress
                </span>
              </div>

              <div className="relative py-10 sm:py-12">
                <p className="mb-3 text-[10px] uppercase tracking-[0.25em] text-steel">
                  A digital commerce experience
                </p>

                <h3 className="font-display text-[clamp(3.5rem,8vw,6.5rem)] font-semibold leading-[0.85] tracking-[-0.09em] text-ivory">
                  A&T
                  <br />
                  <span className="text-white/35">MARKET</span>
                  <span className="text-steel">.</span>
                </h3>
              </div>

              <div className="relative flex items-center justify-between gap-3 border-t border-white/10 pt-5">
                <span className="text-[9px] uppercase tracking-[0.18em] text-white/40">
                  E-commerce platform
                </span>
                <span className="text-right text-[9px] uppercase tracking-[0.18em] text-white/40">
                  Ongoing development
                </span>
              </div>
            </div>

            {/* Project description */}
            <div className="flex flex-col justify-center p-7 sm:p-9 lg:p-11">
              <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.22em] text-steel">
                Marketplace · Full-stack development
              </p>

              <h3 className="font-display text-3xl font-semibold tracking-[-0.05em] text-ivory sm:text-4xl">
                AT-MARKET
              </h3>

              <p className="mt-5 max-w-lg text-sm leading-8 text-silver">
                An ongoing e-commerce marketplace project focused on
                connecting customers with products from local and
                international sources through a unified shopping experience.
              </p>

              <div className="mt-7">
                <p className="mb-3 text-[9px] uppercase tracking-[0.2em] text-white/35">
                  Development focus
                </p>

                <div className="flex flex-wrap gap-2">
                  {["Frontend", "Backend", "Database", "Integrations"].map(
                    (item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 px-3 py-2 text-[10px] text-silver"
                      >
                        {item}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-5 text-xs text-silver">
                <span className="size-1.5 rounded-full bg-emerald-400" />
                Currently in development
              </div>
            </div>
          </div>
        </article>

        {/* Other projects */}
        <div className="mb-7 flex items-end justify-between">
          <div>
            <p className="mb-2 text-[10px] uppercase tracking-[0.22em] text-steel">
              More explorations
            </p>
            <h3 className="font-display text-2xl font-medium tracking-[-0.04em] text-ivory sm:text-3xl">
              Other selected projects
            </h3>
          </div>

          <span className="hidden text-[10px] uppercase tracking-[0.18em] text-white/35 sm:block">
            02 — 05
          </span>
        </div>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group grid gap-5 py-7 transition-colors duration-300 hover:bg-white/[0.015] sm:grid-cols-[72px_1fr_1.1fr_40px] sm:items-center sm:gap-8 sm:py-8"
            >
              <span className="text-xs tabular-nums text-white/30">
                {project.number}
              </span>

              <div>
                <p className="mb-2 text-[9px] uppercase tracking-[0.18em] text-steel">
                  {project.category}
                </p>

                <h4 className="font-display text-xl font-medium tracking-[-0.04em] text-ivory transition-colors group-hover:text-steel sm:text-2xl">
                  {project.name}
                </h4>

                <p className="mt-2 text-[10px] text-white/35">
                  {project.year}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_150px] sm:items-center">
                <p className="max-w-md text-xs leading-7 text-silver">
                  {project.description}
                </p>

                <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-[#0d1015]">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
              </div>

              <span
                aria-hidden="true"
                className="hidden text-silver transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 sm:block"
              >
                <ArrowUpRight size={19} strokeWidth={1.4} />
              </span>
            </article>
          ))}
        </div>

        <p className="mt-7 text-[10px] leading-6 text-white/35">
          Project descriptions are intentionally concise. More technical
          details can be added as each project is documented.
        </p>
      </div>
    </section>
  );
}

export default Projects;
