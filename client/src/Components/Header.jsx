import '../Styles/Header.css';

// The big heading at the top of each page (not the Home page, which has the
// Profile hero instead). Every page uses it, and it always includes a link
// that scrolls down to the Contact section.
//
// Usage:
//   <Header title="Portfolio" intro="A short sentence about the page." />
function Header({ title, intro }) {
  return (
    <section className="page-header">
      <div className="container">
        <h1 className="page-header__title">{title}</h1>
        <div className="accent-line" />
        <p className="page-header__intro">{intro}</p>
        <a href="#contact" className="page-header__contact">
          Get in touch
        </a>
      </div>
    </section>
  );
}

export default Header;
