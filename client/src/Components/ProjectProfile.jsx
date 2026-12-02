import { useState } from 'react';
import PopupProject from './PopupProject.jsx';
import '../Styles/ProjectProfile.css';

// ONE project card. This is the template every project uses: the Portfolio
// page loops over the list in src/data/projects.js and renders one
// <ProjectProfile /> for each project.
//
// Usage:
//   <ProjectProfile project={projectObject} />
function ProjectProfile({ project }) {
  // Pull the values we need out of the project object
  const { title, description, tech, repoUrl, liveUrl, images } = project;

  // isOpen remembers whether the details window is open
  const [isOpen, setIsOpen] = useState(false);

  return (
    <article className="project-card">
      {/* Card image: the first screenshot, or a grey box if there is none */}
      <div className="project-card__media">
        {images && images.length > 0 ? (
          <img src={images[0]} alt={`Screenshot of ${title}`} />
        ) : (
          <span className="project-card__no-image">No screenshot yet</span>
        )}
      </div>

      <div className="project-card__body">
        <h3 className="project-card__title">{title}</h3>
        <p className="project-card__description">{description}</p>

        {/* One small tag for each technology */}
        <ul className="project-card__tech" aria-label="Technologies used">
          {tech.map((item) => (
            <li key={item} className="tag">
              {item}
            </li>
          ))}
        </ul>

        {/* margin-top: auto in the CSS pushes the buttons to the bottom of the card,
            so all buttons line up even if the descriptions have different lengths */}
        <div className="project-card__actions">
          <button
            type="button"
            className="button button--primary"
            onClick={() => setIsOpen(true)}
          >
            Details
          </button>
          <a
            href={repoUrl}
            className="button button--outline"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          {/* The live demo button only appears if the project has a liveUrl */}
          {liveUrl && (
            <a
              href={liveUrl}
              className="button button--outline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Live demo
            </a>
          )}
        </div>
      </div>

      {/* The details window, only rendered while isOpen is true */}
      {isOpen && <PopupProject project={project} onClose={() => setIsOpen(false)} />}
    </article>
  );
}

export default ProjectProfile;
