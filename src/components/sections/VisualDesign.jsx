
import { ArrowUpRight } from "lucide-react";
import { designWorks } from "../../data/designWorks";

function VisualDesign() {
  return (
    <section
      id="visual-design"
      className="border-t border-white/10 px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 grid gap-8 md:grid-cols-[1fr_0.7fr] md:items-end">
          <div>
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.28em] text-[#7898BC]">
              Beyond development
            </p>

            <h2 className="max-w-2xl text-4xl font-semibold tracking-[-0.05em] text-[#F1F0EC] sm:text-5xl lg:text-6xl">
              Visual design,
              <span className="block text-[#777F8B]">
                with intention.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[#A3AAB4] md:ml-auto">
            Alongside software development, I explore visual identity and
            graphic design. This work reflects my interest in composition,
            visual communication and thoughtful details.
          </p>
        </div>

        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {designWorks.map((work, index) => (
            <article key={work.id} className="group">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-[#15191F]">
                <img
                  src={work.image}
                  alt={`${work.title} — ${work.category}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                />

                <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />

                <span className="absolute left-4 top-4 text-[10px] font-medium tracking-[0.2em] text-white/70">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/30 px-3 py-1 text-[10px] text-white/80 backdrop-blur-md">
                  {work.category}
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between gap-4">
                <h3 className="text-base font-medium text-[#F1F0EC]">
                  {work.title}
                </h3>

                <ArrowUpRight
                  size={17}
                  className="shrink-0 text-[#7898BC] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-20 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs uppercase tracking-[0.2em] text-[#777F8B]">
            A complementary creative practice
          </p>

          <p className="text-xs text-[#A3AAB4]">
            Design · Identity · Visual communication
          </p>
        </div>
      </div>
    </section>
  );
}

export default VisualDesign;
