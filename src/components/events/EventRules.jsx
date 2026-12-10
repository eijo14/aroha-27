import './EventRules.css';

/**
 * One event's rules. The data lives in that event's own `rules` record in
 * `src/data/events.js`. An empty record shows a neutral message, so no event
 * page has a blank or invented rules section.
 */
export function EventRules({ event }) {
  const rules = event.rules ?? { introduction: '', sections: [] };
  const sections = (rules.sections ?? []).filter((section) => section.items?.length > 0);
  const hasRules = Boolean(rules.introduction) || sections.length > 0;

  return (
    <section className="section event-rules" aria-labelledby="event-rules-title">
      <div className="container event-rules__inner">
        <h2 className="event-rules__title" id="event-rules-title">
          Rules &amp; regulations
        </h2>

        {hasRules ? (
          <>
            {rules.introduction ? <p className="event-rules__intro">{rules.introduction}</p> : null}
            <div className="event-rules__sections">
              {sections.map((section) => (
                <section className="event-rules__section" key={section.heading}>
                  {section.heading ? <h3 className="event-rules__heading">{section.heading}</h3> : null}
                  <ul className="event-rules__items">
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </>
        ) : (
          <p className="event-rules__empty">Rules and regulations will be announced soon.</p>
        )}
      </div>
    </section>
  );
}
