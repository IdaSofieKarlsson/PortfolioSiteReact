import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import '../Styles/PopupProject.css';

// The details window that opens on top of the page when you click "Details"
// on a project card.
//
// Props:
//   project  the project object (see src/data/projects.js)
//   onClose  a function that closes the window
function PopupProject({ project, onClose }) {
  const { title, repoUrl, liveUrl, images, whatItDoes, skills, challenges, isCollaboration } =
    project;

  // A ref gives us direct access to the Close button so we can focus it
  const closeButtonRef = useRef(null);

  // useEffect runs code when the component appears on the screen.
  useEffect(() => {
    // Remember which element had focus (the "Details" button) ...
    const previouslyFocused = document.activeElement;
    // ... and move focus into the window, so keyboard users land inside it
    closeButtonRef.current.focus();

    // Close the window when the Escape key is pressed
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);

    // Stop the page behind the window from scrolling
    document.body.style.overflow = 'hidden';

    // This "cleanup" function runs when the window disappears: undo everything
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      previouslyFocused?.focus();
    };
  }, [onClose]);

  // createPortal draws the window directly in <body> instead of inside the card.
  // That way it always covers the whole screen, whatever styling the card has.
  return createPortal(
    // The dark background. Clicking on it (but not on the window itself) closes the popup.
    <div
      className="popup-overlay"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="popup-window"
        role="dialog"
        aria-modal="true"
        aria-labelledby="popup-title"
      >
        <h2 id="popup-title" className="popup-window__title">
          {title}
        </h2>
        <div className="accent-line" />

        {/* All screenshots of the project */}
        {images && images.length > 0 && (
          <div className="popup-window__images">
            {images.map((src, index) => (
              <img key={src} src={src} alt={`Screenshot ${index + 1} of ${title}`} />
            ))}
          </div>
        )}

        {/* dl = "description list": pairs of a label (dt) and a value (dd) */}
        <dl className="popup-window__details">
          <dt>What it does</dt>
          <dd>{whatItDoes}</dd>

          <dt>Skills practised</dt>
          <dd>{skills}</dd>

          <dt>Challenges</dt>
          <dd>{challenges}</dd>

          <dt>Collaboration</dt>
          <dd>{isCollaboration ? 'Made together with others' : 'Made on my own'}</dd>
        </dl>

        <div className="popup-window__actions">
          <a
            href={repoUrl}
            className="button button--outline"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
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
          <button
            type="button"
            className="button button--primary"
            onClick={onClose}
            ref={closeButtonRef}
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default PopupProject;
