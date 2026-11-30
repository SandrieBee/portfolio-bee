import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowDown01Icon } from "@hugeicons/core-free-icons";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import ImageSlideshow from "../ui/ImageSlideshow";
import { CATEGORY_LABELS } from "../../constants/projects";
import { cn } from "../../utils/cn";

export default function ProjectRow({ project, open, onToggle }) {
  const {
    slug,
    title,
    role,
    description,
    technologies,
    categories,
    year,
    githubUrl,
    liveUrl,
    images,
  } = project;

  const panelId = `project-panel-${slug}`;
  const meta = [role, year].filter(Boolean).join(" | ");
  const categoryText = categories.map((id) => CATEGORY_LABELS[id]).join(", ");

  const links = [
    githubUrl && { href: githubUrl, label: "View GitHub" },
    liveUrl && { href: liveUrl, label: "Live demo" },
  ].filter(Boolean);

  return (
    <li className="border-t border-line">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="group flex w-full items-start gap-4 py-4 text-left transition-colors hover:bg-surface/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:items-center"
        >
          <span className="grid min-w-0 flex-1 gap-1 md:grid-cols-[minmax(0,1fr)_14rem] md:items-center md:gap-6">
            <span className="min-w-0">
              <span className="block font-heading text-title text-ink">
                {title}
              </span>
              {categoryText && (
                <span className="mt-0.5 block text-small text-muted">
                  {categoryText}
                </span>
              )}
            </span>
            {meta && (
              <span className="text-small text-muted md:text-right">{meta}</span>
            )}
          </span>
          <HugeiconsIcon
            icon={ArrowDown01Icon}
            size={20}
            aria-hidden="true"
            className={cn(
              "mt-1 shrink-0 text-muted transition-transform group-hover:text-accent md:mt-0",
              open && "rotate-180",
            )}
          />
        </button>
      </h3>

      {open && (
        <div
          id={panelId}
          role="region"
          aria-label={`${title} details`}
          className="grid gap-6 pb-8 pt-2 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-10"
        >
          <div className="min-w-0 overflow-hidden rounded-ui border border-line">
            <ImageSlideshow images={images} title={title} />
          </div>

          <div className="min-w-0 space-y-5">
            {description && (
              <p className="text-body text-muted">{description}</p>
            )}

            {technologies.length > 0 && (
              <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                {technologies.map((tech) => (
                  <li key={tech}>
                    <Badge>{tech}</Badge>
                  </li>
                ))}
              </ul>
            )}

            {links.length > 0 && (
              <div className="flex flex-wrap gap-3">
                {links.map((link, index) => (
                  <Button
                    key={link.label}
                    as="a"
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant={index === 0 ? "primary" : "secondary"}
                  >
                    {link.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </Button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </li>
  );
}