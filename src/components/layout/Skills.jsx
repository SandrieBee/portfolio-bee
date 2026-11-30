import { HugeiconsIcon } from "@hugeicons/react";
import {
  SourceCodeIcon,
  BrowserIcon,
  DatabaseIcon,
  AiBrain01Icon,
  PencilRulerIcon,
  Settings02Icon,
} from "@hugeicons/core-free-icons";
import Section from "../ui/Section";
import SectionStatus from "../ui/SectionStatus";
import { useSkillGroups } from "../../hooks/useSkillGroups";

// Matched by the group title, so the icon follows the category name.
const GROUP_ICONS = {
  "Programming Languages": SourceCodeIcon,
  "Web Development": BrowserIcon,
  Database: DatabaseIcon,
  "Data Science and Artificial Intelligence": AiBrain01Icon,
  "Tools and Design": PencilRulerIcon,
};

export default function Skills() {
  const { data: groups, loading, error, retry } = useSkillGroups();

  return (
    <Section
      id="skills"
      title="Skills"
      description="Languages, frameworks, and tools grouped by area."
    >
      {loading && <SectionStatus status="loading" message="Loading skills..." />}

      {error && (
        <SectionStatus
          status="error"
          message="Skills could not be loaded. Please check your connection and try again."
          onRetry={retry}
        />
      )}

      {groups && groups.length === 0 && (
        <SectionStatus status="empty" message="No skills to show yet." />
      )}

      {groups && groups.length > 0 && (
        <ul className="border-b border-line">
          {groups.map((group) => (
            <li
              key={group.id}
              className="grid gap-2 border-t border-line py-4 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-6"
            >
              <h3 className="flex items-center gap-2.5 font-sans text-body font-medium">
                <HugeiconsIcon
                  icon={GROUP_ICONS[group.title] ?? Settings02Icon}
                  size={18}
                  aria-hidden="true"
                  className="shrink-0 text-muted"
                />
                {group.title}
              </h3>
              <ul className="flex flex-wrap gap-x-2 gap-y-1 text-body text-muted">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="after:ml-2 after:text-line [&:not(:last-child)]:after:content-['/']"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}