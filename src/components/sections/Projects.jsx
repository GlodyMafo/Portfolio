
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Github,
  Monitor,
  X,
} from "lucide-react";

import projects from "../../data/projects";

/* --------------------------------
   Shared project data
--------------------------------- */

const featuredProject = projects.find((project) => project.featured);
const otherProjects = projects.filter((project) => !project.featured);
const allProjects = projects;

const AT_MARKET_LOGO =
  "/images/projects/at-market/at-market-logo-transparent.png";

/* --------------------------------
   Scroll reveal animation
--------------------------------- */

function Reveal({ children, className = "", delay = 0 }) {
  const elementRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={elementRef}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-10 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* --------------------------------
   Project logo
   No automatic logo extraction
--------------------------------- */

function ProjectLogo({ project, size = "large" }) {
  const [imageFailed, setImageFailed] = useState(false);

  const dimensions =
    size === "small"
      ? "size-14 sm:size-16"
      : "size-20 sm:size-24";

  useEffect(() => {
    setImageFailed(false);
  }, [project.id, project.logo]);

  return (
    <div
      className={`flex ${dimensions} shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-3`}
    >
      {project.logo && !imageFailed ? (
        <img
          src={project.logo}
          alt={`${project.name} logo`}
          onError={() => setImageFailed(true)}
          className="h-full w-full object-contain rounded-xl"
          loading="lazy"
          decoding="async"
        />
      ) : (
        <span className="font-display text-[9px] uppercase tracking-[0.15em] text-white/25">
          Logo
        </span>
      )}
    </div>
  );
}

/* --------------------------------
   Project external links
--------------------------------- */

function ProjectLinks({ project }) {
  return (
    <div className="flex flex-wrap gap-3">
      {project.demoUrl && (
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 rounded-full bg-ivory px-6 py-4 text-xs font-medium text-[#101318] transition-all duration-300 hover:-translate-y-1 hover:bg-steel"
        >
          Open live website
          <ExternalLink
            size={15}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      )}

      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 rounded-full border border-white/15 px-6 py-4 text-xs text-ivory transition-all duration-300 hover:-translate-y-1 hover:border-white/40 hover:bg-white/[0.06]"
        >
          <Github size={16} />
          View source code
          <ExternalLink size={13} />
        </a>
      )}

      {!project.demoUrl && !project.githubUrl && (
        <p className="text-xs leading-7 text-white/35">
          Project links will be available soon.
        </p>
      )}
    </div>
  );
}

/* --------------------------------
   Animated project visual
   Used only for other projects
--------------------------------- */

