import { useState } from "react";
import FilterPills from "../ui/FilterPills";
import Section from "../ui/Section";
import SectionStatus from "../ui/SectionStatus";
import ProjectRow from "./ProjectRow";
import { PROJECT_FILTERS } from "../../constants/projects";
import { useProjects } from "../../hooks/useProjects";

// Shown first and open on load.
const FEATURED_SLUG = "gifting-co-website";

export default function ProjectGallery() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [openSlug, setOpenSlug] = useState(FEATURED_SLUG);
  const { data: projects, loading, error, retry } = useProjects();

  // Featured project first; the sort is stable, so the rest keep their order.
  const ordered = projects
    ? [...projects].sort(
        (a, b) => (b.slug === FEATURED_SLUG) - (a.slug === FEATURED_SLUG),
      )
    : [];

  const visibleProjects =
    activeFilter === "all"
      ? ordered
      : ordered.filter((project) => project.categories.includes(activeFilter));

  const toggle = (slug) => setOpenSlug((current) => (current === slug ? null : slug));

  return (
    <Section
      id="projects"
      title="Projects"
      description="Personal and academic projects. Select a project to see its details."
    >
      {loading && (
        <SectionStatus status="loading" message="Loading projects..." />
      )}

      {error && (
        <SectionStatus
          status="error"
          message="Projects could not be loaded. Please check your connection and try again."
          onRetry={retry}
        />
      )}

      {projects && projects.length === 0 && (
        <SectionStatus status="empty" message="No projects to show yet." />
      )}

      {projects && projects.length > 0 && (
        <>
          <FilterPills
            label="Filter projects by category"
            filters={PROJECT_FILTERS}
            active={activeFilter}
            onChange={setActiveFilter}
          />

          <p className="sr-only" aria-live="polite">
            Showing {visibleProjects.length} project
            {visibleProjects.length === 1 ? "" : "s"}
          </p>

          {visibleProjects.length > 0 ? (
            <ul className="mt-6 border-b border-line">
              {visibleProjects.map((project) => (
                <ProjectRow
                  key={project.slug}
                  project={project}
                  open={openSlug === project.slug}
                  onToggle={() => toggle(project.slug)}
                />
              ))}
            </ul>
          ) : (
            <div className="mt-6 rounded-ui border border-dashed border-line bg-surface p-8 text-center">
              <p className="font-medium">No projects in this category yet.</p>
              <p className="mt-1 text-small text-muted">
                Try another filter, or check back soon.
              </p>
            </div>
          )}
        </>
      )}
    </Section>
  );
}