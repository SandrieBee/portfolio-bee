import Button from "../ui/Button";
import Section from "../ui/Section";
import SectionStatus from "../ui/SectionStatus";
import { useThesis } from "../../hooks/useThesis";

const BLOCKS = [
  { key: "objectives", title: "Research objectives", type: "list" },
  { key: "methodology", title: "Methodology", type: "text" },
  { key: "dataset", title: "Dataset and experimental setup", type: "text" },
  {
    key: "stressors",
    title: "Robustness conditions and stressors",
    type: "list",
  },
  { key: "metrics", title: "Evaluation metrics", type: "list" },
  { key: "findings", title: "Key findings", type: "list" },
  { key: "contributions", title: "Research contributions", type: "list" },
];

function hasContent(value) {
  return Array.isArray(value) ? value.length > 0 : Boolean(value);
}

function Row({ label, children }) {
  return (
    <div className="grid gap-2 border-t border-line py-4 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-6">
      <h3 className="font-sans text-body font-medium text-ink">{label}</h3>
      <div className="min-w-0 text-body text-muted">{children}</div>
    </div>
  );
}

export default function Thesis() {
  const { data: thesis, loading, error, retry } = useThesis();

  const blocks = thesis
    ? BLOCKS.filter((block) => hasContent(thesis[block.key]))
    : [];

  return (
    <Section
      id="thesis"
      title="Thesis"
      description="Featured undergraduate thesis."
      tinted
    >
      {loading && <SectionStatus status="loading" message="Loading thesis..." />}

      {error && (
        <SectionStatus
          status="error"
          message="The thesis could not be loaded. Please check your connection and try again."
          onRetry={retry}
        />
      )}

      {!loading && !error && !thesis && (
        <SectionStatus
          status="empty"
          message="Thesis details are not available yet."
        />
      )}

      {thesis && (
        <>
          <h3 className="max-w-3xl font-heading text-title text-ink">
            {thesis.title}
          </h3>

          {thesis.overview && (
            <p className="mt-4 max-w-prose text-body text-muted">
              {thesis.overview}
            </p>
          )}

          {thesis.links.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-3">
              {thesis.links.map((link) => (
                <Button
                  key={link.href}
                  as="a"
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                >
                  {link.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </Button>
              ))}
            </div>
          )}

          {(thesis.models.length > 0 || blocks.length > 0) && (
            <div className="mt-8 border-b border-line">
              {thesis.models.length > 0 && (
                <Row label="Models evaluated">
                  <ul className="flex flex-wrap gap-x-2 gap-y-1 text-ink">
                    {thesis.models.map((model) => (
                      <li
                        key={model}
                        className="after:ml-2 after:text-muted [&:not(:last-child)]:after:content-['/']"
                      >
                        {model}
                      </li>
                    ))}
                  </ul>
                </Row>
              )}

              {blocks.map((block) => (
                <Row key={block.key} label={block.title}>
                  {block.type === "text" ? (
                    <p>{thesis[block.key]}</p>
                  ) : (
                    <ul className="list-disc space-y-1.5 pl-5">
                      {thesis[block.key].map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </Row>
              ))}
            </div>
          )}
        </>
      )}
    </Section>
  );
}