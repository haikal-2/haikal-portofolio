import { describe, expect, it } from 'vitest';
import { validateContactForm } from './contactValidation';

describe('validateContactForm', () => {
  it('returns field-specific errors for empty submissions', () => {
    const errors = validateContactForm({ name: '', email: '', message: '' }, 'id');
    expect(errors.name).toBeTruthy();
    expect(errors.email).toBeTruthy();
    expect(errors.message).toBeTruthy();
  });

  it('rejects malformed email addresses and overly short messages', () => {
    const errors = validateContactForm(
      { name: 'Raka', email: 'not-an-email', message: 'Halo' },
      'en'
    );
    expect(errors.name).toBeUndefined();
    expect(errors.email).toBeTruthy();
    expect(errors.message).toBeTruthy();
  });

  it('passes valid form inputs with zero errors', () => {
    const errors = validateContactForm(
      {
        name: 'Alya Pratama',
        email: 'alya@company.id',
        message: 'Diskusi posisi Frontend Engineer untuk tim produk kami.',
      },
      'id'
    );
    expect(Object.keys(errors)).toHaveLength(0);
  });
});
