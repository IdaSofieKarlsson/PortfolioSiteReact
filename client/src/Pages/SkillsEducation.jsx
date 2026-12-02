import Header from '../Components/Header';
import Timeline from '../Components/Timeline';
import '../Styles/Pages.css';

// Skills, grouped by area. Each skill is shown as a small tag.
const skillGroups = [
  {
    title: 'Frontend',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Figma'],
  },
  {
    title: 'Backend and data',
    skills: ['Node.js', 'Express', 'REST APIs', 'MongoDB', 'SQL', 'OAuth', 'Firebase Auth'],
  },
  {
    title: 'Workflow',
    skills: ['Git and GitHub', 'Docker (basic)', 'TDD', 'Agile methods', 'VS Code'],
  },
  {
    title: 'Business tools',
    skills: ['Office 365', 'HubSpot CRM', 'SAP', 'EDC / e-CRF systems'],
  },
];

// Education, newest first
const education = [
  {
    period: 'Aug - Dec 2025',
    title: 'IT: Backend Developer',
    place: 'Sundsgårdens Folkhögskola',
    points: [
      'Node.js, Express, TypeScript and REST APIs',
      'SQL and NoSQL databases, authentication, Docker',
      'Testing and TDD, agile workflows, Git and GitHub',
    ],
  },
  {
    period: 'Jan - May 2025',
    title: 'IT: Tech for Women (Frontend)',
    place: 'Sundsgårdens Folkhögskola',
    points: ['HTML5, CSS3, JavaScript, React and Figma', 'Team and individual projects'],
  },
  {
    period: '2019',
    title: 'C# for Beginners',
    place: 'Pink Programming',
  },
];

function SkillsEducation() {
  return (
    <>
      <Header
        title="Skills and education"
        intro="The technologies I work with and the education behind them."
      />

      <section className="section">
        <div className="container">
          <h2 className="section__title">Skills and technologies</h2>
          <div className="accent-line" />

          <div className="skills-grid">
            {skillGroups.map((group) => (
              <div key={group.title} className="card skill-group">
                <h3>{group.title}</h3>
                <ul className="skill-group__list">
                  {group.skills.map((skill) => (
                    <li key={skill} className="tag">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <h2 className="section__title section__title--spaced">Education</h2>
          <div className="accent-line" />
          <Timeline items={education} />
        </div>
      </section>
    </>
  );
}

export default SkillsEducation;
