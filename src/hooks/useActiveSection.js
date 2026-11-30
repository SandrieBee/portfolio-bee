import { useEffect, useState } from "react";

// Returns the id of the section currently crossing a thin band near the
// middle of the viewport. `ids` must be a stable array (define it outside
// the component).
export function useActiveSection(ids) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          } else if (
            entry.target.id === ids[0] &&
            entry.boundingClientRect.top > 0
          ) {
            // Scrolled back above the first section (the hero).
            setActive((previous) =>
              previous === entry.target.id ? "" : previous,
            );
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}