import { MiniWorkshop } from "../components/MiniWorkshop";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight, CheckIcon, ClockIcon, CopyIcon, FileDown,
  GitHubIcon, LinkedInIcon, useManilaTime,
} from "../components/primitives";
import { EMAIL, EMAIL_RE } from "../content";
import "../styles/contact.css";

function ContactDetails() {
  const [copyStatus, setCopyStatus] = useState("");
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopyStatus(""), 3000);
  };

  return (
    <div className="contact-details">
      <p className="contact-availability">Open to AI engineering roles</p>
      <p>Hiring or curious about one of my projects? I’d love to hear from you.</p>
      <div className="contact-address">
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <button type="button" onClick={copyEmail} aria-label="Copy email address">
          {copyStatus === "copied" ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
        </button>
      </div>
      <p className="copy-result" role="status">
        {copyStatus === "copied" && "Email address copied."}
        {copyStatus === "failed" && "Select the email address above to copy it manually."}
      </p>
      <div className="connections">
        <a href="https://linkedin.com/in/carl-joshua-coloma"><LinkedInIcon />LinkedIn</a>
        <a href="https://github.com/cdobby18"><GitHubIcon />GitHub</a>
        <a href="/cv-coloma.pdf" download="Carl-Coloma-Resume.pdf"><FileDown />Résumé</a>
      </div>
      <MiniWorkshop />
    </div>
  );
}

function ContactForm() {
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");
  const sending = status === "sending";

  function edit(event) {
    const field = event.target.name;
    if (errors[field]) setErrors(current => ({ ...current, [field]: "" }));
    if (!sending) setStatus("");
  }

  async function submit(event) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const invalid = {};
    if (!data.name.trim()) invalid.name = "Enter your name.";
    if (!EMAIL_RE.test(data.email.trim())) invalid.email = "Enter a valid email address.";
    if (!data.message.trim()) invalid.message = "Write a message before sending.";
    setErrors(invalid);
    const first = Object.keys(invalid)[0];
    if (first) {
      form.elements.namedItem(first).focus();
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (response.ok && (await response.json()).ok) {
        form.reset();
        setStatus("sent");
        return;
      }
      if (response.status >= 400 && response.status < 500 && response.status !== 404) {
        setStatus("failed");
        return;
      }
    } catch {
      // Keep the draft and offer it to the visitor's email app.
    }

    const subject = data.subject.trim() || `Portfolio enquiry from ${data.name.trim()}`;
    const body = `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`;
    setStatus("fallback");
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="contact-form" aria-label="Send a message" onSubmit={submit} onInput={edit} noValidate>
      <fieldset disabled={sending}>
        <div className="contact-pair">
          <div>
            <label htmlFor="name">Your name</label>
            <input id="name" name="name" autoComplete="name" required maxLength={80}
              aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} />
            {errors.name && <p id="name-error">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="email">Your email</label>
            <input id="email" name="email" type="email" autoComplete="email" required maxLength={80}
              aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
            {errors.email && <p id="email-error">{errors.email}</p>}
          </div>
        </div>
        <div>
          <label htmlFor="subject">Subject <span>(optional)</span></label>
          <input id="subject" name="subject" maxLength={140} />
        </div>
        <div>
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows={5} required maxLength={5000}
            placeholder="Tell me about the role, project, or question…"
            aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} />
          {errors.message && <p id="message-error">{errors.message}</p>}
        </div>
        <input name="company" className="hp-field" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <button type="submit">{sending ? "Sending…" : "Send message"} <ArrowUpRight size={18} /></button>
      </fieldset>
      <div className="send-result" role="status">
        {status === "sent" && <p>Thanks for reaching out. Your message was sent.</p>}
        {status === "failed" && <p>Message couldn’t be sent. Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> directly.</p>}
        {status === "fallback" && <p>The form couldn’t send your message. Finish sending it in your email app, or copy your draft and email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>}
      </div>
    </form>
  );
}

export function ContactSection() {
  const time = useManilaTime();
  return (
    <section className="chapter" id="contact">
      <div className="chapter-heading">
        <h2>Get in touch</h2>
        <div className="location"><ClockIcon /> Manila, PH <span>{time}</span></div>
      </div>
      <div className="contact-layout">
        <ContactDetails />
        <ContactForm />
      </div>
    </section>
  );
}
