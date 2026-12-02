import { GITHUB_URL, LINKEDIN_URL } from '../data/links';
import '../Styles/Footer.css';

// The footer at the bottom of every page
function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__copy">&copy; 2026 Ida-Sofie Karlsson</p>

        <ul className="footer__links">
          <li>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a href="#contact">Email</a>
          </li>
        </ul>

        {/* Jumps back to the very top of the page. The browser treats #top as
            "scroll to the top" even though no element has that id. */}
        <a href="#top" className="footer__top">
          Back to top
        </a>
      </div>
    </footer>
  );
}

export default Footer;
