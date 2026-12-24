
import experiences from "../../data/experience";

function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="relative px-5 py-28 sm:px-8 sm:py-36 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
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

          <p className="max-w-md text-sm leading-8 text-silver lg:mt-12">
            A journey shaped by professional experience, creative work and
            continuous development across different fields.
          </p>
        </div>

        <div className="border-t border-white/10">
          {experiences.map((experience, index) => (
            <article
              key={experience.id}
              className="grid gap-5 border-b border-white/10 py-9 sm:grid-cols-[150px_1fr_1.2fr] sm:gap-8 sm:py-11"
            >
              <div>
                <span className="text-xs text-silver">
                  {experience.period}
                </span>
                <p className="mt-2 text-[9px] uppercase tracking-[0.18em] text-white/30">
                  {experience.type}
                </p>
              </div>

              <div>
                <span className="mb-3 block text-[9px] uppercase tracking-[0.2em] text-steel">
                  0{index + 1}
                </span>

                <h3 className="font-display text-xl font-medium tracking-[-0.04em] text-ivory sm:text-2xl">
                  {experience.role}
                </h3>

                <p className="mt-2 text-sm text-silver">
                  {experience.company}
                </p>
              </div>

              <div className="sm:pt-7">
                <p className="max-w-lg text-xs leading-7 text-silver">
                  {experience.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
