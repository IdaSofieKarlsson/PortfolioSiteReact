import '../Styles/Timeline.css';

// A vertical list with a line down the side. Used for both work experience and
// education, so the two pages look the same.
//
// items is a list of objects like this:
//   { period: '2015 - 2020', title: 'Job title', place: 'Company', points: ['Did this', 'Did that'] }
// "points" is optional.
function Timeline({ items }) {
  return (
    <ol className="timeline">
      {/* .map() turns every object in the list into one <li>.
          "key" helps React keep track of the items. */}
      {items.map((item) => (
        <li key={`${item.period}-${item.title}`} className="timeline__item">
          <span className="timeline__period">{item.period}</span>
          <h3 className="timeline__title">{item.title}</h3>
          <p className="timeline__place">{item.place}</p>

          {/* Only show the bullet list if the item has points */}
          {item.points && (
            <ul className="timeline__points">
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}

export default Timeline;
