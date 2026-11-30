import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { certificateDate } from "../../utils/formatDate";
import { CERTIFICATE_CATEGORY_LABELS } from "../../constants/certificates";

export default function CertificateRow({ certificate, onOpen }) {
  const { title, issuer, hours, category, imageUrl } = certificate;

  return (
    <li className="border-t border-line">
      <button
        type="button"
        onClick={() => onOpen(certificate)}
        aria-label={`View certificate: ${title}`}
        className="group grid w-full items-center gap-x-4 gap-y-1 py-3.5 text-left transition-colors hover:bg-surface/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:grid-cols-[3rem_minmax(0,1fr)_11rem_8rem_5rem_1.25rem]"
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt=""
            loading="lazy"
            className="hidden h-9 w-12 rounded-ui border border-line bg-surface object-contain md:block"
          />
        ) : (
          <span
            aria-hidden="true"
            className="hidden h-9 w-12 rounded-ui border border-line bg-surface md:block"
          />
        )}

        <span className="min-w-0">
          <span className="block text-body font-medium text-ink">{title}</span>
          <span className="block text-small text-muted">{issuer}</span>
        </span>

        <span className="text-small text-muted">
          {CERTIFICATE_CATEGORY_LABELS[category]}
        </span>
        <span className="text-small text-muted">
          {certificateDate(certificate)}
        </span>
        <span className="text-small text-muted">
          {hours ? `${hours} hours` : ""}
        </span>

        <HugeiconsIcon
          icon={ArrowUpRight01Icon}
          size={18}
          aria-hidden="true"
          className="hidden text-muted transition-colors group-hover:text-accent md:block"
        />
      </button>
    </li>
  );
}