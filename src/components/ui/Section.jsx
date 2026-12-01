import { cn } from "../../utils/cn";

// Shared layout for every page section: title on the left, content on the right.
export default function Section({
  id,
  title,
  description,
  tinted = false,
  className,
  children,
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn(
        "scroll-mt-16 border-t border-line",
        tinted && "bg-surface",
        className,
      )}
    >
      <div className="container-page grid grid-cols-1 gap-6 py-10 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-12 lg:py-12">
        <header className="min-w-0 lg:sticky lg:top-24 lg:self-start">
          <h2 id={`${id}-title`} className="text-title">
            {title}
          </h2>
          {description && (
            <p className="mt-2 max-w-xs text-small text-muted">{description}</p>
          )}
        </header>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}