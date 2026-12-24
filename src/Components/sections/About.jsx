
import { ArrowUpRight } from "lucide-react";

function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative px-5 py-28 sm:px-8 sm:py-36 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          {/* Section introduction */}
          <div>
            <p className="mb-5 text-[10px] font-medium uppercase tracking-[0.25em] text-steel">
              02 / About me
            </p>

            <h2
              id="about-title"
              className="font-display text-4xl font-semibold leading-[1.05] tracking-[-0.065em] text-ivory sm:text-5xl lg:text-6xl"
            >
              Beyond
              <br />
              <span className="text-white/40">the code.</span>
            </h2>

            <div className="mt-9 flex items-center gap-3">
              <span className="h-px w-10 bg-steel" />
              <span className="text-[10px] uppercase tracking-[0.18em] text-silver">
                Lubumbashi, DRC
              </span>
            </div>
          </div>

          {/* Main content */}
          <div className="lg:pt-12">
            <p className="max-w-2xl text-xl leading-[1.7] tracking-[-0.025em] text-ivory sm:text-2xl">
              I'm Glody Mafo Kisanga, a Software Developer interested in
              building useful digital products and thoughtful web experiences.
            </p>

            <div className="mt-8 max-w-2xl space-y-5 text-sm leading-8 text-silver">
              <p>
                My approach combines software development with an eye for
                visual detail. I care about how an application works, how
                people interact with it, and how clearly it communicates its
                purpose.
              </p>

              <p>
                My experience in graphic design has also shaped the way I
                approach interfaces: with attention to structure, consistency,
                typography and the overall user experience.
              </p>

              <p>
                I enjoy learning, solving practical problems and developing
                projects from an idea into a working digital product.
              </p>
            </div>

            <a
              href="#contact"
              className="group mt-10 inline-flex items-center gap-3 border-b border-white/20 pb-2 text-xs font-medium text-ivory transition-colors hover:border-steel hover:text-steel"
            >
              Let's work together
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>

        {/* Personal principles */}
        <div className="mt-24 grid border-y border-white/10 sm:grid-cols-3">
          <div className="py-7 sm:pr-8">
            <span className="text-[9px] uppercase tracking-[0.2em] text-steel">
              01
            </span>
            <h3 className="mt-4 font-display text-lg font-medium text-ivory">
              Purposeful building
            </h3>
            <p className="mt-2 text-xs leading-7 text-silver">
              Creating solutions around real needs and practical use cases.
            </p>
          </div>

          <div className="border-white/10 py-7 sm:border-l sm:px-8">
            <span className="text-[9px] uppercase tracking-[0.2em] text-steel">
              02
            </span>
            <h3 className="mt-4 font-display text-lg font-medium text-ivory">
              Thoughtful design
            </h3>
            <p className="mt-2 text-xs leading-7 text-silver">
              Giving attention to clarity, usability and visual consistency.
            </p>
          </div>

          <div className="border-white/10 py-7 sm:border-l sm:pl-8">
            <span className="text-[9px] uppercase tracking-[0.2em] text-steel">
              03
            </span>
            <h3 className="mt-4 font-display text-lg font-medium text-ivory">
              Continuous learning
            </h3>
            <p className="mt-2 text-xs leading-7 text-silver">
              Improving through practice, exploration and meaningful projects.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
