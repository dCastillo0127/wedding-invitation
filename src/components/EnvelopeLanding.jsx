import { useEffect, useRef, useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';
import './EnvelopeLanding.css';

function clamp01(value) {
  return Math.max(0, Math.min(1, value));
}

export function EnvelopeLanding() {
  const { couple, event, venue } = weddingConfig;
  const runwayRef = useRef(null);
  const [progress, setProgress] = useState(0);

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

  // Derive smooth staged scroll animation values (0 -> 1)
  const sealFade = clamp01(1 - progress / 0.24);
  const flapOpen = clamp01((progress - 0.04) / 0.44);
  const cardReveal = clamp01((progress - 0.24) / 0.48);
  const pocketDrop = clamp01((progress - 0.28) / 0.52);

  const handleOpenClick = () => {
    const el = runwayRef.current;
    if (!el) return;
    const scrollableDistance = Math.max(0, el.offsetHeight - window.innerHeight);
    // Smoothly scroll to the opened-card showcase point (~78% of runway)
    const targetY =
      progress < 0.55
        ? el.offsetTop + scrollableDistance * 0.8
        : el.offsetTop + el.offsetHeight;

    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const handleScrollToDetails = () => {
    const heroEl = document.getElementById('hero');
    if (heroEl) {
      heroEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="envelope"
      ref={runwayRef}
      className="emerald-runway"
      aria-label="Emerald Wedding Invitation Envelope"
      style={{
        '--p': progress.toFixed(4),
        '--seal-fade': sealFade.toFixed(4),
        '--flap-open': flapOpen.toFixed(4),
        '--card-reveal': cardReveal.toFixed(4),
        '--pocket-drop': pocketDrop.toFixed(4),
      }}
    >
      <div className="emerald-stage">
        {/* Deep velvet interior revealed as flap opens */}
        <div className="emerald-interior" aria-hidden="true" />

        {/* Rising Initial Invitation Card ("You are invited" + Couple Names) */}
        <div
          className="emerald-card-layer"
          aria-hidden={cardReveal < 0.15}
        >
          <article className="emerald-invite-card" aria-label="Initial wedding invitation card">
            <div className="emerald-invite-card__border">
              <span className="emerald-invite-card__ornament" aria-hidden="true">
                ✦
              </span>
              <p className="emerald-invite-card__lead">{couple.invitationLead}</p>
              <h2 className="emerald-invite-card__names">
                <span>{couple.groomFirst}</span>
                <span className="emerald-invite-card__amp" aria-hidden="true">
                  &amp;
                </span>
                <span>{couple.brideFirst}</span>
              </h2>
              <p className="emerald-invite-card__fullnames">
                {couple.groomFull} &amp; {couple.brideFull}
              </p>
              <div className="emerald-invite-card__rule" aria-hidden="true" />
              <p className="emerald-invite-card__date">{event.displayDate}</p>
              <p className="emerald-invite-card__venue">{venue.name}</p>

              <button
                type="button"
                className="emerald-invite-card__cta"
                onClick={handleScrollToDetails}
              >
                <span>Continue to Wedding Details</span>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12l7 7 7-7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </article>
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
                {couple.envelopeKicker}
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

        {/* Bottom Scroll Prompt matching luxury stationery aesthetic */}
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
