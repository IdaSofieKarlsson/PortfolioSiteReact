import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { IT_CV_URL } from '../data/links';
import '../Styles/Navbar.css';

// The navigation bar at the top of every page.
// On small screens the menu is hidden behind a "hamburger" button.
function Navbar() {
  // isOpen remembers whether the mobile menu is open (true) or closed (false)
  const [isOpen, setIsOpen] = useState(false);

  // Close the menu, used when the visitor clicks a link
  const closeMenu = () => setIsOpen(false);

  // NavLink gets the extra class "active" automatically for the current page.
  // We use it to underline the current page in the menu.
  const linkClass = 'navbar__link';

  return (
    <header className="navbar">
      <nav className="container navbar__inner" aria-label="Main">
        <Link to="/" className="navbar__brand" onClick={closeMenu}>
          Ida-Sofie Karlsson
        </Link>

        {/* Hamburger button, only visible on small screens */}
        <button
          type="button"
          className="navbar__toggle"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          aria-controls="main-menu"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="navbar__toggle-bar" />
          <span className="navbar__toggle-bar" />
          <span className="navbar__toggle-bar" />
        </button>

        {/* The "is-open" class makes the menu visible on small screens */}
        <ul id="main-menu" className={isOpen ? 'navbar__menu is-open' : 'navbar__menu'}>
          <li>
            {/* "end" means: only mark Home as active on exactly "/" */}
            <NavLink to="/" end className={linkClass} onClick={closeMenu}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={linkClass} onClick={closeMenu}>
              About me
            </NavLink>
          </li>
          <li>
            <NavLink to="/portfolio" className={linkClass} onClick={closeMenu}>
              Portfolio
            </NavLink>
          </li>
          <li>
            <NavLink to="/skills-education" className={linkClass} onClick={closeMenu}>
              Skills and education
            </NavLink>
          </li>
          <li>
            <NavLink to="/work-experience" className={linkClass} onClick={closeMenu}>
              Work experience
            </NavLink>
          </li>
          <li>
            {/* The Contact section sits at the bottom of every page, so a plain
                anchor link (#contact) scrolls down to it on whatever page you are on */}
            <a href="#contact" className={linkClass} onClick={closeMenu}>
              Contact
            </a>
          </li>
          <li>
            {/* Link to the separate IT CV page. It opens in a new tab. */}
            <a
              href={IT_CV_URL}
              className="button button--outline navbar__cv"
              target="_blank"
              rel="noopener noreferrer"
            >
              IT CV
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
