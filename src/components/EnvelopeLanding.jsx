import { useEffect, useMemo, useRef, useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';
import './EnvelopeLanding.css';

function clamp01(value) {
  return Math.max(0, Math.min(1, value));
}

function getDateParts(isoDate) {
  const match = String(isoDate || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (match) {
    return {
      month: match[2],
      day: match[3],
      year: match[1].slice(-2),
    };
  }
  return { month: '06', day: '19', year: '27' };
}

export function EnvelopeLanding() {
  const { couple, event } = weddingConfig;
  const runwayRef = useRef(null);
  const [progress, setProgress] = useState(0);

  const dateParts = useMemo(() => getDateParts(event.isoDate), [event.isoDate]);

  useEffect(() => {
    let rafId = null;

    const updateProgress = () => {
      rafId = null;
      const el = runwayRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const scrollableDistance = Math.max(1, el.offsetHeight - window.innerHeight);
      const raw = -rect.top / scrollableDistance;
      setProgress(clamp01(raw));
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Staged scroll progression (0 -> 0.52 opens cleanly; 0.52 -> 1.0 holds Scene 2 in full view)
  const sealFade = clamp01(1 - progress / 0.18);
  const flapOpen = clamp01((progress - 0.03) / 0.34);
  const pocketDrop = clamp01((progress - 0.12) / 0.36);
  const dateReveal = clamp01((progress - 0.18) / 0.34);

  const handleOpenClick = () => {
    const el = runwayRef.current;
    if (!el) return;
    const scrollableDistance = Math.max(0, el.offsetHeight - window.innerHeight);
    const targetY =
      progress < 0.45
        ? el.offsetTop + scrollableDistance * 0.72
        : el.offsetTop + el.offsetHeight;

    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <section
      id="envelope"
      ref={runwayRef}
      className="emerald-runway"
      aria-label="Emerald Wedding Invitation Envelope and Save the Date"
      style={{
        '--p': progress.toFixed(4),
        '--seal-fade': sealFade.toFixed(4),
        '--flap-open': flapOpen.toFixed(4),
        '--pocket-drop': pocketDrop.toFixed(4),
        '--date-reveal': dateReveal.toFixed(4),
      }}
    >
      <div className="emerald-stage">
        {/* Deep emerald backdrop for Scene 2 */}
        <div className="emerald-interior" aria-hidden="true" />

        {/* Scene 2: Monumental Editorial Save the Date */}
        <div
          className="save-date-layer"
          aria-hidden={dateReveal < 0.1}
        >
          <div className="save-date__header">
            <p className="save-date__couple">
              {couple.groomFirst} + {couple.brideFirst}
            </p>
            {/* <p className="save-date__kicker">Save the Date</p> */}
          </div>

          <div
            className="save-date__stack"
            aria-label={`Save the Date: ${event.displayDate}`}
          >
            <div className="save-date__row save-date__row--top" aria-hidden="true">
              <span>{dateParts.month[0]}</span>
              <span>{dateParts.month[1]}</span>
            </div>

            <div className="save-date__row save-date__row--mid" aria-hidden="true">
              <span className="save-date__digit-left">{dateParts.day[0]}</span>
              <span className="save-date__label">
                SAVE THE
                <br />
                DATE
              </span>
              <span className="save-date__digit-right">{dateParts.day[1]}</span>
            </div>

            <div className="save-date__row save-date__row--bot" aria-hidden="true">
              <span>{dateParts.year[0]}</span>
              <span>{dateParts.year[1]}</span>
            </div>
          </div>

          <p className="save-date__full-date">
            {event.displayDate}
          </p>
        </div>

        {/* Lower Envelope Pocket with Photorealistic Emerald Scalloped Lace */}
        <div className="emerald-pocket" aria-hidden="true">
          <div className="emerald-geo">
            <img
              src="/images/emerald-envelope-lace.jpg"
              alt=""
              className="emerald-lace-photo"
              fetchPriority="high"
            />
          </div>
          <div className="emerald-pocket__vignette" />
        </div>

        {/* Hinged 3D Emerald Cotton Top V-Flap */}
        <div className="emerald-flap-perspective">
          <div className="emerald-flap">
            <div className="emerald-flap__surface" aria-hidden="true">
              <div className="emerald-geo emerald-geo--flap">
                <img
                  src="/images/emerald-envelope-lace.jpg"
                  alt=""
                  className="emerald-flap__photo"
                />
              </div>
              <div className="emerald-flap__cap" />
              <div className="emerald-flap__sheen" />
            </div>

            {/* Editorial Typography printed directly on the emerald flap */}
            <div className="emerald-flap__copy">
              <p className="emerald-flap__kicker">
                {couple.envelopeKicker || 'A Love Letter From'}
              </p>
              <h1 className="emerald-flap__names">
                <span className="emerald-flap__first">{couple.groomFirst}</span>
                <span className="emerald-flap__second-row">
                  <span className="emerald-flap__script-amp" aria-hidden="true">
                    &amp;
                  </span>
                  <span className="emerald-flap__second">{couple.brideFirst}</span>
                </span>
              </h1>
            </div>
          </div>
        </div>

        {/* Sculpted Baroque Pearl-Ivory Wax Seal centered over the V-point */}
        <button
          type="button"
          className="emerald-wax-seal"
          onClick={handleOpenClick}
          aria-label="Scroll down or click to open the wedding invitation"
          tabIndex={sealFade < 0.2 ? -1 : 0}
        >
          <img
            src="/images/wax-seal.png"
            alt={`Embossed pearl-ivory wax seal with calla lily and ${couple.monogram}`}
            className="emerald-wax-seal__img"
            fetchPriority="high"
          />
        </button>

        {/* Bottom Scroll Prompt */}
        <button
          type="button"
          className="emerald-scroll-prompt"
          onClick={handleOpenClick}
          aria-label="Scroll down to open the invitation"
          tabIndex={sealFade < 0.2 ? -1 : 0}
        >
          <span className="emerald-scroll-prompt__label">
            Scroll to Open the Invitation
          </span>
          <span className="emerald-scroll-prompt__arrow" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M12 5v14M6 13l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </button>
      </div>
    </section>
  );
}
