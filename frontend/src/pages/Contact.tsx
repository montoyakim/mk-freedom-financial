import { FormEvent, useState } from 'react';
import { firm } from '../content';

const topics = [
  'Financial planning',
  'Investment management',
  'Retirement planning',
  'Business owner planning',
  'Something else',
];

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    for (const k of Object.keys(data)) if (data[k] === '' && k !== 'website') delete data[k];

    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        const msg = Array.isArray(body?.message) ? body.message.join(', ') : body?.message;
        throw new Error(res.status === 429 ? 'Too many messages. Please try again in a minute.' : msg || 'Something went wrong.');
      }
      form.reset();
      setStatus('sent');
    } catch (err) {
      setError((err as Error).message || 'Something went wrong.');
      setStatus('error');
    }
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Contact</p>
          <h1>Let's start a conversation.</h1>
          <p className="lead">
            Tell me a little about yourself and what you'd like to accomplish. I'll personally get
            back to you.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact">
          <aside className="contact__info">
            <h2>Get in touch</h2>
            <dl>
              <dt>Email</dt>
              <dd><a href={`mailto:${firm.email}`}>{firm.email}</a></dd>
              <dt>Office</dt>
              <dd>{firm.location}<br />Serving {firm.region}</dd>
              <dt>LinkedIn</dt>
              <dd><a href={firm.linkedin} target="_blank" rel="noreferrer">Montoya Kim, CFA</a></dd>
            </dl>
            <p className="notice">
              Please do not include account numbers, Social Security numbers or other sensitive
              information. Trade orders cannot be accepted through this form or by email.
            </p>
          </aside>

          {status === 'sent' ? (
            <div className="form-card form-card--done" role="status">
              <h2>Thank you.</h2>
              <p>Your message has been received. I'll be in touch soon.</p>
              <button className="btn btn--navy" onClick={() => setStatus('idle')}>Send another message</button>
            </div>
          ) : (
            <form className="form-card" onSubmit={onSubmit} noValidate={false}>
              <div className="field-row">
                <label className="field">
                  <span>Full name *</span>
                  <input name="name" required maxLength={120} autoComplete="name" />
                </label>
                <label className="field">
                  <span>Email *</span>
                  <input name="email" type="email" required maxLength={254} autoComplete="email" />
                </label>
              </div>
              <div className="field-row">
                <label className="field">
                  <span>Phone</span>
                  <input name="phone" type="tel" maxLength={40} autoComplete="tel" />
                </label>
                <label className="field">
                  <span>I'm interested in</span>
                  <select name="topic" defaultValue="">
                    <option value="">Select a topic</option>
                    {topics.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </label>
              </div>
              <label className="field">
                <span>How can I help? *</span>
                <textarea name="message" required rows={6} maxLength={5000} />
              </label>
              <label className="hp" aria-hidden="true">
                Website <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
              {status === 'error' && <p className="form-error" role="alert">{error}</p>}
              <button className="btn btn--gold" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
