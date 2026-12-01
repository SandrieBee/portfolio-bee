import { useState } from "react";
import { useForm } from "react-hook-form";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon, SentIcon } from "@hugeicons/core-free-icons";
import Button from "../ui/Button";
import FormField from "../ui/FormField";
import Section from "../ui/Section";
import { SITE } from "../../constants/site";
import { sendContactMessage } from "../../services/contactService";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function ContactLink({ label, value, href, external = false }) {
  const externalProps = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <a
      href={href}
      {...externalProps}
      className="group flex items-start gap-3 border-t border-line py-3.5 transition-colors hover:bg-surface/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:items-center sm:gap-4"
    >
      <span className="w-16 shrink-0 pt-0.5 text-small text-muted sm:w-20 sm:pt-0">
        {label}
      </span>
      <span className="min-w-0 flex-1 text-body text-ink [overflow-wrap:anywhere]">
        {value}
      </span>
      <HugeiconsIcon
        icon={ArrowUpRight01Icon}
        size={18}
        className="mt-1 shrink-0 text-muted transition-colors group-hover:text-accent sm:mt-0"
      />
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | success | error
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { name: "", email: "", subject: "", message: "", website: "" },
  });

  const onSubmit = async (values) => {
    setStatus("idle");

    // Honeypot: real visitors never see or fill this field. Bots often do.
    if (values.website) {
      setStatus("success");
      reset();
      return;
    }

    try {
      await sendContactMessage(values);
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <Section id="contact" title="Contact">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
        <div className="min-w-0">
          <p className="max-w-md font-heading text-title">
            Have a question or an opportunity in mind? Send me a message.
          </p>

          <ul className="mt-8 border-b border-line">
            <li>
              <ContactLink
                label="Email"
                value={SITE.email}
                href={`mailto:${SITE.email}`}
              />
            </li>
            <li>
              <ContactLink
                label="GitHub"
                value={SITE.github.replace("https://", "")}
                href={SITE.github}
                external
              />
            </li>
            <li>
              <ContactLink
                label="LinkedIn"
                value={SITE.linkedin.replace(/^https:\/\/(www\.)?/, "")}
                href={SITE.linkedin}
                external
              />
            </li>
          </ul>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          aria-label="Send a message"
          className="min-w-0 space-y-4"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField
              id="contact-name"
              label="Name"
              autoComplete="name"
              error={errors.name?.message}
              registration={register("name", {
                required: "Please enter your name.",
                minLength: { value: 2, message: "Name is too short." },
                maxLength: { value: 100, message: "Name is too long." },
              })}
            />
            <FormField
              id="contact-email"
              label="Email"
              type="email"
              autoComplete="email"
              error={errors.email?.message}
              registration={register("email", {
                required: "Please enter your email address.",
                pattern: {
                  value: EMAIL_PATTERN,
                  message: "Please enter a valid email address.",
                },
              })}
            />
          </div>
          <FormField
            id="contact-subject"
            label="Subject"
            error={errors.subject?.message}
            registration={register("subject", {
              required: "Please enter a subject.",
              maxLength: { value: 150, message: "Subject is too long." },
            })}
          />
          <FormField
            id="contact-message"
            label="Message"
            multiline
            rows={5}
            error={errors.message?.message}
            registration={register("message", {
              required: "Please enter a message.",
              minLength: {
                value: 10,
                message: "Message should be at least 10 characters.",
              },
              maxLength: {
                value: 2000,
                message: "Message must be 2000 characters or fewer.",
              },
            })}
          />

          <div className="hidden" aria-hidden="true">
            <label htmlFor="contact-website">Leave this field empty</label>
            <input
              id="contact-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              {...register("website")}
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto"
            >
              <HugeiconsIcon icon={SentIcon} size={18} />
              {isSubmitting ? "Sending..." : "Send message"}
            </Button>

            {status === "success" && (
              <p
                role="status"
                className="rounded-ui bg-success-soft px-3 py-2 text-small text-success-ink"
              >
                Thank you. Your message has been sent.
              </p>
            )}
            {status === "error" && (
              <p
                role="alert"
                className="rounded-ui bg-danger-soft px-3 py-2 text-small text-danger-ink"
              >
                Something went wrong. Please try again, or email me directly.
              </p>
            )}
          </div>
        </form>
      </div>
    </Section>
  );
}