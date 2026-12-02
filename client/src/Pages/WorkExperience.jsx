import Header from '../Components/Header';
import Timeline from '../Components/Timeline';
import '../Styles/Pages.css';

// Work experience, newest first. Add or edit entries here.
const experience = [
  {
    period: '2023',
    title: 'Administrative Assistant',
    place: 'TRiQ Arena · Remote',
    points: [
      'Supported sales and marketing for a company selling modular outdoor sports systems',
      'Created presentation material and registered data in HubSpot CRM',
    ],
  },
  {
    period: '2022',
    title: 'Administrative Consultant',
    place: 'Vita In Mare / Collogh Cares · Healthtech, remote',
    points: [
      'Wrote fact texts and designed the logic and question order of the questionnaire in an app for preventing chronic kidney failure',
      'All work done remotely, with all communication in English',
    ],
  },
  {
    period: '2015 - 2020',
    title: 'Executive Assistant and e-CRF Specialist',
    place: 'Lytics Health · AI-driven medical data',
    points: [
      'Supported the CEO and board of a company heading for a Nasdaq First North listing',
      'Handled company administration: board minutes, Bolagsverket matters and recruitment',
      'Designed and built electronic case report forms (e-CRF) for clinical studies, in dialogue with customers',
      'Edited and maintained the company website',
    ],
  },
  {
    period: '2003 - 2004',
    title: 'Technical Administrator',
    place: 'Danisco Sugar',
    points: ['Office administration, risk analysis and CE marking documentation, intranet and SAP'],
  },
];

function WorkExperience() {
  return (
    <>
      <Header
        title="Work experience"
        intro="From executive support in healthtech to remote consulting for tech startups."
      />

      <section className="section">
        <div className="container">
          <Timeline items={experience} />
        </div>
      </section>
    </>
  );
}

export default WorkExperience;
