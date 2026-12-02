import Header from '../Components/Header';
import ProjectProfile from '../Components/ProjectProfile';
import projects from '../data/projects';
import '../Styles/Portfolio.css';

// The portfolio page. It does not contain any project data itself:
// it loops over the list in src/data/projects.js and shows one card per project.
// Add a project to that list and it appears here automatically.
function Portfolio() {
  return (
    <>
      <Header
        title="Portfolio"
        intro="A selection of my projects, newest first. Scroll down to see the older ones."
      />

      <section className="section">
        <div className="container">
          {/* .map() makes one <ProjectProfile> for every project in the list.
              The grid in Portfolio.css gives 1 column on mobile, 2 on tablet and 3 on desktop,
              no matter how many projects there are. */}
          <div className="project-grid">
            {projects.map((project) => (
              <ProjectProfile key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Portfolio;
