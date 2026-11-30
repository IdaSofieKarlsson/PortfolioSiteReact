import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import AboutMe from './Pages/AboutMe';
import Portfolio from './Pages/Portfolio';
import SkillsEducation from './Pages/SkillsEducation';
import WorkExperience from './Pages/WorkExperience';



function App() {


  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutMe />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/skills-education" element={<SkillsEducation />} />
          <Route path="/work-experience" element={<WorkExperience />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
