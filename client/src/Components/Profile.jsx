import { Link } from 'react-router-dom';
import profileImg from '../assets/Bild2.png';
import '../Styles/Profile.css';

// The "hero" at the top of the Home page: name, title, short intro and photo.
// The texts are sent in from Home.jsx as props, so they can be changed there.
function Profile({ catchphrase, title, description }) {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__text">
          <span className="hero__catchphrase">{catchphrase}</span>
          <h1 className="hero__title">{title}</h1>
          <p className="hero__description">{description}</p>

          <div className="hero__actions">
            {/* Link is React Router's version of <a>: it changes page without reloading */}
            <Link to="/portfolio" className="button button--primary">
              View my projects
            </Link>
            <a href="#contact" className="button button--outline">
              Get in touch
            </a>
          </div>
        </div>

        <img className="hero__image" src={profileImg} alt="Portrait of Ida-Sofie Karlsson" />
      </div>
    </section>
  );
}

export default Profile;
