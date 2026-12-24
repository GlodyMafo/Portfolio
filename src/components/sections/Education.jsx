
import { useState } from "react";
import { ArrowUpRight, GraduationCap } from "lucide-react";
import { certifications, ongoingEducation } from "../../data/education";

function Education() {
  const [showAll, setShowAll] = useState(false);

  const visibleCertifications = showAll
    ? certifications
    : certifications.slice(0, 3);

  const hasMore = certifications.length > 3;

  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="relative px-5 py-28 sm:px-8 sm:py-36 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="mb-5 text-[10px] font-medium uppercase tracking-[0.25em] text-steel">
              05 / Education
            </p>

            <h2
              id="education-title"
              className="font-display text-4xl font-semibold leading-[1.05] tracking-[-0.065em] text-ivory sm:text-5xl lg:text-6xl"
            >
              Learning
              <br />
              <span className="text-white/40">never stops.</span>
            </h2>
          </div>

          <p className="max-w-xs text-sm leading-7 text-silver">
            Certifications and continuous learning that contribute to my
            professional development.
          </p>
        </div>

        {/* Certifications */}
        <div>
          <div className="mb-7 flex items-center justify-between border-b border-white/10 pb-5">
            <h3 className="font-display text-xl font-medium text-ivory">
              Certifications
            </h3>

            <span className="text-[10px] uppercase tracking-[0.16em] text-white/35">
              {certifications.length} credentials
            </span>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {visibleCertifications.map((item, index) => (
              <article
                key={item.id}
                className="group flex min-h-[260px] flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition-colors duration-300 hover:border-steel/30 sm:p-8"
              >
                <div className="flex items-start justify-between">
                  <div className="flex size-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.035] text-steel">
                    <GraduationCap size={19} strokeWidth={1.5} />
                  </div>

                  <span className="text-[10px] tabular-nums text-white/30">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="mt-12">
                  <span className="mb-4 inline-flex rounded-full border border-white/10 px-3 py-1.5 text-[9px] uppercase tracking-[0.15em] text-silver">
                    {item.type}
                  </span>

                  <h4 className="font-display text-xl font-medium leading-snug tracking-[-0.04em] text-ivory">
                    {item.name}
                  </h4>

                  <p className="mt-3 text-sm text-silver">
                    {item.issuer}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="text-[10px] uppercase tracking-[0.14em] text-white/40">
                    {item.date}
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="text-white/30 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-steel"
                  />
                </div>
              </article>
            ))}
          </div>

          {hasMore && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAll((current) => !current)}
                className="group inline-flex min-h-11 items-center gap-3 rounded-full border border-white/15 px-6 py-3 text-xs font-medium text-ivory transition-all duration-300 hover:border-steel/50 hover:bg-white/[0.04]"
              >
                {showAll ? "See less" : "See more"}

                <ArrowUpRight
                  size={15}
                  className={`text-steel transition-transform duration-300 ${
                    showAll
                      ? "rotate-180"
                      : "group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  }`}
                />
              </button>
            </div>
          )}
        </div>

        {/* Ongoing education */}
        <div className="mt-24">
          <div className="mb-7 border-b border-white/10 pb-5">
            <h3 className="font-display text-xl font-medium text-ivory">
              Currently learning
            </h3>
          </div>

          {ongoingEducation.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-5 rounded-2xl border border-white/10 bg-white/[0.025] p-6 sm:flex-row sm:items-center sm:p-8"
            >
              <div className="flex items-start gap-5">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.035] text-steel">
                  <GraduationCap size={19} strokeWidth={1.5} />
                </div>

                <div>
                  <h4 className="font-display text-lg font-medium text-ivory">
                    {item.program}
                  </h4>
                  <p className="mt-1 text-sm text-silver">
                    {item.institution}
                  </p>
                </div>
              </div>

              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-2 text-[9px] uppercase tracking-[0.15em] text-emerald-300">
                <span className="size-1.5 rounded-full bg-emerald-400" />
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
