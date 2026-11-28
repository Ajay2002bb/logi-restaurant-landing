import { useState } from 'react';
import styles from './RegistrationForm.module.css';

const endpoint = import.meta.env.VITE_REGISTRATION_API_URL || 'http://127.0.0.1:8767/api/register';

export default function RegistrationForm() {
  const [form, setForm] = useState({ name: '', email: '', partySize: '2', consent: false });
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const update = (event) => {
    const { name, value, checked, type } = event.target;
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
  };

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus({ type: 'idle', message: '' });
    const name = form.name.trim();
    const email = form.email.trim();
    const partySize = Number(form.partySize);
    if (name.length < 2 || name.length > 80 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || !Number.isInteger(partySize) || partySize < 1 || partySize > 12 || !form.consent) {
      setStatus({ type: 'error', message: 'Please check your name, email, party size and consent.' });
      return;
    }
    setSubmitting(true);
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, partySize, consent: form.consent }),
      });
      if (!response.ok) {
        let errorMessage = 'We could not submit your request. Please try again.';
        try {
          const data = await response.json();
          if (data?.error) errorMessage = data.error;
        } catch {
          // Keep default error message if response body is not JSON.
        }
        setStatus({ type: 'error', message: errorMessage });
        return;
      }
      setStatus({ type: 'success', message: 'Thanks — your request has been received. Our team will contact you about availability.' });
      setForm({ name: '', email: '', partySize: '2', consent: false });
    } catch {
      setStatus({ type: 'error', message: 'We could not submit your request. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className={styles.reservations} id="reservations" aria-labelledby="reservation-title">
      <div className={styles.container}>
        <h2 id="reservation-title">Your table is waiting</h2>
        <p className={styles.subtitle}>Make a reservation request for your next visit.</p>
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.fields}>
            <div className={styles.field}><label htmlFor="reservation-name">Full name</label><input id="reservation-name" name="name" value={form.name} onChange={update} autoComplete="name" minLength="2" maxLength="80" required /></div>
            <div className={styles.field}><label htmlFor="reservation-email">Email address</label><input id="reservation-email" name="email" type="email" value={form.email} onChange={update} autoComplete="email" required /></div>
            <div className={styles.field}><label htmlFor="party-size">Party size</label><input id="party-size" name="partySize" type="number" value={form.partySize} onChange={update} min="1" max="12" step="1" required /></div>
          </div>
          <div className={styles.formBottom}>
            <label className={styles.consent}><input name="consent" type="checkbox" checked={form.consent} onChange={update} required /><span>I agree to be contacted about this reservation request.</span></label>
            <button type="submit" disabled={submitting}>{submitting ? 'Sending request…' : 'Request a table'}</button>
          </div>
          <p className={`${styles.status} ${status.type === 'error' ? styles.error : ''}`} role="status" aria-live="polite">{status.message}</p>
          <p className={styles.disclaimer} id="reservation-privacy">Your details are used to respond to this reservation request. This form sends a request only; it does not confirm a booking.</p>
        </form>
      </div>
    </section>
  );
}
