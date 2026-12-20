import { useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Send,
} from 'lucide-react';
import {
  EDUCATION_HISTORY,
  NAV_ITEMS,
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

interface FooterConnectProps {
  locale: Locale;
  onCopyEmail: () => void;
  onOpenRecruiterMode: () => void;
  onNotify: (title: string, description: string, tone: ToastTone) => void;
}

type SubmitState = 'idle' | 'submitting' | 'sent' | 'mailto' | 'error';

export function FooterConnect({
  locale,
  onCopyEmail,
  onOpenRecruiterMode,
  onNotify,
}: FooterConnectProps) {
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
          ? 'Draft pesan disalin'
          : 'Message draft copied'
        : id
          ? 'Gagal menyalin draft'
          : 'Could not copy draft',
      ok
        ? id
          ? `Tempelkan ke email untuk ${PORTFOLIO_LINKS.email}.`
          : `Paste it into an email to ${PORTFOLIO_LINKS.email}.`
        : id
          ? 'Salin teks secara manual dari kolom pesan.'
          : 'Copy the text manually from the message field.',
      ok ? 'success' : 'error'
    );
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Anti-spam honeypot: silently ignore automated bot fills.
    if (honeypot.trim().length > 0) {
      setSubmitState('sent');
      setFeedback(
        id ? 'Terima kasih, pesan telah diterima.' : 'Thank you, your message has been received.'
      );
      setValues({ name: '', email: '', message: '' });
      setHoneypot('');
      return;
    }

    const validation = validateContactForm(values, locale);
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      const msg = id
        ? 'Periksa kolom yang ditandai sebelum mengirim.'
        : 'Check the highlighted fields before sending.';
      setSubmitState('error');
      setFeedback(msg);
      if (validation.name) nameInputRef.current?.focus();
      else if (validation.email) emailInputRef.current?.focus();
      else if (validation.message) messageInputRef.current?.focus();
      return;
    }

    if (!hasEndpoint) {
      window.location.href = buildMailtoHref();
      const info = id
        ? 'Aplikasi email dibuka dengan pesanmu. Tekan kirim dari sana, atau salin draft jika tidak terbuka.'
        : 'Your email app opened with the message. Press send there, or copy the draft if it did not open.';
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

      const okMsg = id
        ? 'Pesan terkirim. Haikal akan membalas lewat email yang kamu isi.'
        : 'Message sent. Haikal will reply to the email you entered.';
      setSubmitState('sent');
      setFeedback(okMsg);
      setValues({ name: '', email: '', message: '' });
      onNotify(id ? 'Pesan terkirim' : 'Message sent', okMsg, 'success');
    } catch {
      const errMsg = id
        ? `Pesan gagal terkirim. Kirim langsung ke ${PORTFOLIO_LINKS.email} atau coba lagi.`
        : `The message could not be sent. Email ${PORTFOLIO_LINKS.email} directly or try again.`;
      setSubmitState('error');
      setFeedback(errMsg);
      onNotify(id ? 'Pesan gagal terkirim' : 'Message failed', errMsg, 'error');
    } finally {
      window.clearTimeout(timeoutId);
    }
  };

  const fieldLabel =
    'block font-medium text-[10.5px] uppercase tracking-[0.2em] text-[#B6ADA0]';
  const fieldBase =
    'mt-2 block w-full border bg-[#0B0907] px-3.5 py-2.5 text-sm text-[#F5F0E6] placeholder:text-[#857B6E] transition-colors';
  const fieldState = (hasError: boolean) =>
    hasError
      ? 'border-[#E58A82]'
      : 'border-[rgba(245,240,230,0.16)] focus:border-[#D4AF6E]';
  const errorText = 'mt-1.5 flex items-center gap-1.5 text-xs text-[#E58A82]';

  return (
    <footer
      id="connect"
      aria-labelledby="connect-heading"
      className="relative border-t border-[rgba(245,240,230,0.1)] bg-[#0B0907] text-[#F5F0E6]"
    >
      {/* Contact Chamber Band */}
      <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 sm:py-24 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Serif Availability Headline & Actions */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-medium text-[10.5px] uppercase tracking-[0.26em] text-[#D4AF6E]">
                / {id ? 'Terbuka Untuk Peluang 2026' : 'Open For Roles 2026'}
              </p>

              <h2
                id="connect-heading"
                className="mt-3 text-[clamp(2rem,3.6vw,2.95rem)] font-bold tracking-[-0.03em] leading-[1.08] text-[#F5F0E6]"
              >
                {id
                  ? 'Mari membangun produk yang presisi dan bermakna.'
                  : 'Let us build something precise and enduring.'}
              </h2>

              <p className="mt-4 max-w-[42ch] text-pretty text-[14px] leading-[1.7] text-[#B6ADA0]">
                {PROFILE.availability[locale]}
              </p>

              <p className="mt-5 font-medium text-xs tracking-[0.06em] text-[#E5C890]">
                {PORTFOLIO_LINKS.email} · {PORTFOLIO_LINKS.phoneDisplay}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2.5">
              <a
                href={PORTFOLIO_LINKS.cvPdf}
                download="CV_Muhammad_Haikal_Fadhil_Imani.pdf"
                className="btn-ghost-editorial inline-flex min-h-[44px] items-center gap-2 border-[#D4AF6E]/65 px-5 py-2.5 font-medium text-[11px] uppercase tracking-[0.18em]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{id ? 'Unduh CV' : 'Download CV'}</span>
              </a>

              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex min-h-[44px] items-center gap-2 border border-[rgba(245,240,230,0.18)] px-4 py-2.5 font-medium text-[11px] uppercase tracking-[0.16em] text-[#F5F0E6] transition-colors hover:border-[#D4AF6E] hover:text-[#E5C890]"
              >
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{id ? 'Salin Email' : 'Copy Email'}</span>
              </button>

              <button
                type="button"
                onClick={onOpenRecruiterMode}
                className="inline-flex min-h-[44px] items-center gap-2 border border-[rgba(245,240,230,0.18)] px-4 py-2.5 font-medium text-[11px] uppercase tracking-[0.16em] text-[#B6ADA0] transition-colors hover:border-[#F5F0E6]/50 hover:text-[#F5F0E6]"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{id ? 'CV Ringkas' : 'Quick CV'}</span>
              </button>
            </div>
          </div>

          {/* Right: Dark Minimalist Contact Form */}
          <div className="border border-[rgba(245,240,230,0.14)] bg-[#110E0B] p-6 sm:p-8 lg:col-span-7">
            <h3 className="text-xl font-bold tracking-[-0.02em] text-[#F5F0E6]">
              {id ? 'Kirim Pesan Langsung' : 'Send a Direct Message'}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#B6ADA0]">
              {hasEndpoint
                ? id
                  ? 'Pesan dikirim langsung ke kotak masuk Haikal.'
                  : 'Your message goes straight to Haikal.'
                : id
                  ? 'Tombol kirim membuka aplikasi emailmu dengan pesan yang sudah terisi.'
                  : 'The send button opens your email app with the message prefilled.'}
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              {/* Honeypot anti-spam field */}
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
                  <label htmlFor="contact-name" className={fieldLabel}>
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
                    className={`${fieldBase} min-h-[44px] ${fieldState(Boolean(errors.name))}`}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className={errorText}>
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className={fieldLabel}>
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
                    className={`${fieldBase} min-h-[44px] ${fieldState(Boolean(errors.email))}`}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className={errorText}>
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className={fieldLabel}>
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
                      ? 'Tulis posisi, perusahaan, dan waktu yang cocok untuk berdiskusi.'
                      : 'Share the role, company, and a good time to connect.'
                  }
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`${fieldBase} leading-relaxed ${fieldState(Boolean(errors.message))}`}
                />
                {errors.message && (
                  <p id="contact-message-error" className={errorText}>
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={submitState === 'submitting'}
                  className="btn-ghost-editorial inline-flex min-h-[44px] items-center gap-2 border-[#D4AF6E]/70 px-5 py-2.5 font-medium text-[11px] uppercase tracking-[0.18em] disabled:opacity-55"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {submitState === 'submitting'
                      ? id
                        ? 'Mengirim…'
                        : 'Sending…'
                      : hasEndpoint
                        ? id
                          ? 'Kirim Pesan'
                          : 'Send Message'
                        : id
                          ? 'Kirim Lewat Email App'
                          : 'Send via Email App'}
                  </span>
                </button>

                {submitState === 'mailto' && (
                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex min-h-[44px] items-center gap-2 border border-[rgba(245,240,230,0.18)] px-4 py-2 font-medium text-[11px] uppercase tracking-[0.16em] text-[#F5F0E6] transition-colors hover:border-[#D4AF6E] hover:text-[#E5C890]"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{id ? 'Salin Draft' : 'Copy Draft'}</span>
                  </button>
                )}
              </div>

              {submitState === 'sent' && (
                <p
                  role="status"
                  className="flex items-start gap-2 border border-[#D4AF6E]/40 bg-[#181410] p-3 text-xs leading-relaxed text-[#F5F0E6]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF6E]" aria-hidden="true" />
                  <span>{feedback}</span>
                </p>
              )}
              {submitState === 'mailto' && (
                <p
                  role="status"
                  className="border border-[rgba(245,240,230,0.16)] bg-[#181410] p-3 text-xs leading-relaxed text-[#B6ADA0]"
                >
                  {feedback}
                </p>
              )}
              {submitState === 'error' && feedback && (
                <p
                  role="alert"
                  className="flex items-start gap-2 border border-[#E58A82]/45 bg-[#1B1214] p-3 text-xs leading-relaxed text-[#E58A82]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{feedback}</span>
                </p>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Brand Identity Bar */}
      <div className="border-t border-[rgba(245,240,230,0.1)] bg-[#110E0B] py-12">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-4">
            <BrandMark size={44} className="text-[#F5F0E6]" />
            <p className="mt-4 text-lg font-bold tracking-[-0.015em] text-[#F5F0E6]">
              {PROFILE.fullName}
            </p>
            <p className="mt-1 font-medium text-[11px] uppercase tracking-[0.14em] text-[#B6ADA0]">
              {PROFILE.location}
            </p>
          </div>

          <div className="lg:col-span-4">
            <p className="font-medium text-[10.5px] uppercase tracking-[0.22em] text-[#D4AF6E]">
              {id ? 'Pendidikan & Status' : 'Campus & Status'}
            </p>
            <div className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#B6ADA0]">
              <p className="font-medium text-[#F5F0E6]">{EDUCATION_HISTORY[0].institution}</p>
              <p>
                {EDUCATION_HISTORY[0].program[locale]} ({EDUCATION_HISTORY[0].period[locale]})
              </p>
              <p>{PROFILE.openRoles[locale]} · Hybrid, Remote & On-Site</p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <p className="font-medium text-[10.5px] uppercase tracking-[0.22em] text-[#D4AF6E]">
              {id ? 'Navigasi' : 'Directory'}
            </p>
            <ul className="mt-2 flex flex-col">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      scrollToSection(item.id);
                    }}
                    className="inline-flex min-h-[40px] items-center font-medium text-[11px] uppercase tracking-[0.14em] text-[#B6ADA0] transition-colors hover:text-[#F5F0E6]"
                  >
                    {item.label[locale]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="font-medium text-[10.5px] uppercase tracking-[0.22em] text-[#D4AF6E]">
              Socials
            </p>
            <ul className="mt-2 flex flex-col" translate="no">
              <li>
                <a
                  href={`mailto:${PORTFOLIO_LINKS.email}`}
                  className="inline-flex min-h-[40px] items-center gap-1 font-medium text-[11px] uppercase tracking-[0.14em] text-[#B6ADA0] transition-colors hover:text-[#F5F0E6]"
                >
                  <span>Email</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={PORTFOLIO_LINKS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1 font-medium text-[11px] uppercase tracking-[0.14em] text-[#B6ADA0] transition-colors hover:text-[#F5F0E6]"
                >
                  <span>WhatsApp</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={PORTFOLIO_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1 font-medium text-[11px] uppercase tracking-[0.14em] text-[#B6ADA0] transition-colors hover:text-[#F5F0E6]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={PORTFOLIO_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1 font-medium text-[11px] uppercase tracking-[0.14em] text-[#B6ADA0] transition-colors hover:text-[#F5F0E6]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-8 flex max-w-[1440px] flex-wrap items-center justify-between gap-4 border-t border-[rgba(245,240,230,0.1)] px-4 pt-6 sm:px-6 lg:px-10">
          <p className="font-medium text-[11px] tracking-[0.1em] text-[#857B6E]">
            © 2026 {PROFILE.fullName}
          </p>
          <button
            type="button"
            onClick={() => scrollToSection('hero')}
            className="inline-flex min-h-[44px] items-center gap-2 font-medium text-[11px] uppercase tracking-[0.18em] text-[#B6ADA0] transition-colors hover:text-[#D4AF6E]"
          >
            <span>{id ? 'Kembali ke Atas' : 'Back to Top'}</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
