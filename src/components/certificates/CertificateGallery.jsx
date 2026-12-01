import { useState } from "react";
import FilterPills from "../ui/FilterPills";
import Section from "../ui/Section";
import SectionStatus from "../ui/SectionStatus";
import CertificateRow from "./CertificateRow";
import CertificateModal from "./CertificateModal";
import { CERTIFICATE_FILTERS } from "../../constants/certificates";
import { useCertificates } from "../../hooks/useCertificates";

export default function CertificateGallery() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const { data: certificates, loading, error, retry } = useCertificates();

  const visible = !certificates
    ? []
    : activeFilter === "all"
      ? certificates
      : certificates.filter((cert) => cert.category === activeFilter);

  return (
    <Section
      id="certificates"
      title="Certificates"
      description="Courses, simulations, and training I have completed."
    >
      {loading && (
        <SectionStatus status="loading" message="Loading certificates..." />
      )}

      {error && (
        <SectionStatus
          status="error"
          message="Certificates could not be loaded. Please check your connection and try again."
          onRetry={retry}
        />
      )}

      {certificates && certificates.length === 0 && (
        <SectionStatus status="empty" message="No certificates to show yet." />
      )}

      {certificates && certificates.length > 0 && (
        <>
          <FilterPills
            label="Filter certificates by category"
            filters={CERTIFICATE_FILTERS}
            active={activeFilter}
            onChange={setActiveFilter}
          />

          <p className="sr-only" aria-live="polite">
            Showing {visible.length} certificate{visible.length === 1 ? "" : "s"}
          </p>

          {visible.length > 0 ? (
            <ul className="mt-6 border-b border-line">
              {visible.map((certificate) => (
                <CertificateRow
                  key={certificate.id}
                  certificate={certificate}
                  onOpen={setSelected}
                />
              ))}
            </ul>
          ) : (
            <div className="mt-6 rounded-ui border border-dashed border-line bg-surface p-8 text-center">
              <p className="font-medium">No certificates in this category yet.</p>
              <p className="mt-1 text-small text-muted">
                Try another filter, or check back soon.
              </p>
            </div>
          )}
        </>
      )}

      <CertificateModal
        certificate={selected}
        onClose={() => setSelected(null)}
      />
    </Section>
  );
}