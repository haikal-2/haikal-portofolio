'use client';

import { useRef, useState, type FormEvent } from 'react';
import { AlertCircle, Check } from 'lucide-react';
import { CONTACT_FORM_ENDPOINT, PORTFOLIO_LINKS, isSafeExternalEndpoint } from '@/data/portfolio';
import {
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '@/utils/contactValidation';
import { copyTextWithFallback } from '@/utils/clipboard';

type SubmitState = 'idle' | 'submitting' | 'sent' | 'mailto' | 'error';

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>({ name: '', email: '', message: '' });
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [feedback, setFeedback] = useState('');

  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);

  const hasEndpoint = isSafeExternalEndpoint(CONTACT_FORM_ENDPOINT);

  const onChange = (field: keyof ContactFormValues, next: string) => {
    setValues((prev) => ({ ...prev, [field]: next }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (submitState === 'error' || submitState === 'mailto') setSubmitState('idle');
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`Portfolio inquiry from ${values.name.trim() || 'visitor'}`);
    const body = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
    );
    return `mailto:${PORTFOLIO_LINKS.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyDraft = async () => {
    const draft = `To: ${PORTFOLIO_LINKS.email}\nFrom: ${values.name} <${values.email}>\n\n${values.message}`;
    const ok = await copyTextWithFallback(draft);
    setFeedback(
      ok
        ? `Draft copied. Paste it into an email to ${PORTFOLIO_LINKS.email}.`
        : 'Could not copy automatically. Please copy your message manually.'
    );
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (honeypot.trim().length > 0) {
      setSubmitState('sent');
      setFeedback('Message received.');
      setValues({ name: '', email: '', message: '' });
      setHoneypot('');
      return;
    }

    const validation = validateContactForm(values);
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      setSubmitState('error');
      setFeedback('Please check the highlighted fields.');
      if (validation.name) nameRef.current?.focus();
      else if (validation.email) emailRef.current?.focus();
      else if (validation.message) messageRef.current?.focus();
      return;
    }

    if (!hasEndpoint) {
      setSubmitState('mailto');
      setFeedback(
        'No server form endpoint is configured. Opening your email client with this draft.'
      );
      window.location.href = buildMailtoHref();
      return;
    }

    setSubmitState('submitting');
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 10000);

    try {
      const response = await fetch(CONTACT_FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setSubmitState('sent');
      setFeedback('Thank you. Your message has been sent.');
      setValues({ name: '', email: '', message: '' });
    } catch {
      setSubmitState('error');
      setFeedback(
        `Could not reach the form endpoint. Email ${PORTFOLIO_LINKS.email} directly or copy the draft below.`
      );
    } finally {
      window.clearTimeout(timer);
    }
  };

  const inputBase =
    'mt-1.5 block w-full rounded-md border bg-surface-elevated px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-tertiary transition-colors';
  const inputBorder = (hasErr: boolean) =>
    hasErr ? 'border-danger' : 'border-line-strong focus:border-accent';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-ink">
            Name
          </label>
          <input
            ref={nameRef}
            id="contact-name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(e) => onChange('name', e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            placeholder="Your name"
            className={`${inputBase} ${inputBorder(Boolean(errors.name))}`}
          />
          {errors.name && (
            <p
              id="contact-name-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs text-danger"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-ink">
            Email
          </label>
          <input
            ref={emailRef}
            id="contact-email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => onChange('email', e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            placeholder="you@company.com"
            className={`${inputBase} ${inputBorder(Boolean(errors.email))}`}
          />
          {errors.email && (
            <p
              id="contact-email-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs text-danger"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-ink">
          Message
        </label>
        <textarea
          ref={messageRef}
          id="contact-message"
          rows={4}
          value={values.message}
          onChange={(e) => onChange('message', e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          placeholder="Briefly share the role, team, or project you'd like to discuss."
          className={`${inputBase} resize-y ${inputBorder(Boolean(errors.message))}`}
        />
        {errors.message && (
          <p
            id="contact-message-error"
            role="alert"
            className="mt-1.5 flex items-center gap-1.5 text-xs text-danger"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-1">
        <button
          type="submit"
          disabled={submitState === 'submitting'}
          className="inline-flex min-h-[44px] items-center rounded-md bg-ink px-6 text-sm font-semibold text-bg transition-colors hover:bg-accent hover:text-accent-ink disabled:opacity-60"
        >
          {submitState === 'submitting'
            ? 'Sending...'
            : hasEndpoint
              ? 'Send message'
              : 'Open email draft'}
        </button>

        {(submitState === 'mailto' || submitState === 'error') && (
          <button
            type="button"
            onClick={handleCopyDraft}
            className="inline-flex min-h-[40px] items-center text-sm font-medium text-ink-secondary underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink"
          >
            Copy draft
          </button>
        )}
      </div>

      {feedback && (
        <p
          role="status"
          aria-live="polite"
          className={`flex items-start gap-2 text-sm ${
            submitState === 'sent'
              ? 'text-accent'
              : submitState === 'error'
                ? 'text-danger'
                : 'text-ink-secondary'
          }`}
        >
          {submitState === 'sent' && (
            <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          )}
          <span>{feedback}</span>
        </p>
      )}
    </form>
  );
}
