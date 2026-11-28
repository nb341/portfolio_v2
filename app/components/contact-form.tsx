import { useId } from "react";
import { profile } from "../content";

export function ContactForm({ standalone = false }: { standalone?: boolean }) {
  const id = useId();
  const Heading = standalone ? "h2" : "h3";

  return <form className="contact-form" aria-labelledby={`${id}-title`} aria-describedby={`${id}-status`}>
    <div className="form-heading">
      <Heading id={`${id}-title`}>Contact form</Heading>
      <p id={`${id}-status`}>The form is currently unavailable. You can <a className="case-study-link" href={profile.linkedin}>reach me on LinkedIn</a>.</p>
    </div>
    <div className="form-row">
      <div className="form-field">
        <label htmlFor={`${id}-name`}>Your name</label>
        <input id={`${id}-name`} disabled />
      </div>
      <div className="form-field">
        <label htmlFor={`${id}-email`}>Your email</label>
        <input id={`${id}-email`} type="email" disabled />
      </div>
    </div>
    <div className="form-field">
      <label htmlFor={`${id}-subject`}>Subject</label>
      <input id={`${id}-subject`} disabled />
    </div>
    <div className="form-field">
      <label htmlFor={`${id}-message`}>Message</label>
      <textarea id={`${id}-message`} rows={5} disabled />
    </div>
    <div className="form-submit">
      <button className="button primary" type="button" disabled>Send message</button>
    </div>
  </form>;
}
