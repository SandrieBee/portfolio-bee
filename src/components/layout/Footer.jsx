import { SITE } from "../../constants/site";

const linkClass =
  "rounded-ui text-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col gap-3 py-6 text-small sm:flex-row sm:items-center sm:justify-between">
        <p className="text-muted">
          Designed &amp; developed by {SITE.name} &copy; 2026
        </p>
        <ul className="flex gap-5">
          <li>
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              GitHub
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              LinkedIn
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a href={`mailto:${SITE.email}`} className={linkClass}>
              Email
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}