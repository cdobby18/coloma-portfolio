import { ArrowUpRight, Reveal, Section, SectionHead } from "../components/primitives";
import { CERTIFICATIONS } from "../content";

export function CertificationsSection() {
  return (
    <Section id="certs">
      <Reveal>
        <SectionHead
          num="04"
          label="Certifications"
          title="Verified credentials"
          lede="Completed and verifiable certificates from Anthropic, Cisco, IBM, Certiport, and Udemy."
        />
        <div className="cert-grid">
          {CERTIFICATIONS.map((cert, index) => (
            <a
              className="cert-card"
              key={cert.name}
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Verify ${cert.name} — issued by ${cert.issuer} (opens in a new tab)`}
            >
              <div className="cert-media">
                <img
                  src={cert.image}
                  alt=""
                  loading="lazy"
                  draggable={false}
                  onError={(e) => { e.currentTarget.style.display = "none"; }}
                />
              </div>
              <div className="cert-body">
                <span className="cert-kicker">
                  <span className="cert-index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="cert-issuer">{cert.issuer}</span>
                </span>
                <span className="cert-name">{cert.name}</span>
                <span className="cert-foot">
                  <span className="cert-date">{cert.date}</span>
                  <span className="cert-verify">Verify <ArrowUpRight size={13} /></span>
                </span>
              </div>
            </a>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
