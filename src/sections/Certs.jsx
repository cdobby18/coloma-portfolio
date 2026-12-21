import { useState } from "react";
import { ArrowUpRight } from "../components/primitives";
import { CERTIFICATIONS } from "../content";
import "../styles/certifications.css";

export function CertificationsSection() {
  const [active, setActive] = useState(0);
  const preview = CERTIFICATIONS[active];

  return (
    <section id="certs" className="chapter">
      <h2>Certifications</h2>
      <div className="credential-index">
        <ul className="credentials">
          {CERTIFICATIONS.map(({ name, issuer, format, image, url, date }, index) => (
            <li key={url}>
              <a className="credential" href={url} target="_blank" rel="noopener noreferrer"
                data-preview={active === index}
                onFocus={() => setActive(index)} onMouseEnter={() => setActive(index)}>
                <span className="credential-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <img className="credential-thumb" data-format={format} src={image} alt="" loading="lazy" />
                <span className="credential-info">
                  <strong>{name}</strong>
                  <span>{issuer}{date && <small> · {date}</small>}</span>
                </span>
                <ArrowUpRight size={16} />
              </a>
            </li>
          ))}
        </ul>
        <figure className="credential-preview" aria-hidden="true">
          <div><img src={preview.image} alt="" loading="lazy" /></div>
          <figcaption>{preview.issuer}</figcaption>
        </figure>
      </div>
    </section>
  );
}
