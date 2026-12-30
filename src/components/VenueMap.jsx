import { useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';
import { useReveal } from '../hooks/useReveal';
import './VenueMap.css';

export function VenueMap() {
  const { venue, event } = weddingConfig;
  const { ref, isVisible } = useReveal();
  const [copied, setCopied] = useState(false);

  const fullAddress = `${venue.name}, ${venue.addressLine1}, ${venue.addressLine2}`;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="venue" className="section section--parchment venue-section">
      <div className="container">
        <header className="section-header">
          <p className="section-eyebrow">Venue &amp; Location</p>
          <h2 className="section-title">{venue.name}</h2>
          <p className="section-subtitle">
            {venue.addressLine1} · {venue.addressLine2}
          </p>
        </header>

        <div
          ref={ref}
          className={`venue-grid reveal ${isVisible ? 'is-visible' : ''}`}
        >
          {/* Venue Details Card */}
          <div className="venue-card">
            <div className="venue-card__block">
              <p className="venue-card__label">Where &amp; When</p>
              <h3 className="venue-card__name">{venue.name}</h3>
              <address className="venue-card__address">
                {venue.addressLine1}
                <br />
                {venue.addressLine2}
              </address>
              <p className="venue-card__time">
                {event.displayDate} · {event.displayTime}
              </p>
            </div>

            <div className="venue-card__divider" aria-hidden="true" />

            <div className="venue-card__block">
              <p className="venue-card__label">Arrival &amp; Valet</p>
              <p className="venue-card__text">{venue.parkingNote}</p>
            </div>

            <div className="venue-card__block">
              <p className="venue-card__label">Getting Here</p>
              <p className="venue-card__text">{venue.travelNote}</p>
            </div>

            <div className="venue-card__actions">
              <a
                href={venue.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                Open in Google Maps
              </a>
              <button
                type="button"
                className="btn btn--outline"
                onClick={handleCopyAddress}
              >
                {copied ? 'Address Copied' : 'Copy Address'}
              </button>
            </div>
          </div>

          {/* Interactive Google Maps Embed */}
          <div className="venue-map-frame">
            <iframe
              title={`Interactive Google Map for ${venue.name}`}
              src={venue.mapEmbedUrl}
              className="venue-map-iframe"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
