import { useRef, useState, type FormEvent } from 'react';
import { AlertCircle, Check } from 'lucide-react';
import {
  PORTFOLIO_LINKS,
  PROFILE,
  isSafeExternalEndpoint,
  type Locale,
} from '../data/portfolio';
import {
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/contactValidation';
import { copyTextWithFallback } from '../utils/clipboard';
import { scrollToSection } from '../components/layout/SmoothScroll';
import { BrandMark } from '../components/ui/BrandMark';
import type { ToastTone } from '../components/ui/Toast';

interface FooterContactProps {
  locale: Locale;
  onCopyEmail: () => void;
  onNotify: (title: string, description: string, tone: ToastTone) => void;
}

type SubmitState = 'idle' | 'submitting' | 'sent' | 'mailto' | 'error';

export function FooterContact({ locale, onCopyEmail, onNotify }: FooterContactProps) {
  const [values, setValues] = useState<ContactFormValues>({ name: '', email: '', message: '' });
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [feedback, setFeedback] = useState('');

  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const emailInputRef = useRef<HTMLInputElement | null>(null);
  const messageInputRef = useRef<HTMLTextAreaElement | null>(null);

  const hasEndpoint = isSafeExternalEndpoint(PORTFOLIO_LINKS.contactFormEndpoint);
  const id = locale === 'id';

  const handleFieldChange = (field: keyof ContactFormValues, next: string) => {
    setValues((prev) => ({ ...prev, [field]: next }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (submitState === 'error' || submitState === 'mailto') setSubmitState('idle');
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`Pesan dari ${values.name.trim() || 'pengunjung portofolio'}`);
    const body = encodeURIComponent(
      `Nama: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
    );
    return `mailto:${PORTFOLIO_LINKS.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyDraft = async () => {
    const draft = `Kepada: ${PORTFOLIO_LINKS.email}\nDari: ${values.name} <${values.email}>\n\n${values.message}`;
    const ok = await copyTextWithFallback(draft);
    onNotify(
      ok
        ? id
          ? 'Draft disalin'
          : 'Draft copied'
        : id
          ? 'Gagal menyalin draft'
          : 'Copy failed',
      ok
        ? id
          ? `Tempelkan ke email untuk ${PORTFOLIO_LINKS.email}.`
          : `Paste into an email to ${PORTFOLIO_LINKS.email}.`
        : id
          ? 'Salin teks secara manual dari kolom pesan.'
          : 'Copy the message manually.',
      ok ? 'success' : 'error'
    );
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (honeypot.trim().length > 0) {
      setSubmitState('sent');
      setFeedback(id ? 'Pesan diterima.' : 'Message received.');
      setValues({ name: '', email: '', message: '' });
      setHoneypot('');
      return;
    }

    const validation = validateContactForm(values, locale);
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      setSubmitState('error');
      setFeedback(
        id ? 'Periksa kembali kolom yang ditandai.' : 'Please check the highlighted fields.'
      );
      if (validation.name) nameInputRef.current?.focus();
      else if (validation.email) emailInputRef.current?.focus();
      else if (validation.message) messageInputRef.current?.focus();
      return;
    }

    if (!hasEndpoint) {
      window.location.href = buildMailtoHref();
      const info = id
        ? 'Aplikasi email dibuka dengan pesan terisi. Jika tidak terbuka, salin draft di samping.'
        : 'Your email app opened with the message filled in. Copy the draft if it did not open.';
      setSubmitState('mailto');
      setFeedback(info);
      onNotify(id ? 'Aplikasi email dibuka' : 'Email app opened', info, 'info');
      return;
    }

    setSubmitState('submitting');
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 10000);

    try {
      const response = await fetch(PORTFOLIO_LINKS.contactFormEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
        }),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const okMsg = id ? 'Pesan terkirim. Terima kasih.' : 'Message sent. Thank you.';
      setSubmitState('sent');
      setFeedback(okMsg);
      setValues({ name: '', email: '', message: '' });
      onNotify(id ? 'Pesan terkirim' : 'Message sent', okMsg, 'success');
    } catch {
      const errMsg = id
        ? `Gagal mengirim. Email langsung ke ${PORTFOLIO_LINKS.email}.`
        : `Could not send. Email ${PORTFOLIO_LINKS.email} directly.`;
      setSubmitState('error');
      setFeedback(errMsg);
      onNotify(id ? 'Gagal mengirim' : 'Send failed', errMsg, 'error');
    } finally {
      window.clearTimeout(timeoutId);
    }
  };

  const inputBase =
    'mt-1.5 block w-full rounded-md border bg-[#100F0E] px-3.5 py-2.5 text-sm text-[#F4F1EC] placeholder:text-[#9E978D] transition-colors';
  const inputState = (hasError: boolean) =>
    hasError
      ? 'border-[#E58A82]'
      : 'border-[rgba(244,241,236,0.14)] focus:border-[#C9A96E]';

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[rgba(244,241,236,0.08)] bg-[#171513] text-[#F4F1EC]"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2
              id="contact-heading"
              className="text-3xl font-bold tracking-[-0.03em] text-[#F4F1EC] sm:text-4xl"
            >
              {id ? 'Hubungi saya' : 'Get in touch'}
            </h2>
            <p className="mt-4 max-w-[42ch] text-pretty text-base leading-[1.7] text-[#B0AAA0]">
              {PROFILE.availability[locale]}
            </p>

            <div className="mt-8 space-y-3 text-sm">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PORTFOLIO_LINKS.email}`}
                  className="font-medium text-[#F4F1EC] underline decoration-[rgba(244,241,236,0.3)] underline-offset-4 transition-colors hover:text-[#C9A96E]"
                >
                  {PORTFOLIO_LINKS.email}
                </a>
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="min-h-[36px] text-xs text-[#9E978D] transition-colors hover:text-[#F4F1EC]"
                >
                  {id ? 'Salin' : 'Copy'}
                </button>
              </div>
              <p className="tabular-nums text-[#B0AAA0]">{PORTFOLIO_LINKS.phoneDisplay}</p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 text-sm font-medium text-[#B0AAA0]">
              <a
                href={PORTFOLIO_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center transition-colors hover:text-[#F4F1EC]"
              >
                GitHub
              </a>
              <a
                href={PORTFOLIO_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center transition-colors hover:text-[#F4F1EC]"
              >
                LinkedIn
              </a>
              <a
                href={PORTFOLIO_LINKS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center transition-colors hover:text-[#F4F1EC]"
              >
                WhatsApp
              </a>
              <a
                href={PORTFOLIO_LINKS.cvPdf}
                download="CV_Muhammad_Haikal_Fadhil_Imani.pdf"
                className="inline-flex min-h-[40px] items-center transition-colors hover:text-[#F4F1EC]"
              >
                CV (PDF)
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(event) => setHoneypot(event.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-[#F4F1EC]">
                    {id ? 'Nama' : 'Name'}
                  </label>
                  <input
                    ref={nameInputRef}
                    id="contact-name"
                    name="name"
                    type="text"
                    maxLength={100}
                    autoComplete="name"
                    value={values.name}
                    onChange={(event) => handleFieldChange('name', event.target.value)}
                    placeholder={id ? 'Nama Anda' : 'Your Name'}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={`${inputBase} min-h-[46px] ${inputState(Boolean(errors.name))}`}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E58A82]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-[#F4F1EC]">
                    Email
                  </label>
                  <input
                    ref={emailInputRef}
                    id="contact-email"
                    name="email"
                    type="email"
                    maxLength={150}
                    autoComplete="email"
                    value={values.email}
                    onChange={(event) => handleFieldChange('email', event.target.value)}
                    placeholder="email@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={`${inputBase} min-h-[46px] ${inputState(Boolean(errors.email))}`}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E58A82]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-[#F4F1EC]">
                  {id ? 'Pesan' : 'Message'}
                </label>
                <textarea
                  ref={messageInputRef}
                  id="contact-message"
                  name="message"
                  rows={4}
                  maxLength={2000}
                  value={values.message}
                  onChange={(event) => handleFieldChange('message', event.target.value)}
                  placeholder={
                    id
                      ? 'Ceritakan singkat posisi atau proyek yang ingin didiskusikan.'
                      : 'Tell me briefly about the role or project.'
                  }
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`${inputBase} leading-relaxed ${inputState(Boolean(errors.message))}`}
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E58A82]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="submit"
                  disabled={submitState === 'submitting'}
                  className="inline-flex min-h-[46px] items-center rounded-md bg-[#F4F1EC] px-6 text-sm font-semibold text-[#100F0E] transition-colors hover:bg-[#C9A96E] disabled:opacity-55"
                >
                  {submitState === 'submitting'
                    ? id
                      ? 'Mengirim...'
                      : 'Sending...'
                    : hasEndpoint
                      ? id
                        ? 'Kirim pesan'
                        : 'Send message'
                      : id
                        ? 'Kirim lewat email'
                        : 'Send via email'}
                </button>

                {submitState === 'mailto' && (
                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#B0AAA0] underline underline-offset-4 hover:text-[#F4F1EC]"
                  >
                    {id ? 'Salin draft' : 'Copy draft'}
                  </button>
                )}
              </div>

              {submitState === 'sent' && (
                <p role="status" className="flex items-center gap-2 text-sm text-[#C9A96E]">
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{feedback}</span>
                </p>
              )}
              {submitState === 'mailto' && (
                <p role="status" className="text-sm text-[#B0AAA0]">
                  {feedback}
                </p>
              )}
              {submitState === 'error' && feedback && (
                <p role="alert" className="flex items-center gap-2 text-sm text-[#E58A82]">
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{feedback}</span>
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Minimal single-row footer */}
        <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(244,241,236,0.1)] pt-8 text-sm text-[#9E978D]">
          <div className="flex items-center gap-2.5">
            <BrandMark size={20} className="text-[#F4F1EC]" />
            <span>© 2026 {PROFILE.fullName}</span>
          </div>
          <button
            type="button"
            onClick={() => scrollToSection('hero')}
            className="min-h-[40px] transition-colors hover:text-[#F4F1EC]"
          >
            {id ? 'Kembali ke atas' : 'Back to top'}
          </button>
        </div>
      </div>
    </footer>
  );
}
