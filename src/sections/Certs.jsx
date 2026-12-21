import { ArrowUpRight } from "../components/primitives";
import { CERTIFICATIONS } from "../content";

export function CertificationsSection() {
  return (
    <section id="certs" className="chapter">
      <h2>Certifications</h2>
      {CERTIFICATIONS.map(cert => (
        <a className="entry" key={cert.name} href={cert.url} target="_blank" rel="noopener noreferrer">
          <span>{cert.name}<span className="description">{cert.issuer}</span></span>
          <small>{cert.date}</small>
          <ArrowUpRight size={17} />
        </a>
      ))}
    </section>
  );
}
