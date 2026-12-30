import { useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';
import { useReveal } from '../hooks/useReveal';
import './RsvpForm.css';

const MAX_MESSAGE_LENGTH = 500;

export function RsvpForm() {
  const { couple, event, rsvp } = weddingConfig;
  const { ref, isVisible } = useReveal();

  const [guestName, setGuestName] = useState('');
  const [attendees, setAttendees] = useState(1);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState(null);

  const isEndpointConfigured = Boolean(rsvp.appsScriptUrl && rsvp.appsScriptUrl.trim());

  const clampAttendees = (val) => {
    const parsed = Number.parseInt(val, 10);
    if (Number.isNaN(parsed)) return 1;
    return Math.max(1, Math.min(rsvp.maxAttendees, parsed));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    const trimmedName = guestName.trim();
    const trimmedMessage = message.trim();
    const validAttendees = clampAttendees(attendees);

    if (!trimmedName) {
      setErrorMessage('Please enter your name so we can reserve your seat.');
      return;
    }

    setStatus('submitting');

    const payload = {
      guestName: trimmedName,
      attendees: validAttendees,
      message: trimmedMessage,
      submittedAt: new Date().toISOString(),
    };

    try {
      if (isEndpointConfigured) {
        // Sending text/plain avoids CORS preflight OPTIONS on Google Apps Script Web Apps
        // while Code.gs parses the JSON string from e.postData.contents.
        const response = await fetch(rsvp.appsScriptUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'text/plain;charset=utf-8',
          },
          body: JSON.stringify(payload),
        });

        if (response.type !== 'opaque') {
          if (!response.ok) {
            throw new Error(`Submission failed with status ${response.status}.`);
          }
          const result = await response.json().catch(() => ({ status: 'success' }));
          if (result && result.status === 'error') {
            throw new Error(result.message || 'Could not record your RSVP.');
          }
        }
      } else {
        // Preview simulation when Apps Script URL is not yet configured
        await new Promise((resolve) => window.setTimeout(resolve, 650));
      }

      setSubmittedRecord({
        guestName: trimmedName,
        attendees: validAttendees,
        message: trimmedMessage,
        mode: isEndpointConfigured ? 'live' : 'preview',
      });
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'We could not send your RSVP right now. Please try again shortly.'
      );
    }
  };

  const handleReset = () => {
    setGuestName('');
    setAttendees(1);
    setMessage('');
    setErrorMessage('');
    setSubmittedRecord(null);
    setStatus('idle');
  };

  return (
    <section id="rsvp" className="section section--surface rsvp-section">
      <div className="container container--narrow">
        <header className="section-header">
          <p className="section-eyebrow">Kindly Reply</p>
          <h2 className="section-title">R.S.V.P.</h2>
          <p className="section-subtitle">
            Please share your attendance by <strong>{event.rsvpDeadline}</strong> so we may
            prepare a warm place at our table.
          </p>
        </header>

        <div
          ref={ref}
          className={`rsvp-card reveal ${isVisible ? 'is-visible' : ''}`}
        >
          <div className="rsvp-card__inner">
            {status === 'success' && submittedRecord ? (
              <div className="rsvp-confirmation" role="status" aria-live="polite">
                <div className="rsvp-confirmation__icon" aria-hidden="true">
                  <svg viewBox="0 0 52 52" width="56" height="56">
                    <circle cx="26" cy="26" r="24" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    <path
                      className="rsvp-confirmation__check"
                      d="M16 27l7 7 14-15"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <p className="rsvp-confirmation__eyebrow">Response Received</p>
                <h3 className="rsvp-confirmation__title">
                  Thank you, {submittedRecord.guestName}
                </h3>
                <p className="rsvp-confirmation__summary">
                  We have joyfully reserved{' '}
                  <strong>
                    {submittedRecord.attendees}{' '}
                    {submittedRecord.attendees === 1 ? 'seat' : 'seats'}
                  </strong>{' '}
                  for {couple.groomFirst} &amp; {couple.brideFirst}’s celebration.
                </p>

                {submittedRecord.message && (
                  <blockquote className="rsvp-confirmation__quote">
                    “{submittedRecord.message}”
                  </blockquote>
                )}

                {submittedRecord.mode === 'preview' && (
                  <p className="rsvp-preview-note">
                    Preview mode: add your Google Apps Script Web App URL in{' '}
                    <code>src/config/weddingConfig.js</code> or <code>.env</code> to save
                    responses directly to Google Sheets.
                  </p>
                )}

                <button
                  type="button"
                  className="btn btn--outline"
                  onClick={handleReset}
                >
                  Submit Another Response
                </button>
              </div>
            ) : (
              <form className="rsvp-form" onSubmit={handleSubmit} noValidate>
                {/* Field 1: Guest Name */}
                <div className="form-field">
                  <label htmlFor="rsvp-guest-name" className="form-label">
                    Guest Name <span className="form-required" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="rsvp-guest-name"
                    name="guestName"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="e.g., Eleanor &amp; Thomas Mercer"
                    value={guestName}
                    onChange={(e) => {
                      setGuestName(e.target.value);
                      if (errorMessage) setErrorMessage('');
                    }}
                    className="form-input"
                  />
                </div>

                {/* Field 2: Number of Attendees (including primary guest) */}
                <div className="form-field">
                  <label htmlFor="rsvp-attendees" className="form-label">
                    Number of Attendees{' '}
                    <span className="form-label__hint">(including yourself)</span>
                  </label>
                  <div className="attendee-stepper">
                    <button
                      type="button"
                      className="attendee-stepper__btn"
                      onClick={() => setAttendees((n) => clampAttendees(n - 1))}
                      disabled={attendees <= 1}
                      aria-label="Decrease number of attendees"
                    >
                      −
                    </button>
                    <input
                      id="rsvp-attendees"
                      name="attendees"
                      type="number"
                      min={1}
                      max={rsvp.maxAttendees}
                      required
                      value={attendees}
                      onChange={(e) => setAttendees(clampAttendees(e.target.value))}
                      className="attendee-stepper__input"
                    />
                    <button
                      type="button"
                      className="attendee-stepper__btn"
                      onClick={() => setAttendees((n) => clampAttendees(n + 1))}
                      disabled={attendees >= rsvp.maxAttendees}
                      aria-label="Increase number of attendees"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Field 3: Personal message to the couple (optional) */}
                <div className="form-field">
                  <div className="form-label-row">
                    <label htmlFor="rsvp-message" className="form-label">
                      Personal Message to the Couple{' '}
                      <span className="form-label__hint">(optional)</span>
                    </label>
                    <span className="form-counter" aria-live="polite">
                      {message.length} / {MAX_MESSAGE_LENGTH}
                    </span>
                  </div>
                  <textarea
                    id="rsvp-message"
                    name="message"
                    rows={4}
                    maxLength={MAX_MESSAGE_LENGTH}
                    placeholder="Share a warm note, song request, or dietary note for Julian & Clara..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="form-textarea"
                  />
                </div>

                {errorMessage && (
                  <p className="form-error" role="alert">
                    {errorMessage}
                  </p>
                )}

                <div className="rsvp-form__footer">
                  <button
                    type="submit"
                    className="btn btn--primary rsvp-form__submit"
                    disabled={status === 'submitting'}
                  >
                    {status === 'submitting' ? (
                      <>
                        <span className="rsvp-spinner" aria-hidden="true" />
                        Sending RSVP…
                      </>
                    ) : (
                      'Confirm Attendance'
                    )}
                  </button>

                  {!isEndpointConfigured && (
                    <p className="rsvp-setup-hint">
                      Ready for Google Sheets · Connect your Apps Script URL in{' '}
                      <code>weddingConfig.js</code>
                    </p>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
