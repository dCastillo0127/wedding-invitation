import { useEffect, useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';
import './HeroCountdown.css';

function calculateTimeLeft(targetIso) {
  const target = new Date(targetIso).getTime();
  const now = Date.now();
  const diff = target - now;

  if (Number.isNaN(target) || diff <= 0) {
    return { isPast: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { isPast: false, days, hours, minutes, seconds };
}

function padTwo(value) {
  return String(value).padStart(2, '0');
}

export function HeroCountdown() {
  const { couple, event, hero, venue } = weddingConfig;
  const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft(event.isoDate));

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(event.isoDate));
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [event.isoDate]);

  const countdownUnits = [
    { label: 'Days', value: String(timeLeft.days) },
    { label: 'Hours', value: padTwo(timeLeft.hours) },
    { label: 'Minutes', value: padTwo(timeLeft.minutes) },
    { label: 'Seconds', value: padTwo(timeLeft.seconds) },
  ];

  return (
    <section id="hero" className="hero" aria-label="Wedding Hero and Countdown">
      <div className="hero__media" aria-hidden="true">
        <img
          src={hero.image}
          alt={hero.alt}
          className="hero__image"
          fetchPriority="high"
        />
        <div className="hero__scrim" />
      </div>

      <div className="hero__content container">
        <p className="hero__eyebrow">The Wedding Celebration Of</p>

        <h2 className="hero__names">
          <span>{couple.groomFirst}</span>
          <span className="hero__amp" aria-hidden="true">
            &amp;
          </span>
          <span>{couple.brideFirst}</span>
        </h2>

        <p className="hero__meta">
          {event.displayDate} &nbsp;·&nbsp; {venue.name}
        </p>

        {/* Live Dynamic Countdown Timer */}
        <div
          className="countdown"
          role="timer"
          aria-live="off"
          aria-label="Countdown to the wedding day"
        >
          {timeLeft.isPast ? (
            <p className="countdown__celebrating">
              Today We Celebrate — Welcome to Our Wedding Day
            </p>
          ) : (
            <div className="countdown__grid">
              {countdownUnits.map((unit) => (
                <div className="countdown__unit" key={unit.label}>
                  <span className="countdown__value">{unit.value}</span>
                  <span className="countdown__label">{unit.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="hero__actions">
          <a href="#rsvp" className="btn btn--primary">
            RSVP Now
          </a>
          <a href="#details" className="btn btn--ghost-light">
            Event Details
          </a>
        </div>
      </div>
    </section>
  );
}
