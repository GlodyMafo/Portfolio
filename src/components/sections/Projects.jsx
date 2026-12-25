
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Github,
  X,
} from "lucide-react";

import projects from "../../data/projects";

const AT_MARKET_LOGO =
  "/images/projects/at-market/at-market-logo-transparent.png";

const featuredProject = {
  id: "at-market",
  number: "01",
  name: "AT-MARKET",
  category: "Marketplace · Full-stack development",
  year: "Ongoing",
  description:
    "An ongoing e-commerce marketplace project focused on connecting customers with products from local and international sources through a unified shopping experience.",
  status: "In progress",
  featured: true,
  demoUrl: "",
  githubUrl: "",
};

const allProjects = [featuredProject, ...projects];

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
      className={`transition-all duration-700 ease-out ${visible
        ? "translate-y-0 opacity-100"
        : "translate-y-10 opacity-0"
        } ${className}`}
    >
      {children}
    </div>
  );
}

/* --------------------------------
   Project links
--------------------------------- */

function ProjectLinks({ project }) {
  if (!project.demoUrl && !project.githubUrl) {
    return (
      <p className="text-xs leading-7 text-white/35">
        Project links will be available soon.
      </p>
    );
  }

  return (
    <div className="flex flex-wrap gap-3">
      {project.demoUrl && (
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 rounded-full bg-ivory px-6 py-4 text-xs font-medium text-[#101318] transition-all duration-300 hover:-translate-y-1 hover:bg-steel"
        >
          Explore live project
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
    </div>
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

    const percentage =
      maxScroll > 0
        ? (element.scrollTop / maxScroll) * 100
        : 0;

    setProgress(percentage);
  };

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#090B0F] transition-opacity duration-500 ${visible ? "opacity-100" : "opacity-0"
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

          <span className="hidden sm:inline">
            Back to portfolio
          </span>

          <span className="sm:hidden">Close</span>
        </button>

        <div className="hidden items-center gap-3 sm:flex">
          <span className="text-[9px] uppercase tracking-[0.18em] text-white/30">
            Selected work
          </span>

          <span className="h-px w-8 bg-white/20" />

          <span className="text-[10px] tabular-nums text-silver">
            {String(currentIndex + 1).padStart(2, "0")} / 05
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

      {/* Scrollable experience */}
      <main
        ref={scrollRef}
        onScroll={handleScroll}
        className="h-full overflow-y-auto overscroll-contain"
      >
        {/* HERO */}
        <section className="relative flex min-h-screen flex-col justify-end overflow-hidden px-6 pb-16 pt-32 sm:px-10 sm:pb-20 lg:px-20">
          {activeProject.featured ? (
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -right-40 top-20 size-[600px] rounded-full border border-white/[0.05]" />

              <div className="absolute -right-20 top-40 size-[420px] rounded-full border border-white/[0.05]" />

              <div className="absolute -bottom-40 -left-20 size-[600px] rounded-full bg-steel/[0.10] blur-[120px]" />

              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#090B0F]/20 to-[#090B0F]" />
            </div>
          ) : (
            <div className="absolute inset-0">
              <img
                key={activeProject.image}
                src={activeProject.image}
                alt={activeProject.imageAlt}
                className="h-full w-full scale-105 object-cover object-center opacity-35 transition-transform duration-[1800ms] ease-out"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#090B0F] via-[#090B0F]/65 to-[#090B0F]/35" />
            </div>
          )}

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

            {activeProject.featured ? (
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
                      src={AT_MARKET_LOGO}
                      alt="Logo officiel A&T Market"
                      className="block h-auto w-24 object-contain sm:w-32 lg:w-40"
                    />

                    <span className="hidden max-w-28 text-[9px] uppercase leading-5 tracking-[0.18em] text-white/35 sm:block">
                      Official brand identity
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <h1 className="max-w-5xl font-display text-[clamp(3.5rem,10vw,9rem)] font-semibold leading-[0.88] tracking-[-0.09em] text-ivory">
                {activeProject.name}
                <span className="text-steel">.</span>
              </h1>
            )}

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

        {/* PROJECT OVERVIEW */}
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

        {/* PROJECT IMAGE */}
        {!activeProject.featured && (
          <section className="px-4 sm:px-8 lg:px-12">
            <Reveal>
              <div className="relative mx-auto max-w-[1500px] overflow-hidden rounded-2xl border border-white/10 bg-[#11151B] sm:rounded-3xl">
                <div className="absolute left-5 top-5 z-10 flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 py-2 backdrop-blur-md">
                  <span className="size-1.5 rounded-full bg-steel" />

                  <span className="text-[9px] uppercase tracking-[0.18em] text-white/70">
                    Project preview
                  </span>
                </div>

                <img
                  src={activeProject.image}
                  alt={activeProject.imageAlt}
                  className="block h-auto max-h-[850px] min-h-[260px] w-full object-contain object-center"
                />
              </div>
            </Reveal>
          </section>
        )}

        {/* AT-MARKET DEVELOPMENT FOCUS */}
        {activeProject.featured && (
          <section className="px-6 py-20 sm:px-10 lg:px-20">
            <Reveal>
              <div className="mx-auto max-w-7xl rounded-3xl border border-white/10 bg-graphite p-8 sm:p-12 lg:p-16">
                <p className="mb-6 text-[9px] uppercase tracking-[0.22em] text-steel">
                  Development focus
                </p>

                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    "Frontend",
                    "Backend",
                    "Database",
                    "Integrations",
                  ].map((item, index) => (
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
                  ))}
                </div>
              </div>
            </Reveal>
          </section>
        )}

        {/* EXPLORE PROJECT */}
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
                    Explore the project directly or take a closer look at its
                    source code.
                  </p>
                </div>

                <ProjectLinks project={activeProject} />
              </div>
            </Reveal>
          </div>
        </section>

        {/* NEXT PROJECT */}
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

        {/* FOOTER */}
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
        className="relative px-5 pt-20 pb-20 sm:px-8 sm:pt-24 sm:pb-24 lg:px-12 lg:pt-28 lg:pb-28"      >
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

          {/* FEATURED AT-MARKET */}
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
                    Featured project / 01
                  </span>

                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-1.5 text-[9px] uppercase tracking-[0.15em] text-emerald-300">
                    <span className="size-1.5 rounded-full bg-emerald-400" />
                    In progress
                  </span>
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
                    Ongoing development
                  </span>
                </span>
              </span>

              <span className="flex flex-col justify-center p-7 sm:p-9 lg:p-11">
                <span className="mb-6 flex items-center gap-5 border-b border-white/10 pb-6">
                  <span className="flex size-16 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.025] p-2 sm:size-20">
                    <img
                      src={AT_MARKET_LOGO}
                      alt="Logo officiel A&T Market"
                      className="block h-full w-full object-contain"
                      loading="lazy"
                      decoding="async"
                    />
                  </span>

                  <span className="min-w-0">
                    <span className="mb-2 block text-[9px] uppercase tracking-[0.2em] text-white/35">
                      Official brand identity
                    </span>

                    <span className="block font-display text-2xl font-semibold tracking-[-0.05em] text-ivory transition-colors duration-300 group-hover:text-steel sm:text-3xl">
                      AT-MARKET
                    </span>
                  </span>
                </span>

                <span className="mb-4 text-[10px] font-medium uppercase tracking-[0.22em] text-steel">
                  Marketplace · Full-stack development
                </span>

                <span className="block max-w-lg text-sm leading-8 text-silver">
                  An ongoing e-commerce marketplace project focused on
                  connecting customers with products from local and
                  international sources through a unified shopping experience.
                </span>

                <span className="mt-7 block">
                  <span className="mb-3 block text-[9px] uppercase tracking-[0.2em] text-white/35">
                    Development focus
                  </span>

                  <span className="flex flex-wrap gap-2">
                    {[
                      "Frontend",
                      "Backend",
                      "Database",
                      "Integrations",
                    ].map((item) => (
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

          {/* OTHER PROJECTS */}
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

                  <span className="block">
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

                  <span className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_150px] sm:items-center">
                    <span className="block max-w-md text-xs leading-7 text-silver">
                      {project.description}
                    </span>

                    <span className="relative block aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-[#0d1015]">
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.05]"
                      />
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

          <p className="mt-7 text-[10px] leading-6 text-white/35">
            Select a project to explore its presentation.
          </p>
        </div>
      </section>

      {selectedProject && (
        <ProjectExperience
          project={selectedProject}
          onClose={closeProject}
        />
      )}
    </>
  );
}

export default Projects;
