import { weddingConfig } from '../config/weddingConfig';
import { useReveal } from '../hooks/useReveal';
import './CoupleDetails.css';

export function CoupleDetails() {
  const { couple, event, schedule, venue } = weddingConfig;
  const introReveal = useReveal();
  const scheduleReveal = useReveal();

  return (
    <section id="details" className="section section--surface couple-details">
      <div className="container">
        {/* Couple Introduction */}
        <div
          ref={introReveal.ref}
          className={`couple-intro reveal ${introReveal.isVisible ? 'is-visible' : ''}`}
        >
          <p className="section-eyebrow">Together With Their Families</p>

          <div className="couple-names-grid">
            <div className="couple-person">
              <h2 className="couple-person__name">{couple.groomFull}</h2>
              <p className="couple-person__family">{couple.groomParents}</p>
            </div>

            <div className="couple-ampersand" aria-hidden="true">
              &amp;
            </div>

            <div className="couple-person">
              <h2 className="couple-person__name">{couple.brideFull}</h2>
              <p className="couple-person__family">{couple.brideParents}</p>
            </div>
          </div>

          <div className="floral-divider" aria-hidden="true">
            <span>✦</span>
          </div>

          <p className="couple-intro__note">{couple.welcomeNote}</p>

          {/* Core Event Highlights Strip */}
          <dl className="event-highlights">
            <div className="event-highlights__item">
              <dt>Date</dt>
              <dd>{event.displayDate}</dd>
            </div>
            <div className="event-highlights__item">
              <dt>Ceremony</dt>
              <dd>{event.displayTime}</dd>
            </div>
            <div className="event-highlights__item">
              <dt>Venue</dt>
              <dd>{venue.name}</dd>
            </div>
          </dl>
        </div>

        {/* Wedding Day Order of Events */}
        <div
          ref={scheduleReveal.ref}
          className={`schedule-block reveal ${scheduleReveal.isVisible ? 'is-visible' : ''}`}
        >
          <header className="section-header">
            <p className="section-eyebrow">Order of Events</p>
            <h3 className="section-title">The Wedding Day</h3>
            <p className="section-subtitle">
              An unhurried afternoon and candlelit evening in the Santa Ynez Valley.
            </p>
          </header>

          <ol className="timeline">
            {schedule.map((item, idx) => (
              <li
                key={item.title}
                className="timeline__item"
                style={{ '--reveal-delay': `${idx * 90}ms` }}
              >
                <div className="timeline__time">{item.time}</div>
                <div className="timeline__marker" aria-hidden="true">
                  <span className="timeline__dot" />
                </div>
                <div className="timeline__card">
                  <h4 className="timeline__title">{item.title}</h4>
                  <p className="timeline__location">{item.location}</p>
                  <p className="timeline__desc">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
