import Header from '../Components/Header';
import '../Styles/Pages.css';

// The strengths from your administrative career, shown as three cards.
// Edit the texts here.
const strengths = [
  {
    title: 'Structure and documentation',
    text: 'Board minutes, company filings and deadlines across two legal entities.',
  },
  {
    title: 'Communication',
    text: 'Client dialogue and internal and external communication, in Swedish and English.',
  },
  {
    title: 'Business and user logic',
    text: 'Designed e-CRF forms for clinical studies, refining logic, language and layout.',
  },
];

function AboutMe() {
  return (
    <>
      <Header
        title="About me"
        intro="A career changer with a developer's skills and an organiser's habits."
      />

      <section className="section">
        <div className="container">
          <div className="about-text">
            <p>
              I have more than 15 years of working life behind me and am now specialised in fullstack web
              development. In 2025 I completed two full-time programmes at Sundsgårdens
              Folkhögskola, one in frontend and one in backend.
            </p>
            <p>
              Before that I spent five years as Executive Assistant at an AI-driven healthtech
              company on its way to a Nasdaq listing. That gave me a real business perspective on
              technical work: structured problem solving, documentation, deadlines and customer
              communication.
            </p>
            <p>
              Outside of work I build and run the website for Hjärtekatten, a charity that
              collects hand-crocheted heart cats for children who have had heart surgery.
            </p>
          </div>

          <h2 className="section__title">What I bring from administration</h2>
          <div className="accent-line" />

          <div className="strength-grid">
            {strengths.map((item) => (
              <div key={item.title} className="card strength-card">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default AboutMe;
