import { weddingConfig } from '../config/weddingConfig';
import './Footer.css';

export function Footer({ onReplayEnvelope }) {
  const { couple, event } = weddingConfig;

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p className="site-footer__monogram">{couple.monogram}</p>
        <p className="site-footer__names">
          {couple.groomFull} &amp; {couple.brideFull}
        </p>
        <p className="site-footer__date">
          {event.displayDate} · {event.locationSummary}
        </p>
        <button
          type="button"
          className="site-footer__replay"
          onClick={onReplayEnvelope}
        >
          Return to Envelope
        </button>
      </div>
    </footer>
  );
}
