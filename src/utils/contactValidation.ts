import type { Locale } from '../data/portfolio';

export interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(
  values: ContactFormValues,
  locale: Locale
): ContactFormErrors {
  const errors: ContactFormErrors = {};

  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (name.length < 2) {
    errors.name =
      locale === 'id'
        ? 'Masukkan nama minimal 2 karakter.'
        : 'Enter your name (at least 2 characters).';
  }

  if (!EMAIL_PATTERN.test(email)) {
    errors.email =
      locale === 'id'
        ? 'Masukkan alamat email yang valid.'
        : 'Enter a valid email address.';
  }

  if (message.length < 10) {
    errors.message =
      locale === 'id'
        ? 'Tulis pesan minimal 10 karakter agar konteksnya jelas.'
        : 'Write at least 10 characters so your inquiry is clear.';
  }

  return errors;
}
