import { describe, expect, it } from 'vitest';
import { validateContactForm } from './contactValidation';

describe('validateContactForm', () => {
  it('returns no errors for valid inputs', () => {
    expect(
      validateContactForm({
        name: 'Recruiter Name',
        email: 'recruiter@example.com',
        message: 'Interested in discussing a software engineer internship.',
      })
    ).toEqual({});
  });

  it('flags short name, invalid email, and short message', () => {
    const errors = validateContactForm({
      name: 'A',
      email: 'not-an-email',
      message: 'Hi',
    });
    expect(errors.name).toBeTruthy();
    expect(errors.email).toBeTruthy();
    expect(errors.message).toBeTruthy();
  });
});
