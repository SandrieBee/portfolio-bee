import { useEffect, useState } from "react";
import { Link } from "react-router";
import { HugeiconsIcon } from "@hugeicons/react";
import { MenuIcon, CancelIcon } from "@hugeicons/core-free-icons";
import { NAV_LINKS, SITE } from "../../constants/site";
import { useActiveSection } from "../../hooks/useActiveSection";
import { cn } from "../../utils/cn";
import ThemeSwitcher from "./ThemeSwitcher";

// "/#projects" -> "projects" (the id of the section on the page)
const ITEMS = NAV_LINKS.map((link) => ({
  ...link,
  id: link.href.replace(/^\/?#/, ""),
}));
const SECTION_IDS = ITEMS.map((item) => item.id);

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/95">
      <nav
        aria-label="Main"
        className="container-page flex items-center justify-between gap-4 py-3"
      >
        <Link
          to="/"
          onClick={() => {
            close();
            window.scrollTo({ top: 0 });
          }}
          className={cn(
            "min-w-0 truncate rounded-ui font-heading text-base font-medium text-ink sm:text-lg",
            focusRing,
          )}
        >
          {SITE.name}
        </Link>

        <div className="flex items-center gap-1">
          <ul className="mr-3 hidden items-center gap-6 lg:flex">
            {ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "inline-block rounded-ui border-b py-1 text-small transition-colors",
                      focusRing,
                      isActive
                        ? "border-accent text-ink"
                        : "border-transparent text-muted hover:text-ink",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <ThemeSwitcher />

          <button
            type="button"
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-ui text-ink transition-colors hover:bg-surface lg:hidden",
              focusRing,
            )}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            <HugeiconsIcon icon={open ? CancelIcon : MenuIcon} size={22} />
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-line bg-canvas lg:hidden">
          <ul className="container-page divide-y divide-line">
            {ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    onClick={close}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "flex items-center justify-between py-3 text-body transition-colors",
                      focusRing,
                      isActive ? "text-ink" : "text-muted hover:text-ink",
                    )}
                  >
                    {item.label}
                    {isActive && (
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}