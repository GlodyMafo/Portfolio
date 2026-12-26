
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Building2,
  CalendarDays,
  Download,
  ExternalLink,
  FileBadge,
  GraduationCap,
  ShieldCheck,
  X,
} from "lucide-react";

import {
  certifications,
  ongoingEducation,
} from "../../data/education";

function CredentialViewer({ item, onClose }) {
  const verificationUrl = item.verificationUrl;
  const documentUrl = item.documentUrl;
  const downloadUrl = item.downloadUrl || documentUrl;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-3 backdrop-blur-xl animate-in fade-in duration-300 sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="credential-title"
        className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111315] shadow-2xl animate-in zoom-in-95 duration-300"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Viewer header */}
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-steel">
              <FileBadge size={17} />
            </div>

            <div>
              <p className="text-[9px] uppercase tracking-[0.2em] text-white/35">
                Credential details
              </p>
              <p className="mt-1 text-xs font-medium text-ivory">
                {item.issuer}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close credential viewer"
            className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-white/50 transition-all duration-300 hover:border-white/25 hover:bg-white/[0.06] hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        {/* Viewer content */}
        <div className="grid min-h-0 flex-1 overflow-y-auto lg:grid-cols-[1fr_340px]">
          {/* Document preview */}
          <div className="flex min-h-[360px] flex-col border-b border-white/10 bg-[#0b0d0f] lg:min-h-0 lg:border-b-0 lg:border-r">
            <div className="flex items-center justify-between px-5 py-4 sm:px-8">
              <span className="text-[9px] uppercase tracking-[0.2em] text-white/35">
                Document preview
              </span>

              {documentUrl && (
                <span className="flex items-center gap-2 text-[9px] uppercase tracking-[0.15em] text-emerald-300/70">
                  <span className="size-1.5 rounded-full bg-emerald-400" />
                  Document available
                </span>
              )}
            </div>

            <div className="flex flex-1 items-center justify-center p-5 sm:p-8">
              {documentUrl ? (
                <iframe
                  src={documentUrl}
                  title={`${item.name} document preview`}
                  className="h-[55vh] min-h-[350px] w-full rounded-lg border border-white/10 bg-white lg:h-full"
                />
              ) : (
                <div className="flex max-w-sm flex-col items-center text-center">
                  <div className="mb-6 flex size-20 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.035] text-steel">
                    <GraduationCap size={34} strokeWidth={1} />
                  </div>

                  <span className="text-[9px] uppercase tracking-[0.25em] text-steel">
                    Credential document
                  </span>

                  <h3 className="mt-4 font-display text-2xl font-medium tracking-[-0.04em] text-ivory">
                    {item.name}
                  </h3>

                  <p className="mt-3 text-xs leading-7 text-white/40">
                    The original document has not yet been added to this
                    portfolio. You can still review the credential details.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Credential information */}
          <aside className="flex flex-col justify-between gap-10 p-6 sm:p-8">
            <div>
              <div className="mb-7 flex items-center gap-2">
                <span className="rounded-full border border-steel/25 bg-steel/[0.08] px-3 py-1.5 text-[9px] uppercase tracking-[0.16em] text-steel">
                  {item.type}
                </span>

                <span className="text-[9px] uppercase tracking-[0.15em] text-white/30">
                  Professional record
                </span>
              </div>

              <h2
                id="credential-title"
                className="font-display text-3xl font-semibold leading-tight tracking-[-0.055em] text-ivory sm:text-4xl"
              >
                {item.name}
              </h2>

              <p className="mt-4 text-sm leading-7 text-silver">
                {item.issuer}
              </p>

              <div className="my-9 h-px bg-white/10" />

              <p className="mb-5 text-[9px] font-medium uppercase tracking-[0.22em] text-white/35">
                Credential information
              </p>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <Building2
                    size={17}
                    className="mt-0.5 shrink-0 text-steel"
                  />

                  <div>
                    <p className="text-[9px] uppercase tracking-[0.16em] text-white/35">
                      Issuing institution
                    </p>
                    <p className="mt-2 text-xs leading-6 text-ivory">
                      {item.institution}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <CalendarDays
                    size={17}
                    className="mt-0.5 shrink-0 text-steel"
                  />

                  <div>
                    <p className="text-[9px] uppercase tracking-[0.16em] text-white/35">
                      Date obtained
                    </p>
                    <p className="mt-2 text-xs text-ivory">
                      {item.date}
                    </p>
                  </div>
                </div>

                {item.credentialId && (
                  <div className="flex gap-4">
                    <ShieldCheck
                      size={17}
                      className="mt-0.5 shrink-0 text-steel"
                    />

                    <div>
                      <p className="text-[9px] uppercase tracking-[0.16em] text-white/35">
                        Credential ID
                      </p>
                      <p className="mt-2 break-all text-xs text-ivory">
                        {item.credentialId}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 border-t border-white/10 pt-6">
              {verificationUrl ? (
                <a
                  href={verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-12 w-full items-center justify-between rounded-full bg-ivory px-5 text-xs font-medium text-[#111315] transition-colors hover:bg-white"
                >
                  Verify credential
                  <ExternalLink size={15} />
                </a>
              ) : (
                <div className="rounded-xl border border-white/10 bg-white/[0.025] p-4">
                  <div className="flex items-center gap-2 text-white/60">
                    <ShieldCheck size={15} />
                    <span className="text-[10px] font-medium">
                      Official verification unavailable
                    </span>
                  </div>
                  <p className="mt-2 text-[10px] leading-5 text-white/35">
                    An official verification link has not been provided.
                  </p>
                </div>
              )}

              {downloadUrl && (
                <a
                  href={downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-12 w-full items-center justify-between rounded-full border border-white/15 px-5 text-xs font-medium text-ivory transition-colors hover:border-steel/50 hover:bg-white/[0.04]"
                >
                  View / download document
                  <Download size={15} />
                </a>
              )}

              <p className="pt-2 text-center text-[9px] text-white/25">
                Credential information provided for professional reference.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

function Education() {
  const [showAll, setShowAll] = useState(false);
  const [selectedCredential, setSelectedCredential] = useState(null);

  const visibleCertifications = showAll
    ? certifications
    : certifications.slice(0, 3);

  const hasMore = certifications.length > 3;

  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="relative overflow-hidden px-5 pt-8 pb-24 sm:px-8 sm:pt-10 sm:pb-28 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="relative mb-16 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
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
            Every qualification represents a step forward in my
            professional and academic journey.
          </p>

          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-2 -top-12 hidden select-none font-display text-[180px] font-semibold leading-none tracking-[-0.1em] text-white/[0.018] lg:block"
          >
            05
          </span>
        </div>

        {/* Certifications */}
        <div>
          <div className="mb-7 flex items-center justify-between border-b border-white/10 pb-5">
            <div>
              <p className="mb-2 text-[9px] uppercase tracking-[0.2em] text-steel">
                Academic & professional
              </p>

              <h3 className="font-display text-xl font-medium text-ivory">
                Certifications & credentials
              </h3>
            </div>

            <span className="text-[9px] uppercase tracking-[0.16em] text-white/35 sm:text-[10px]">
              {certifications.length} credentials
            </span>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {visibleCertifications.map((item, index) => (
              <article
                key={item.id}
                className="group relative"
              >
                <button
                  type="button"
                  onClick={() => setSelectedCredential(item)}
                  aria-label={`View details for ${item.name}`}
                  aria-haspopup="dialog"
                  className="relative flex min-h-[280px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] p-6 text-left transition-all duration-500 hover:-translate-y-1 hover:border-steel/40 hover:bg-white/[0.045] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel sm:p-8"
                >
                  {/* Decorative background */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 size-36 rounded-full border border-white/[0.035] transition-transform duration-700 group-hover:scale-150"
                  />

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-4 -top-4 size-24 rounded-full border border-white/[0.035] transition-transform duration-700 group-hover:scale-125"
                  />

                  <div className="relative flex w-full items-start justify-between">
                    <div className="flex size-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.035] text-steel transition-all duration-500 group-hover:border-steel/30 group-hover:bg-steel/[0.08]">
                      <GraduationCap size={21} strokeWidth={1.4} />
                    </div>

                    <span className="text-[10px] tabular-nums tracking-[0.15em] text-white/30">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="relative mt-12 w-full">
                    <span className="mb-4 inline-flex rounded-full border border-white/10 px-3 py-1.5 text-[9px] uppercase tracking-[0.15em] text-silver">
                      {item.type}
                    </span>

                    <h4 className="font-display text-xl font-medium leading-snug tracking-[-0.04em] text-ivory transition-colors duration-300 group-hover:text-white">
                      {item.name}
                    </h4>

                    <p className="mt-3 text-sm text-silver">
                      {item.issuer}
                    </p>
                  </div>

                  <div className="relative mt-8 flex w-full items-center justify-between border-t border-white/10 pt-5">
                    <span className="text-[10px] uppercase tracking-[0.14em] text-white/40">
                      {item.date}
                    </span>

                    <span className="flex items-center gap-2 text-[10px] font-medium text-steel transition-colors group-hover:text-ivory">
                      Explore credential

                      <ArrowUpRight
                        size={15}
                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>
                </button>
              </article>
            ))}
          </div>

          {/* See more */}
          {hasMore && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAll((current) => !current)}
                className="group inline-flex min-h-11 items-center gap-3 rounded-full border border-white/15 px-6 py-3 text-xs font-medium text-ivory transition-all duration-300 hover:border-steel/50 hover:bg-white/[0.04]"
              >
                {showAll ? "See less" : "See more"}

                <ArrowDown
                  size={15}
                  className={`text-steel transition-transform duration-300 ${
                    showAll
                      ? "rotate-180"
                      : "group-hover:translate-y-0.5"
                  }`}
                />
              </button>
            </div>
          )}
        </div>

        {/* Currently learning */}
        <div className="mt-16 sm:mt-20">
          <div className="mb-7 flex items-end justify-between border-b border-white/10 pb-5">
            <div>
              <p className="mb-2 text-[9px] uppercase tracking-[0.2em] text-steel">
                Looking ahead
              </p>

              <h3 className="font-display text-xl font-medium text-ivory">
                Currently learning
              </h3>
            </div>

            <span className="hidden text-[9px] uppercase tracking-[0.15em] text-white/30 sm:block">
              Continuous development
            </span>
          </div>

          <div className="space-y-4">
            {ongoingEducation.map((item, index) => (
              <article
                key={item.id}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition-all duration-500 hover:border-steel/30 hover:bg-white/[0.04] sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-16 size-48 rounded-full border border-white/[0.035] transition-transform duration-700 group-hover:scale-125"
                />

                <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-5">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.035] text-steel transition-colors duration-300 group-hover:border-steel/30">
                      <GraduationCap size={21} strokeWidth={1.4} />
                    </div>

                    <div>
                      <span className="text-[9px] uppercase tracking-[0.2em] text-white/35">
                        {String(index + 1).padStart(2, "0")} / Academic journey
                      </span>

                      <h4 className="mt-3 font-display text-xl font-medium tracking-[-0.04em] text-ivory sm:text-2xl">
                        {item.program}
                      </h4>

                      <p className="mt-2 text-sm text-silver">
                        {item.institution}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-2 text-[9px] uppercase tracking-[0.15em] text-emerald-300">
                    <span className="size-1.5 rounded-full bg-emerald-400" />
                    {item.status}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Closing note */}
        <div className="mt-12 flex items-center gap-3">
          <span className="h-px w-8 bg-steel/50" />
          <p className="text-[9px] uppercase tracking-[0.2em] text-white/30">
            Learning is an ongoing process
          </p>
        </div>
      </div>

      {/* Immersive credential viewer */}
      {selectedCredential && (
        <CredentialViewer
          item={selectedCredential}
          onClose={() => setSelectedCredential(null)}
        />
      )}
    </section>
  );
}

export default Education;
