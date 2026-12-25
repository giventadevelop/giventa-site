'use client';

import { useRef, useState } from 'react';
import { appendFormExtras, buildContactFormPayload, splitFullName, submitContactForm } from '@/lib/contactForm';
import { CONTACT_TOPICS } from './content';

type FieldName = 'name' | 'email' | 'message';
type FieldErrors = Partial<Record<FieldName, string>>;
type Status = { kind: 'success' | 'error'; message: string } | null;

type ContactFormProps = {
  /** Fixes the topic (service pages) and hides the topic buttons. */
  inquiryContext?: string;
};

function validate(name: string, email: string, message: string): FieldErrors {
  const errors: FieldErrors = {};
  if (!name) errors.name = 'Name is required';
  else if (name.length < 2) errors.name = 'Name must be at least 2 characters';
  if (!email) errors.email = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Please enter a valid email address';
  if (!message) errors.message = 'Message is required';
  else if (message.length < 10) errors.message = 'Message must be at least 10 characters';
  return errors;
}

export default function ContactForm({ inquiryContext }: ContactFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [topic, setTopic] = useState(0);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<Status>(null);

  const clearError = (field: FieldName) => {
    if (errors[field]) setErrors((now) => ({ ...now, [field]: undefined }));
    if (status) setStatus(null);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? '').trim();

    const found = validate(value('name'), value('email'), value('message'));
    setErrors(found);
    setStatus(null);
    const firstInvalid = (['name', 'email', 'message'] as const).find((field) => found[field]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setSending(true);
    const messageBody = appendFormExtras(value('message'), {
      topic: inquiryContext ?? CONTACT_TOPICS[topic][0],
      phone: value('phone'),
      website: value('website'),
    });
    try {
      const result = await submitContactForm(
        buildContactFormPayload({ ...splitFullName(value('name')), messageBody, senderEmail: value('email') })
      );
      if (result.ok) {
        formRef.current?.reset();
        setStatus({ kind: 'success', message: 'Thank you for your message! We will get back to you soon.' });
      } else {
        setStatus({ kind: 'error', message: result.message });
      }
    } catch {
      setStatus({ kind: 'error', message: 'Failed to send message. Please try again or email us directly.' });
    } finally {
      setSending(false);
    }
  };

  const invalid = (field: FieldName) => ({
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': `contact-${field}-error`,
    onInput: () => clearError(field),
    readOnly: sending,
  });
  const errorLine = (field: FieldName) => (
    <p id={`contact-${field}-error`} className="gv-field-error" role="alert">{errors[field]}</p>
  );

  return (
    <form ref={formRef} className="gv-form" onSubmit={handleSubmit} noValidate>
      {!inquiryContext && (
        <fieldset>
          <legend>What can we help with?</legend>
          <div className="gv-topics">
            {CONTACT_TOPICS.map(([label], i) => (
              <button key={label} type="button" aria-pressed={i === topic} onClick={() => setTopic(i)}>{label}</button>
            ))}
          </div>
        </fieldset>
      )}
      <div className="gv-fields">
        <div>
          <label htmlFor="contact-name">Your name *</label>
          <input id="contact-name" name="name" className="gv-input" autoComplete="name" {...invalid('name')} />
          {errorLine('name')}
        </div>
        <div>
          <label htmlFor="contact-email">Email address *</label>
          <input id="contact-email" name="email" type="email" className="gv-input" autoComplete="email" {...invalid('email')} />
          {errorLine('email')}
        </div>
        <div>
          <label htmlFor="contact-phone">Phone number</label>
          <input id="contact-phone" name="phone" type="tel" className="gv-input" autoComplete="tel" readOnly={sending} />
        </div>
        <div>
          <label htmlFor="contact-website">Website</label>
          <input id="contact-website" name="website" className="gv-input" autoComplete="url" readOnly={sending} />
        </div>
      </div>
      <div>
        <label htmlFor="contact-message">Your message *</label>
        <textarea id="contact-message" name="message" rows={5} className="gv-input" placeholder={inquiryContext ? 'How can we help?' : CONTACT_TOPICS[topic][1]} {...invalid('message')} />
        {errorLine('message')}
      </div>
      {status && <p className={`gv-status gv-status--${status.kind}`} role="status">{status.message}</p>}
      <button type="submit" className="gv-btn gv-btn--primary" disabled={sending}>{sending ? 'Sending…' : 'Send message'}</button>
    </form>
  );
}
