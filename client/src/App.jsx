import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Home from './Pages/Home';
import AboutMe from './Pages/AboutMe';
import Portfolio from './Pages/Portfolio';
import SkillsEducation from './Pages/SkillsEducation';
import WorkExperience from './Pages/WorkExperience';
import Navbar from './Components/Navbar';
import Contact from './Components/Contact';
import Footer from './Components/Footer';

// When you click a link to another page, React Router does not reload the page,
// so the scroll position stays where it was. This small component scrolls back
// to the top whenever the page changes (unless the link points to an anchor
// such as #contact, then we let the browser scroll to that instead).
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);

  return null; // it shows nothing on the screen
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      {/* Shown on every page */}
      <Navbar />

      {/* Only this part changes when you click in the menu.
          Each <Route> connects a web address (path) to a page component. */}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutMe />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/skills-education" element={<SkillsEducation />} />
          <Route path="/work-experience" element={<WorkExperience />} />
        </Routes>
      </main>

      {/* Also shown on every page. The "Get in touch" links scroll down to Contact. */}
      <Contact />
      <Footer />
    </BrowserRouter>
  );
}

export default App;
