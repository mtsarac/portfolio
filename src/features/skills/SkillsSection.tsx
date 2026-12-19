import { useI18n } from "../../hooks/useI18n";
import { Section } from "../../components/Section";
import type { SkillCategory } from "../../types";
import {
  SiTypescript,
  SiHtml5,
  SiCss,
  SiDotnet,
  SiReact,
  SiPostgresql,
  SiGit,
  SiDocker,
  SiFlutter,
  SiLinux,
} from "react-icons/si";
import { FaDatabase } from "react-icons/fa6";
import type { IconType } from "react-icons";

const skillData: SkillCategory[] = [
  {
    title: "skills.languages",
    items: ["C#", "TypeScript", "SQL", "HTML", "CSS"],
  },
  {
    title: "skills.backend",
    items: [".NET (ASP.NET Core)", "PostgreSQL", "SQL Server"],
  },
  {
    title: "skills.frontendMobile",
    items: ["React", "React Native", "Flutter"],
  },
  {
    title: "skills.tools",
    items: ["Docker", "Git", "Linux"],
  },
];

const skillIcons: Record<string, IconType> = {
  "C#": SiDotnet,
  TypeScript: SiTypescript,
  SQL: FaDatabase,
  HTML: SiHtml5,
  CSS: SiCss,
  ".NET (ASP.NET Core)": SiDotnet,
  PostgreSQL: SiPostgresql,
  "SQL Server": FaDatabase,
  React: SiReact,
  "React Native": SiReact,
  Flutter: SiFlutter,
  Docker: SiDocker,
  Git: SiGit,
  Linux: SiLinux,
};

const skillColors: Record<string, string> = {
  "C#": "#512BD4",
  TypeScript: "#3178C6",
  SQL: "#003B57",
  HTML: "#E34F26",
  CSS: "#1572B6",
  ".NET (ASP.NET Core)": "#512BD4",
  PostgreSQL: "#4169E1",
  "SQL Server": "#CC2927",
  React: "#61DAFB",
  "React Native": "#61DAFB",
  Flutter: "#02569B",
  Docker: "#2496ED",
  Git: "#F05032",
  Linux: "#898A5C",
};

function SkillBadge({ name }: { name: string }) {
  const Icon = skillIcons[name];
  return (
    <li className="inline-flex items-center gap-2.5 px-5 py-2.5 text-base font-medium rounded-lg bg-neutral-100 text-neutral-800 whitespace-nowrap border border-neutral-200 shadow-sm dark:bg-neutral-800 dark:text-neutral-200 dark:border-neutral-700">
      {Icon && <Icon className="shrink-0" size={20} color={skillColors[name]} aria-hidden="true" />}
      {name}
    </li>
  );
}

function SkillGroup({ items, titleKey }: { items: string[]; titleKey: string }) {
  const { t } = useI18n();

  return (
    <div>
      <h3 className="text-base font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
        {t(titleKey)}
      </h3>
      <ul role="list" className="flex flex-wrap gap-2">
        {items.map((skill) => (
          <SkillBadge key={skill} name={skill} />
        ))}
      </ul>
    </div>
  );
}

export function SkillsSection() {
  const { t } = useI18n();

  return (
    <Section id="skills" title={t("skills.title")} align="left" width="wide">
      <div className="space-y-10">
        {skillData.map((category) => (
          <SkillGroup key={category.title} items={category.items} titleKey={category.title} />
        ))}
      </div>
    </Section>
  );
}
