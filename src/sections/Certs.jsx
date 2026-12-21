import { siAnthropic, siUdemy } from "simple-icons";
import { ArrowUpRight } from "../components/primitives";
import { CERTIFICATIONS } from "../content";
import "../styles/certifications.css";

const issuerMarks = {
  "Anthropic Education": siAnthropic,
  Udemy: siUdemy,
};

function CredentialMark({ issuer, image }) {
  const mark = issuerMarks[issuer];
  return (
    <span className="credential-mark" aria-hidden="true">
      {mark ? (
        <svg viewBox="0 0 24 24" fill={`#${mark.hex}`}>
          <path d={mark.path} />
        </svg>
      ) : (
        <img src={image} alt="" loading="lazy" />
      )}
    </span>
  );
}

export function CertificationsSection() {
  return (
    <section id="certs" className="chapter">
      <h2>Certifications</h2>
      <ul className="credentials">
        {CERTIFICATIONS.map(({ name, issuer, image, url, date }) => (
          <li key={url}>
            <a className="credential" href={url} target="_blank" rel="noopener noreferrer">
              <CredentialMark issuer={issuer} image={image} />
              <span className="credential-info">
                <strong>{name}</strong>
                <span>{issuer}{date && <small> · {date}</small>}</span>
              </span>
              <ArrowUpRight size={16} />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
