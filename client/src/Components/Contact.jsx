import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '../data/links';
import '../Styles/Contact.css';

// The contact section. It is shown once, at the bottom of every page
// (see App.jsx). The id="contact" is what the "Get in touch" links point to:
// <a href="#contact"> scrolls to this section.
function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container contact__inner">
        <div className="contact__text">
          <h2>Let&apos;s talk</h2>
          <div className="accent-line" />
          <p>
            Interested in working together, or curious about one of my projects? Send me a
            message and I will get back to you.
          </p>
          {/* mailto: opens the visitor's email program */}
          <a href={`mailto:${EMAIL}`} className="button button--primary">
            Send me an email
          </a>
        </div>

        <ul className="contact__list">
          <li>
            <span className="contact__label">Email</span>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </li>
          <li>
            <span className="contact__label">LinkedIn</span>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
              linkedin.com/in/idasofiekarlsson
            </a>
          </li>
          <li>
            <span className="contact__label">GitHub</span>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              github.com/IdaSofieKarlsson
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

export default Contact;
