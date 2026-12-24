
import { ArrowUpRight } from "lucide-react";
import skillGroups from "../../data/skills";

function Expertise() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-title"
      className="relative px-5 py-28 sm:px-8 sm:py-36 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-16 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="mb-5 text-[10px] font-medium uppercase tracking-[0.25em] text-steel">
              03 / Technical expertise
            </p>

            <h2
              id="expertise-title"
              className="font-display text-4xl font-semibold leading-[1.05] tracking-[-0.065em] text-ivory sm:text-5xl lg:text-6xl"
            >
              Tools for
              <br />
              <span className="text-white/40">meaningful work.</span>
            </h2>
          </div>

          <p className="max-w-xs text-sm leading-7 text-silver">
            Technologies and tools I use across software development,
            databases and visual design.
          </p>
        </div>

        {/* Skills groups */}
        <div className="border-t border-white/10">
          {skillGroups.map((group) => (
            <article
              key={group.id}
              className="grid gap-5 border-b border-white/10 py-8 sm:grid-cols-[70px_1fr_1.2fr] sm:gap-8 sm:py-10"
            >
              <span className="pt-1 text-xs tabular-nums text-white/30">
                {group.number}
              </span>

              <div>
                <h3 className="font-display text-xl font-medium tracking-[-0.04em] text-ivory">
                  {group.title}
                </h3>

                <p className="mt-2 max-w-xs text-xs leading-6 text-silver">
                  {group.description}
                </p>
              </div>

              <div className="flex flex-wrap content-start gap-2 sm:pt-1">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex min-h-9 items-center rounded-full border border-white/10 bg-white/[0.025] px-4 py-2 text-[11px] text-silver transition-colors duration-300 hover:border-steel/40 hover:text-ivory"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Closing note */}
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-xs leading-7 text-white/40">
            My toolkit continues to evolve as I learn and work on new projects.
          </p>

          <a
            href="#projects"
            className="group inline-flex items-center gap-2 text-xs font-medium text-ivory transition-colors hover:text-steel"
          >
            Explore selected projects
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

export default Expertise;