function ProjectMotionVisual({ project }) {
  const visualContent = {
    kelaxi: {
      eyebrow: "Education platform",
      title: "Learning",
      subtitle: "Management made simpler.",
      cards: [
        { label: "Students", value: "Manage records", width: "w-[78%]" },
        { label: "Attendance", value: "Track activity", width: "w-[88%]" },
        { label: "Academic", value: "Organize learning", width: "w-[68%]" },
      ],
      accent: "bg-blue-400",
    },
    "josephine-converter": {
      eyebrow: "File conversion",
      title: "Convert",
      subtitle: "Files, made simpler.",
      cards: [
        { label: "Documents", value: "Upload files", width: "w-[78%]" },
        { label: "Conversion", value: "Process format", width: "w-[88%]" },
        { label: "Downloads", value: "Ready to export", width: "w-[68%]" },
      ],
      accent: "bg-[#E98D52]",
    },
    "gari-exposition": {
      eyebrow: "Digital experience",
      title: "Discover",
      subtitle: "A space for exploration.",
      cards: [
        { label: "Exhibition", value: "Explore content", width: "w-[78%]" },
        { label: "Collection", value: "Discover stories", width: "w-[88%]" },
        { label: "Experience", value: "View details", width: "w-[68%]" },
      ],
      accent: "bg-amber-300",
    },
    "contact-book": {
      eyebrow: "Contact management",
      title: "Connect",
      subtitle: "Keep everything organized.",
      cards: [
        { label: "Contacts", value: "Manage people", width: "w-[78%]" },
        { label: "Organization", value: "Group information", width: "w-[88%]" },
        { label: "Directory", value: "Find contacts", width: "w-[68%]" },
      ],
      accent: "bg-emerald-400",
    },
  };

  const content = visualContent[project.id] || {
    eyebrow: "Digital project",
    title: "Create",
    subtitle: "Ideas brought to life.",
    cards: [
      { label: "Workspace", value: "Organize content", width: "w-[78%]" },
      { label: "Experience", value: "Explore features", width: "w-[88%]" },
      { label: "Details", value: "Discover more", width: "w-[68%]" },
    ],
    accent: "bg-sky-400",
  };

  const ExploreElement = project.demoUrl ? "a" : "div";

  return (
    <div className="relative mx-auto flex w-full max-w-[420px] items-center justify-center py-3 lg:py-0">
      {/* Background atmosphere */}
      <div className="absolute left-1/2 top-1/2 size-[270px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-steel/[0.08] blur-[75px] sm:size-[360px]" />

      <div className="absolute left-1/2 top-1/2 aspect-square w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06]" />
      <div className="absolute left-1/2 top-1/2 aspect-square w-[65%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.07]" />

      {/* Floating decorative elements */}
      <div className="absolute right-[8%] top-[10%] size-3 animate-pulse rounded-full bg-steel/70 shadow-[0_0_25px_rgba(120,152,188,0.7)]" />

      <div
        className="absolute bottom-[15%] left-[8%] size-2 animate-ping rounded-full bg-white/30"
        style={{ animationDuration: "3.5s" }}
      />

      <div
        className="absolute right-[12%] top-[34%] size-10 animate-spin rounded-xl border border-white/10 border-t-steel/80"
        style={{ animationDuration: "12s" }}
      />

      {/* Main floating interface */}
      <div className="relative z-10 w-[88%] max-w-[340px] animate-[projectFloat_7s_ease-in-out_infinite]">
        <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#111720]/95 shadow-[0_30px_100px_rgba(0,0,0,0.45)] backdrop-blur-xl">
          {/* Interface header */}
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className={`size-2 rounded-full ${content.accent}`} />
              <span className="text-[9px] uppercase tracking-[0.2em] text-white/50">
                {content.eyebrow}
              </span>
            </div>

            <div className="flex gap-1.5">
              <span className="size-1 rounded-full bg-white/25" />
              <span className="size-1 rounded-full bg-white/25" />
              <span className="size-1 rounded-full bg-white/25" />
            </div>
          </div>

          {/* Interface content */}
          <div className="p-4 sm:p-5">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="mb-2 text-[8px] uppercase tracking-[0.2em] text-white/35">
                  Overview
                </p>

                <h3 className="font-display text-2xl font-medium tracking-[-0.07em] text-ivory sm:text-3xl">
                  {content.title}
                  <span className="text-steel">.</span>
                </h3>

                <p className="mt-2 text-[10px] text-white/40">
                  {content.subtitle}
                </p>
              </div>

              <div className="flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                <Monitor size={17} className="text-white/60" />
              </div>
            </div>

            {/* Animated horizontal indicators */}
            <div className="mb-4 flex gap-2">
              <div className={`h-1.5 flex-1 rounded-full ${content.accent} opacity-80`} />
              <div className="h-1.5 flex-1 rounded-full bg-white/10" />
              <div className="h-1.5 flex-1 rounded-full bg-white/10" />
              <div className="h-1.5 flex-1 rounded-full bg-white/10" />
            </div>

            {/* Floating information cards */}
            <div className="space-y-2.5">
              {content.cards.map((card, index) => (
                <div
                  key={card.label}
                  className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.025] p-3 transition-all duration-500 hover:translate-x-1 hover:bg-white/[0.05]"
                  style={{
                    animation: "projectCardIn 0.8s ease-out both",
                    animationDelay: `${index * 180}ms`,
                  }}
                >
                  <div className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${content.accent}/10`}>
                    <span className={`size-2 rounded-full ${content.accent}`} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-medium text-ivory">
                      {card.label}
                    </p>

                    <p className="mt-1 text-[9px] text-white/35">
                      {card.value}
                    </p>
                  </div>

                  <div className="flex w-16 shrink-0 flex-col gap-1.5">
                    <span className={`h-1 rounded-full bg-white/15 ${card.width}`} />
                    <span className="h-1 w-full rounded-full bg-white/[0.06]" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interface footer */}
          <div className="flex items-center justify-between border-t border-white/10 px-4 py-3">
            <span className="text-[8px] uppercase tracking-[0.18em] text-white/30">
              Digital experience
            </span>

            <span className="flex items-center gap-2 text-[9px] text-white/45">
              <span className={`size-1.5 rounded-full ${content.accent}`} />
              Interactive concept
            </span>
          </div>
        </div>
      </div>

      {/* Secondary floating card */}
      <div className="absolute -left-1 top-[18%] z-20 hidden w-32 animate-[projectFloatReverse_6s_ease-in-out_infinite] rounded-xl border border-white/10 bg-[#171D27]/90 p-3 shadow-xl backdrop-blur-xl sm:block">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[8px] uppercase tracking-[0.16em] text-white/35">
            Project
          </span>

          <span className={`size-1.5 rounded-full ${content.accent}`} />
        </div>

        <div className="mb-2 h-1.5 w-3/4 rounded-full bg-white/25" />
        <div className="h-1 w-1/2 rounded-full bg-white/10" />
      </div>

      {/* Bottom floating Explore card */}
      <ExploreElement
        {...(project.demoUrl
          ? {
              href: project.demoUrl,
              target: "_blank",
              rel: "noopener noreferrer",
            }
          : {})}
        aria-label={
          project.demoUrl
            ? `Explore ${project.name} live website`
            : undefined
        }
        title={project.demoUrl ? `Open ${project.name} website` : undefined}
        className={`absolute -right-1 bottom-[13%] z-20 hidden w-36 animate-[projectFloat_5s_ease-in-out_infinite] rounded-xl border border-white/10 bg-[#171D27]/95 p-3 shadow-xl backdrop-blur-xl sm:block ${
          project.demoUrl
            ? "cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:border-steel/50 hover:bg-[#202A37]"
            : ""
        }`}
      >
        <div className="flex items-center gap-3">
          <div className={`flex size-8 items-center justify-center rounded-lg ${content.accent}/10`}>
            <ArrowUpRight size={15} className="text-white/70" />
          </div>

          <div>
            <p className="text-[9px] text-ivory">Explore</p>
            <p className="mt-1 text-[8px] text-white/35">
              Project details
            </p>
          </div>
        </div>
      </ExploreElement>

      {/* Animation keyframes */}
      <style>
        {`
          @keyframes projectFloat {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-13px); }
          }

          @keyframes projectFloatReverse {
            0%, 100% { transform: translateY(0px) rotate(-3deg); }
            50% { transform: translateY(12px) rotate(2deg); }
          }

          @keyframes projectCardIn {
            from {
              opacity: 0;
              transform: translateY(12px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .animate-\\[projectFloat_7s_ease-in-out_infinite\\],
            .animate-\\[projectFloatReverse_6s_ease-in-out_infinite\\],
            .animate-\\[projectFloat_5s_ease-in-out_infinite\\] {
              animation: none !important;
            }
          }
        `}
      </style>
    </div>
  );
}

/* --------------------------------
   Live website preview
--------------------------------- */

function LivePreview({ project }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const previewUrl = project.previewUrl || project.demoUrl;

  useEffect(() => {
    setLoaded(false);
    setFailed(false);
  }, [project.id, previewUrl]);

  return (
    <section className="px-5 py-12 sm:px-10 sm:py-16 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="mb-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-[9px] uppercase tracking-[0.24em] text-steel">
                Live experience
              </p>

              <h2 className="font-display text-3xl font-medium tracking-[-0.06em] text-ivory sm:text-4xl">
                Explore the product.
              </h2>

              <p className="mt-3 max-w-xl text-xs leading-7 text-silver">
                Explore the actual interface of this project.
              </p>
            </div>

            {previewUrl && (
              <a
                href={previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-ivory px-5 py-3 text-xs font-medium text-[#101318] transition-all duration-300 hover:-translate-y-1 hover:bg-steel"
              >
                Open in browser
                <ExternalLink
                  size={14}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            )}
          </div>

          {/* Live experience preview */}
          <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-white/10 bg-[#11151B] shadow-xl shadow-black/20">
            {/* Browser toolbar */}
            <div className="flex items-center gap-3 border-b border-white/10 bg-[#171C24] px-4 py-3 sm:px-5">
              <div className="flex gap-1.5">
                <span className="size-2 rounded-full bg-red-400/70" />
                <span className="size-2 rounded-full bg-yellow-400/70" />
                <span className="size-2 rounded-full bg-green-400/70" />
              </div>

              <div className="mx-auto flex min-w-0 max-w-lg flex-1 items-center justify-center gap-2 rounded-lg border border-white/10 bg-black/20 px-3 py-2">
                <Monitor size={11} className="shrink-0 text-white/35" />

                <span className="truncate text-[9px] text-white/40">
                  {previewUrl || "Live preview unavailable"}
                </span>
              </div>

              {loaded && (
                <span className="hidden items-center gap-2 text-[9px] uppercase tracking-wider text-emerald-300 sm:flex">
                  <span className="size-1.5 rounded-full bg-emerald-400" />
                  Loaded
                </span>
              )}
            </div>

            {/* Preview content */}
            <div className="relative min-h-[300px] bg-[#0C0F14]">
              {previewUrl && !failed ? (
                <>
                  {!loaded && (
                    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-[#0C0F14]">
                      <span className="size-6 animate-spin rounded-full border-2 border-white/10 border-t-steel" />

                      <span className="text-[9px] uppercase tracking-[0.2em] text-white/40">
                        Loading live experience
                      </span>
                    </div>
                  )}

                  <iframe
                    key={project.id}
                    src={previewUrl}
                    title={`${project.name} live preview`}
                    loading="lazy"
                    onLoad={() => setLoaded(true)}
                    onError={() => setFailed(true)}
                    className="relative z-0 h-[430px] w-full border-0 bg-white sm:h-[500px]"
                    allow="fullscreen"
                  />
                </>
              ) : (
                <div className="flex min-h-[300px] flex-col items-center justify-center px-6 py-10 text-center">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt || project.name}
                      className="mb-6 max-h-[260px] w-full max-w-3xl rounded-xl border border-white/10 object-contain"
                    />
                  ) : (
                    <Monitor size={32} className="mb-4 text-white/20" />
                  )}

                  <p className="font-display text-lg text-ivory">
                    {previewUrl
                      ? "Preview unavailable in this window"
                      : "Live preview coming soon"}
                  </p>

                  <p className="mt-2 max-w-md text-xs leading-6 text-silver">
                    {previewUrl
                      ? "This website may restrict embedded previews. You can still open it directly in your browser."
                      : "A live preview will appear here once a public preview URL is available."}
                  </p>

                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-2 text-xs text-steel transition-colors hover:text-ivory"
                    >
                      Open website
                      <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

          <p className="mt-3 text-[9px] leading-6 text-white/30">
            Some websites may block embedded previews for security reasons.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------------
   Immersive project experience
--------------------------------- */

function ProjectExperience({ project, onClose }) {
  const [activeProject, setActiveProject] = useState(project);
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  const scrollRef = useRef(null);
  const closeTimer = useRef(null);
  const closingRef = useRef(false);

  const currentIndex = allProjects.findIndex(
    (item) => item.id === activeProject.id
  );

  const nextProject =
    allProjects[(currentIndex + 1) % allProjects.length];

  const previousProject =
    allProjects[
      (currentIndex - 1 + allProjects.length) % allProjects.length
    ];

  const handleClose = useCallback(() => {
    if (closingRef.current) return;

    closingRef.current = true;
    setVisible(false);

    closeTimer.current = window.setTimeout(() => {
      onClose();
    }, 500);
  }, [onClose]);

  const handleNavigate = useCallback((nextProjectItem) => {
    closingRef.current = false;
    setActiveProject(nextProjectItem);
    setProgress(0);
  }, []);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setVisible(true);
    });

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        handleClose();
      }

      if (event.key === "ArrowRight") {
        handleNavigate(nextProject);
      }

      if (event.key === "ArrowLeft") {
        handleNavigate(previousProject);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(closeTimer.current);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [handleClose, handleNavigate, nextProject, previousProject]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: 0,
        behavior: "auto",
      });
    }

    setProgress(0);
  }, [activeProject.id]);

  const handleScroll = (event) => {
    const element = event.currentTarget;
    const maxScroll = element.scrollHeight - element.clientHeight;

    setProgress(
      maxScroll > 0
        ? (element.scrollTop / maxScroll) * 100
        : 0
    );
  };

  const isFeatured = activeProject.featured;

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#090B0F] transition-opacity duration-500 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Reading progress */}
      <div className="absolute left-0 top-0 z-[120] h-[2px] w-full bg-white/5">
        <div
          className="h-full bg-steel transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Floating navigation */}
      <header className="absolute left-0 right-0 top-0 z-[110] flex items-center justify-between border-b border-white/10 bg-[#090B0F]/75 px-5 py-4 backdrop-blur-xl sm:px-8 lg:px-12">
        <button
          type="button"
          onClick={handleClose}
          className="group flex items-center gap-3 text-[10px] uppercase tracking-[0.18em] text-silver transition-colors hover:text-ivory"
        >
          <span className="flex size-9 items-center justify-center rounded-full border border-white/10 transition-all duration-300 group-hover:-translate-x-1 group-hover:border-white/30">
            <X size={16} />
          </span>

          <span className="hidden sm:inline">Back to portfolio</span>
          <span className="sm:hidden">Close</span>
        </button>

        <div className="hidden items-center gap-3 sm:flex">
          <span className="text-[9px] uppercase tracking-[0.18em] text-white/30">
            Selected work
          </span>

          <span className="h-px w-8 bg-white/20" />

          <span className="text-[10px] tabular-nums text-silver">
            {String(currentIndex + 1).padStart(2, "0")} /{" "}
            {String(allProjects.length).padStart(2, "0")}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleNavigate(previousProject)}
            aria-label="Previous project"
            className="flex size-9 items-center justify-center rounded-full border border-white/10 text-silver transition-all hover:border-white/30 hover:text-ivory"
          >
            <ArrowLeft size={15} />
          </button>

          <button
            type="button"
            onClick={() => handleNavigate(nextProject)}
            aria-label="Next project"
            className="flex size-9 items-center justify-center rounded-full border border-white/10 text-silver transition-all hover:border-white/30 hover:text-ivory"
          >
            <ArrowRight size={15} />
          </button>
        </div>
      </header>

      <main
        ref={scrollRef}
        onScroll={handleScroll}
        className="h-full overflow-y-auto overscroll-contain"
      >
        {/* --------------------------------
            AT-MARKET — ORIGINAL DESIGN
        --------------------------------- */}

        {isFeatured ? (
          <>
            <section className="relative flex min-h-screen flex-col justify-end overflow-hidden px-6 pb-16 pt-32 sm:px-10 sm:pb-20 lg:px-20">
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -right-40 top-20 size-[600px] rounded-full border border-white/[0.05]" />
                <div className="absolute -right-20 top-40 size-[420px] rounded-full border border-white/[0.05]" />
                <div className="absolute -bottom-40 -left-20 size-[600px] rounded-full bg-steel/[0.10] blur-[120px]" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#090B0F]/20 to-[#090B0F]" />
              </div>

              <div className="relative z-10 mx-auto w-full max-w-7xl">
                <div className="mb-8 flex flex-wrap items-center gap-4">
                  <span className="text-[9px] uppercase tracking-[0.24em] text-steel">
                    Project {String(currentIndex + 1).padStart(2, "0")}
                  </span>

                  <span className="h-px w-10 bg-white/20" />

                  <span className="text-[9px] uppercase tracking-[0.2em] text-white/45">
                    {activeProject.category}
                  </span>

                  {activeProject.status && (
                    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-1.5 text-[9px] uppercase tracking-[0.15em] text-emerald-300">
                      <span className="size-1.5 rounded-full bg-emerald-400" />
                      {activeProject.status}
                    </span>
                  )}
                </div>

                <div className="max-w-6xl">
                  <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-7">
                    <h1 className="font-display text-[clamp(4.5rem,14vw,12rem)] font-semibold leading-[0.76] tracking-[-0.11em] text-ivory">
                      A&T
                      <br />
                      <span className="text-white/30">MARKET</span>
                      <span className="text-steel">.</span>
                    </h1>

                    <div className="flex shrink-0 items-center gap-4 border-l border-white/15 pb-2 pl-6 sm:pl-8">
                      <img
                        src={activeProject.logo || AT_MARKET_LOGO}
                        alt="Logo officiel A&T Market"
                        className="block h-auto w-24 object-contain sm:w-32 lg:w-40"
                      />

                      <span className="hidden max-w-28 text-[9px] uppercase leading-5 tracking-[0.18em] text-white/35 sm:block">
                        Official brand identity
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-10 flex flex-col justify-between gap-8 border-t border-white/15 pt-6 sm:flex-row sm:items-end">
                  <p className="max-w-xl text-sm leading-8 text-silver sm:text-base">
                    {activeProject.description}
                  </p>

                  <div className="flex shrink-0 items-center gap-3 text-[9px] uppercase tracking-[0.18em] text-white/40">
                    Scroll to explore

                    <span className="flex size-9 items-center justify-center rounded-full border border-white/15">
                      <ArrowDown size={14} />
                    </span>
                  </div>
                </div>
              </div>
            </section>

            <section className="px-6 py-24 sm:px-10 sm:py-32 lg:px-20">
              <div className="mx-auto max-w-7xl">
                <Reveal>
                  <p className="mb-8 text-[9px] uppercase tracking-[0.24em] text-steel">
                    01 / Project overview
                  </p>

                  <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
                    <h2 className="font-display text-3xl font-medium leading-tight tracking-[-0.06em] text-ivory sm:text-5xl">
                      A closer look
                      <br />
                      <span className="text-white/35">
                        at the project.
                      </span>
                    </h2>

                    <div>
                      <p className="text-sm leading-9 text-silver sm:text-base">
                        {activeProject.description}
                      </p>

                      <div className="mt-10 grid grid-cols-2 gap-8 border-t border-white/10 pt-7">
                        <div>
                          <p className="mb-3 text-[9px] uppercase tracking-[0.2em] text-white/30">
                            Category
                          </p>
                          <p className="text-sm text-ivory">
                            {activeProject.category}
                          </p>
                        </div>

                        <div>
                          <p className="mb-3 text-[9px] uppercase tracking-[0.2em] text-white/30">
                            Year
                          </p>
                          <p className="text-sm text-ivory">
                            {activeProject.year}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </section>

            <section className="px-6 py-20 sm:px-10 lg:px-20">
              <Reveal>
                <div className="mx-auto max-w-7xl rounded-3xl border border-white/10 bg-graphite p-8 sm:p-12 lg:p-16">
                  <p className="mb-6 text-[9px] uppercase tracking-[0.22em] text-steel">
                    Development focus
                  </p>

                  <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {(activeProject.developmentFocus || []).map(
                      (item, index) => (
                        <div
                          key={item}
                          className="border-t border-white/15 pt-5"
                        >
                          <span className="mb-5 block text-[10px] text-white/30">
                            0{index + 1}
                          </span>

                          <h3 className="font-display text-xl text-ivory sm:text-2xl">
                            {item}
                          </h3>
                        </div>
                      )
                    )}
                  </div>
                </div>
              </Reveal>
            </section>

            <section className="px-6 py-24 sm:px-10 sm:py-32 lg:px-20">
              <div className="mx-auto max-w-7xl">
                <Reveal>
                  <p className="mb-8 text-[9px] uppercase tracking-[0.24em] text-steel">
                    02 / Explore
                  </p>

                  <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
                    <div>
                      <h2 className="font-display text-4xl font-medium tracking-[-0.07em] text-ivory sm:text-6xl">
                        Want to see
                        <br />
                        <span className="text-white/35">
                          it in action?
                        </span>
                      </h2>

                      <p className="mt-6 max-w-lg text-sm leading-8 text-silver">
                        Explore the project directly or take a closer look
                        at its source code.
                      </p>
                    </div>

                    <ProjectLinks project={activeProject} />
                  </div>
                </Reveal>
              </div>
            </section>
          </>
        ) : (
          <>
            {/* --------------------------------
                OTHER PROJECTS — CASE STUDY
            --------------------------------- */}

            {/* Project identity */}
            <section className="relative flex min-h-[65vh] flex-col justify-center overflow-hidden bg-[#090B0F] px-6 pb-10 pt-28 sm:px-10 sm:pb-12 sm:pt-32 lg:px-20">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(120,152,188,0.09),transparent_45%)]" />

              <div className="relative z-10 mx-auto w-full max-w-7xl">
                <div className="mb-5 flex flex-wrap items-center gap-3 sm:mb-6">
                  <span className="text-[9px] uppercase tracking-[0.24em] text-steel">
                    Project {String(currentIndex + 1).padStart(2, "0")}
                  </span>

                  <span className="h-px w-10 bg-white/20" />

                  <span className="text-[9px] uppercase tracking-[0.2em] text-white/45">
                    {activeProject.category}
                  </span>
                </div>

                {/* Two-column immersive opening */}
                <div className="grid items-center gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
                  {/* Left: Project identity */}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-end justify-between gap-5 border-b border-white/15 pb-5 sm:pb-6">
                      <div className="flex min-w-0 items-center gap-4 sm:gap-5">
                        <ProjectLogo project={activeProject} />

                        <div className="min-w-0">
                          <p className="mb-2 text-[9px] uppercase tracking-[0.2em] text-white/35">
                            Project identity
                          </p>

                          <h1 className="max-w-4xl break-words font-display text-[clamp(2.8rem,7vw,6rem)] font-semibold leading-[0.9] tracking-[-0.08em] text-ivory">
                            {activeProject.name}
                            <span className="text-steel">.</span>
                          </h1>
                        </div>
                      </div>

                      <div className="shrink-0">
                        <p className="mb-2 text-[9px] uppercase tracking-[0.2em] text-white/30">
                          Year
                        </p>

                        <p className="text-sm text-ivory">
                          {activeProject.year}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5">
                      <p className="max-w-2xl text-sm leading-8 text-silver sm:text-base">
                        {activeProject.description}
                      </p>

                      <div className="mt-5 flex items-center gap-3 text-[9px] uppercase tracking-[0.18em] text-white/40">
                        Scroll to explore

                        <span className="flex size-9 items-center justify-center rounded-full border border-white/15">
                          <ArrowDown size={14} />
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Animated project composition */}
                  <div className="relative min-w-0">
                    <ProjectMotionVisual project={activeProject} />
                  </div>
                </div>
              </div>
            </section>

            {/* Project overview */}
            <section className="px-6 py-16 sm:px-10 sm:py-20 lg:px-20">
              <div className="mx-auto max-w-7xl">
                <Reveal>
                  <p className="mb-6 text-[9px] uppercase tracking-[0.24em] text-steel">
                    01 / Project overview
                  </p>

                  <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
                    <h2 className="font-display text-3xl font-medium leading-tight tracking-[-0.06em] text-ivory sm:text-5xl">
                      Built with
                      <br />
                      <span className="text-white/35">
                        purpose in mind.
                      </span>
                    </h2>

                    <div>
                      <p className="text-sm leading-9 text-silver sm:text-base">
                        {activeProject.overview ||
                          "A detailed overview of this project will be added soon."}
                      </p>

                      <div className="mt-7 grid grid-cols-2 gap-8 border-t border-white/10 pt-6">
                        <div>
                          <p className="mb-3 text-[9px] uppercase tracking-[0.2em] text-white/30">
                            Category
                          </p>

                          <p className="text-sm text-ivory">
                            {activeProject.category}
                          </p>
                        </div>

                        <div>
                          <p className="mb-3 text-[9px] uppercase tracking-[0.2em] text-white/30">
                            Year
                          </p>

                          <p className="text-sm text-ivory">
                            {activeProject.year}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </section>

            {/* Live preview */}
            <LivePreview project={activeProject} />

            {/* Features */}
            {activeProject.features?.length > 0 && (
              <section className="px-6 py-14 sm:px-10 sm:py-16 lg:px-20">
                <div className="mx-auto max-w-7xl">
                  <Reveal>
                    <p className="mb-6 text-[9px] uppercase tracking-[0.24em] text-steel">
                      02 / Key features
                    </p>

                    <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
                      <h2 className="font-display text-3xl font-medium tracking-[-0.06em] text-ivory sm:text-5xl">
                        What makes
                        <br />
                        <span className="text-white/35">
                          it work.
                        </span>
                      </h2>

                      <div className="grid gap-x-8 sm:grid-cols-2">
                        {activeProject.features.map((feature, index) => (
                          <div
                            key={feature}
                            className="flex items-center gap-4 border-t border-white/10 py-5"
                          >
                            <span className="text-[10px] tabular-nums text-steel">
                              {String(index + 1).padStart(2, "0")}
                            </span>

                            <h3 className="text-sm text-ivory">
                              {feature}
                            </h3>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                </div>
              </section>
            )}

            {/* Challenge and solution */}
            {(activeProject.challenge || activeProject.solution) && (
              <section className="px-6 py-14 sm:px-10 lg:px-20">
                <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2">
                  {activeProject.challenge && (
                    <Reveal>
                      <div className="h-full rounded-3xl border border-white/10 bg-graphite p-8 sm:p-10">
                        <p className="mb-6 text-[9px] uppercase tracking-[0.22em] text-steel">
                          The challenge
                        </p>

                        <p className="text-sm leading-8 text-silver">
                          {activeProject.challenge}
                        </p>
                      </div>
                    </Reveal>
                  )}

                  {activeProject.solution && (
                    <Reveal delay={100}>
                      <div className="h-full rounded-3xl border border-white/10 bg-graphite p-8 sm:p-10">
                        <p className="mb-6 text-[9px] uppercase tracking-[0.22em] text-steel">
                          The solution
                        </p>

                        <p className="text-sm leading-8 text-silver">
                          {activeProject.solution}
                        </p>
                      </div>
                    </Reveal>
                  )}
                </div>
              </section>
            )}

            {/* Role and technologies */}
            {(activeProject.role || activeProject.technologies?.length > 0) && (
              <section className="px-6 py-14 sm:px-10 lg:px-20">
                <div className="mx-auto max-w-7xl">
                  <Reveal>
                    <p className="mb-6 text-[9px] uppercase tracking-[0.24em] text-steel">
                      03 / Behind the build
                    </p>

                    <div className="grid gap-8 lg:grid-cols-2">
                      {activeProject.role && (
                        <div>
                          <h2 className="mb-5 font-display text-3xl text-ivory">
                            My contribution.
                          </h2>

                          <p className="text-sm leading-8 text-silver">
                            {activeProject.role}
                          </p>
                        </div>
                      )}

                      {activeProject.technologies?.length > 0 && (
                        <div>
                          <h2 className="mb-5 font-display text-3xl text-ivory">
                            Technology stack.
                          </h2>

                          <div className="flex flex-wrap gap-2">
                            {activeProject.technologies.map((technology) => (
                              <span
                                key={technology}
                                className="rounded-full border border-white/10 bg-white/[0.025] px-4 py-3 text-xs text-silver"
                              >
                                {technology}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </Reveal>
                </div>
              </section>
            )}

            {/* Gallery */}
            {activeProject.gallery?.length > 0 && (
              <section className="px-5 py-14 sm:px-10 lg:px-20">
                <div className="mx-auto max-w-7xl">
                  <Reveal>
                    <p className="mb-6 text-[9px] uppercase tracking-[0.24em] text-steel">
                      04 / Project gallery
                    </p>

                    <div className="grid gap-5 md:grid-cols-2">
                      {activeProject.gallery.map((item, index) => (
                        <div
                          key={`${item.src}-${index}`}
                          className="overflow-hidden rounded-2xl border border-white/10 bg-graphite"
                        >
                          <img
                            src={item.src}
                            alt={item.alt || activeProject.name}
                            loading="lazy"
                            className="h-full max-h-[600px] w-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  </Reveal>
                </div>
              </section>
            )}

            {/* Project links */}
            <section className="px-6 py-16 sm:px-10 sm:py-20 lg:px-20">
              <div className="mx-auto max-w-7xl">
                <Reveal>
                  <p className="mb-6 text-[9px] uppercase tracking-[0.24em] text-steel">
                    05 / Explore
                  </p>

                  <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
                    <div>
                      <h2 className="font-display text-4xl font-medium tracking-[-0.07em] text-ivory sm:text-6xl">
                        Take a closer
                        <br />
                        <span className="text-white/35">
                          look yourself.
                        </span>
                      </h2>

                      <p className="mt-6 max-w-lg text-sm leading-8 text-silver">
                        Visit the live project or explore its source code.
                      </p>
                    </div>

                    <ProjectLinks project={activeProject} />
                  </div>
                </Reveal>
              </div>
            </section>
          </>
        )}

        {/* Next project */}
        <section className="border-t border-white/10 px-6 py-12 sm:px-10 sm:py-16 lg:px-20">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <p className="mb-8 text-[9px] uppercase tracking-[0.22em] text-white/35">
                Next project
              </p>

              <button
                type="button"
                onClick={() => handleNavigate(nextProject)}
                className="group flex w-full flex-col justify-between gap-8 text-left sm:flex-row sm:items-end"
              >
                <div>
                  <p className="mb-4 text-[10px] uppercase tracking-[0.2em] text-steel">
                    {nextProject.category}
                  </p>

                  <h2 className="font-display text-4xl font-semibold tracking-[-0.07em] text-ivory transition-colors duration-300 group-hover:text-steel sm:text-6xl lg:text-8xl">
                    {nextProject.name}
                    <span className="text-white/30">.</span>
                  </h2>
                </div>

                <span className="flex size-14 shrink-0 items-center justify-center rounded-full border border-white/15 text-ivory transition-all duration-500 group-hover:rotate-[-45deg] group-hover:border-steel group-hover:bg-steel group-hover:text-[#090B0F]">
                  <ArrowUpRight size={22} />
                </span>
              </button>
            </Reveal>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10 px-6 py-8 sm:px-10 lg:px-20">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <span className="text-[9px] uppercase tracking-[0.2em] text-white/30">
              THE DIGITAL SIGNATURE
            </span>

            <button
              type="button"
              onClick={handleClose}
              className="group flex items-center gap-3 text-xs text-silver transition-colors hover:text-ivory"
            >
              <ArrowLeft
                size={15}
                className="transition-transform group-hover:-translate-x-1"
              />

              Return to portfolio
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
}

/* --------------------------------
   Projects section
--------------------------------- */

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const openProject = (project) => {
    setSelectedProject(project);
  };

  const closeProject = useCallback(() => {
    setSelectedProject(null);
  }, []);

  return (
    <>
      <section
        id="projects"
        aria-labelledby="projects-title"
        className="relative px-5 pt-20 pb-20 sm:px-8 sm:pt-24 sm:pb-24 lg:px-12 lg:pt-28 lg:pb-28"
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
              A selection of software projects focused on useful digital
              products and practical solutions.
            </p>
          </div>

          {/* Featured AT-MARKET */}
          {featuredProject && (
            <article className="group relative mb-16 overflow-hidden rounded-[1.75rem] border border-white/10 bg-graphite sm:mb-20">
              <button
                type="button"
                onClick={() => openProject(featuredProject)}
                aria-label="Explore AT-MARKET project"
                className="grid w-full text-left lg:grid-cols-2"
              >
                <span className="relative flex min-h-[300px] flex-col justify-between overflow-hidden border-b border-white/10 p-7 sm:min-h-[390px] sm:p-9 lg:border-b-0 lg:border-r">
                  <span className="absolute -right-20 -top-16 size-80 rounded-full border border-white/[0.06]" />
                  <span className="absolute -right-8 -top-4 size-56 rounded-full border border-white/[0.06]" />
                  <span className="absolute -bottom-24 -left-16 size-72 rounded-full bg-steel/[0.06] blur-3xl" />

                  <span className="relative flex items-center justify-between gap-3">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-silver">
                      Featured project / {featuredProject.number}
                    </span>

                    {featuredProject.status && (
                      <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-1.5 text-[9px] uppercase tracking-[0.15em] text-emerald-300">
                        <span className="size-1.5 rounded-full bg-emerald-400" />
                        {featuredProject.status}
                      </span>
                    )}
                  </span>

                  <span className="relative block py-10 sm:py-12">
                    <span className="mb-3 block text-[10px] uppercase tracking-[0.25em] text-steel">
                      A digital commerce experience
                    </span>

                    <span className="block font-display text-[clamp(3.5rem,8vw,6.5rem)] font-semibold leading-[0.85] tracking-[-0.09em] text-ivory">
                      A&T
                      <br />
                      <span className="text-white/35">MARKET</span>
                      <span className="text-steel">.</span>
                    </span>
                  </span>

                  <span className="relative flex items-center justify-between gap-3 border-t border-white/10 pt-5">
                    <span className="text-[9px] uppercase tracking-[0.18em] text-white/40">
                      E-commerce platform
                    </span>

                    <span className="text-right text-[9px] uppercase tracking-[0.18em] text-white/40">
                      {featuredProject.year}
                    </span>
                  </span>
                </span>

                <span className="flex flex-col justify-center p-7 sm:p-9 lg:p-11">
                  <span className="mb-6 flex items-center gap-5 border-b border-white/10 pb-6">
                    <ProjectLogo project={featuredProject} size="large" />

                    <span className="min-w-0">
                      <span className="mb-2 block text-[9px] uppercase tracking-[0.2em] text-white/35">
                        Official brand identity
                      </span>

                      <span className="block font-display text-2xl font-semibold tracking-[-0.05em] text-ivory transition-colors duration-300 group-hover:text-steel sm:text-3xl">
                        {featuredProject.name}
                      </span>
                    </span>
                  </span>

                  <span className="mb-4 text-[10px] font-medium uppercase tracking-[0.22em] text-steel">
                    {featuredProject.category}
                  </span>

                  <span className="block max-w-lg text-sm leading-8 text-silver">
                    {featuredProject.description}
                  </span>

                  <span className="mt-7 block">
                    <span className="mb-3 block text-[9px] uppercase tracking-[0.2em] text-white/35">
                      Development focus
                    </span>

                    <span className="flex flex-wrap gap-2">
                      {(featuredProject.developmentFocus || []).map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/10 px-3 py-2 text-[10px] text-silver"
                        >
                          {item}
                        </span>
                      ))}
                    </span>
                  </span>

                  <span className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                    <span className="flex items-center gap-3 text-xs text-silver">
                      <span className="size-1.5 rounded-full bg-emerald-400" />
                      Currently in development
                    </span>

                    <span className="flex items-center gap-2 text-xs text-ivory transition-transform duration-300 group-hover:translate-x-1">
                      Explore
                      <ArrowUpRight size={16} strokeWidth={1.5} />
                    </span>
                  </span>
                </span>
              </button>
            </article>
          )}

          {/* Other projects */}
          {otherProjects.length > 0 && (
            <>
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
                  {otherProjects[0].number} —{" "}
                  {otherProjects[otherProjects.length - 1].number}
                </span>
              </div>

              <div className="divide-y divide-white/10 border-y border-white/10">
                {otherProjects.map((project) => (
                  <article key={project.id} className="group">
                    <button
                      type="button"
                      onClick={() => openProject(project)}
                      aria-label={`View ${project.name} project`}
                      className="grid w-full gap-5 py-7 text-left transition-colors duration-300 hover:bg-white/[0.015] sm:grid-cols-[72px_1fr_1.1fr_40px] sm:items-center sm:gap-8 sm:py-8"
                    >
                      <span className="text-xs tabular-nums text-white/30">
                        {project.number}
                      </span>

                      <span className="flex min-w-0 items-center gap-4">
                        <ProjectLogo project={project} size="small" />

                        <span className="block min-w-0">
                          <span className="mb-2 block text-[9px] uppercase tracking-[0.18em] text-steel">
                            {project.category}
                          </span>

                          <span className="block font-display text-xl font-medium tracking-[-0.04em] text-ivory transition-colors group-hover:text-steel sm:text-2xl">
                            {project.name}
                          </span>

                          <span className="mt-2 block text-[10px] text-white/35">
                            {project.year}
                          </span>
                        </span>
                      </span>

                      <span className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_150px] sm:items-center">
                        <span className="block max-w-md text-xs leading-7 text-silver">
                          {project.description}
                        </span>

                        <span className="relative block aspect-[20/11] overflow-hidden rounded-xl border border-white/10 bg-[#0d1015]">
                          {project.image ? (
                            <img
                              src={project.image}
                              alt={project.imageAlt || project.name}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.05]"
                            />
                          ) : (
                            <span className="flex h-full items-center justify-center">
                              <Monitor size={22} className="text-white/20" />
                            </span>
                          )}
                        </span>
                      </span>

                      <span className="hidden justify-self-end text-silver transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 sm:block">
                        <ArrowUpRight size={19} strokeWidth={1.4} />
                      </span>

                      <span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-white/40 sm:hidden">
                        View project
                        <ArrowUpRight size={13} />
                      </span>
                    </button>
                  </article>
                ))}
              </div>
            </>
          )}

          <p className="mt-7 text-[10px] leading-6 text-white/35">
            Select a project to explore its presentation.
          </p>
        </div>
      </section>

      {selectedProject && (
        <ProjectExperience
          key={selectedProject.id}
          project={selectedProject}
          onClose={closeProject}
        />
      )}
    </>
  );
}

export default Projects;
