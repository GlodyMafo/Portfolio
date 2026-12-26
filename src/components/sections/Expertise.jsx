
import { ArrowUpRight, Code2 } from "lucide-react";
import { FaCss3 } from "react-icons/fa";
import * as SimpleIcons from "react-icons/si";

import skillGroups from "../../data/skills";

const skillIcons = {
  // Frontend
  html5: "SiHtml5",
  css3: "FaCss3",
  javascript: "SiJavascript",
  typescript: "SiTypescript",
  react: "SiReact",
  nextjs: "SiNextdotjs",
  tailwindcss: "SiTailwindcss",
  bootstrap: "SiBootstrap",

  // Backend
  nodejs: "SiNodedotjs",
  expressjs: "SiExpress",
  python: "SiPython",
  csharp: "SiCsharp",

  // Databases
  postgresql: "SiPostgresql",
  mysql: "SiMysql",
  mongodb: "SiMongodb",
  prisma: "SiPrisma",

  // Development tools
  git: "SiGit",
  github: "SiGithub",

  // Project management
  jira: "SiJira",
  trello: "SiTrello",
  notion: "SiNotion",
  microsoftteams: "SiMicrosoftteams",

  // Design and CMS
  figma: "SiFigma",
  wordpress: "SiWordpress",
};

const skillColors = {
  html5: "#E34F26",
  css3: "#1572B6",
  javascript: "#F7DF1E",
  typescript: "#3178C6",
  react: "#61DAFB",
  nextjs: "#FFFFFF",
  tailwindcss: "#06B6D4",
  bootstrap: "#7952B3",

  nodejs: "#5FA04E",
  expressjs: "#FFFFFF",
  python: "#3776AB",
  csharp: "#9B4F96",

  postgresql: "#4169E1",
  mysql: "#4479A1",
  mongodb: "#47A248",
  prisma: "#5A67D8",

  git: "#F05032",
  github: "#FFFFFF",

  jira: "#2684FF",
  trello: "#0052CC",
  notion: "#FFFFFF",
  microsoftteams: "#6264A7",

  figma: "#F24E1E",
  wordpress: "#21759B",
};

function normalizeSkill(skill) {
  return skill
    .toLowerCase()
    .trim()
    .replace(/[.\s#-]/g, "");
}

function SkillIcon({ skill }) {
  const normalizedSkill = normalizeSkill(skill);
  const iconName = skillIcons[normalizedSkill];

  let Icon = Code2;

  if (iconName === "FaCss3") {
    Icon = FaCss3;
  } else if (iconName && SimpleIcons[iconName]) {
    Icon = SimpleIcons[iconName];
  }

  const color = skillColors[normalizedSkill] || "currentColor";

  return (
    <Icon
      size={15}
      aria-hidden="true"
      style={{
        color,
        flexShrink: 0,
      }}
    />
  );
}

function Expertise() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-title"
    className="relative px-5 pt-12 pb-24 sm:px-8 sm:pt-16 sm:pb-28 lg:px-12 lg:pt-0 lg:pb-0"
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
              <span className="text-white/40">
                meaningful work.
              </span>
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
                    className="inline-flex min-h-9 items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-4 py-2 text-[11px] text-silver transition-colors duration-300 hover:border-steel/40 hover:text-ivory"
                  >
                    <SkillIcon skill={skill} />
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
