import Button from "../ui/Button";
import Section from "../ui/Section";
import { ABOUT } from "../../constants/about";
import { SITE } from "../../constants/site";

function Group({ label, children }) {
  return (
    <div className="border-t border-line pt-4 first:border-t-0 first:pt-0">
      <h3 className="font-sans text-label font-medium uppercase tracking-wider text-muted">
        {label}
      </h3>
      <div className="mt-3 space-y-4">{children}</div>
    </div>
  );
}

export default function About() {
  const { paragraphs, education, internships, focusAreas } = ABOUT;

  return (
    <Section id="about" title="About">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-12">
        <div className="space-y-4">
          {paragraphs.map((text) => (
            <p key={text} className="max-w-prose text-body text-muted">
              {text}
            </p>
          ))}
          <div className="pt-2">
            <Button as="a" href={SITE.resumeUrl} download variant="secondary">
              Download resume
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          {education.length > 0 && (
            <Group label="Education">
              {education.map((item) => (
                <div key={item.school}>
                  <p className="font-medium text-ink">{item.school}</p>
                  <p className="text-small text-muted">{item.detail}</p>
                  <p className="text-small text-muted">{item.period}</p>
                </div>
              ))}
            </Group>
          )}

          {internships.length > 0 && (
            <Group label="Internship">
              {internships.map((item) => (
                <div key={`${item.organization}-${item.role}`}>
                  <p className="font-medium text-ink">{item.role}</p>
                  <p className="text-small text-muted">
                    {item.organization} | {item.period}
                  </p>
                  {item.description && (
                    <p className="mt-1 text-small text-muted">
                      {item.description}
                    </p>
                  )}
                </div>
              ))}
            </Group>
          )}

          {focusAreas.length > 0 && (
            <Group label="Areas of focus">
              <ul className="space-y-1 text-body text-ink">
                {focusAreas.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
            </Group>
          )}
        </div>
      </div>
    </Section>
  );
}