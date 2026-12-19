export interface ContactPayload {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactPayload, string>>;
  sanitized: ContactPayload;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function sanitizeSingleLine(value: unknown): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n]+/g, ' ').trim();
}

export function sanitizeMultiLine(value: unknown): string {
  if (typeof value !== 'string') return '';
  return value.trim();
}

export function validateContactForm(input: Partial<Record<keyof ContactPayload, unknown>>): ContactValidationResult {
  const sanitized: ContactPayload = {
    fullName: sanitizeSingleLine(input.fullName),
    email: sanitizeSingleLine(input.email),
    subject: sanitizeSingleLine(input.subject),
    message: sanitizeMultiLine(input.message),
  };

  const errors: Partial<Record<keyof ContactPayload, string>> = {};

  if (!sanitized.fullName) {
    errors.fullName = 'Please enter your full name.';
  } else if (sanitized.fullName.length < 2) {
    errors.fullName = 'Name must be at least 2 characters long.';
  } else if (sanitized.fullName.length > 100) {
    errors.fullName = 'Name must be 100 characters or fewer.';
  }

  if (!sanitized.email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(sanitized.email) || sanitized.email.length > 160) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!sanitized.subject) {
    errors.subject = 'Please enter a subject.';
  } else if (sanitized.subject.length < 3) {
    errors.subject = 'Subject must be at least 3 characters long.';
  } else if (sanitized.subject.length > 150) {
    errors.subject = 'Subject must be 150 characters or fewer.';
  }

  if (!sanitized.message) {
    errors.message = 'Please enter a message.';
  } else if (sanitized.message.length < 10) {
    errors.message = 'Message should be at least 10 characters long.';
  } else if (sanitized.message.length > 3000) {
    errors.message = 'Message must be 3000 characters or fewer.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized,
  };
}

export function buildMailtoHref(recipientEmail: string, payload: Partial<ContactPayload>): string {
  const cleanRecipient = sanitizeSingleLine(recipientEmail);
  const subject = sanitizeSingleLine(payload.subject || 'Portfolio Inquiry');
  const namePart = sanitizeSingleLine(payload.fullName);
  const emailPart = sanitizeSingleLine(payload.email);
  const bodyLines = [
    payload.message ? sanitizeMultiLine(payload.message) : '',
    '',
    namePart ? `From: ${namePart}` : '',
    emailPart ? `Reply-To: ${emailPart}` : '',
  ]
    .filter((line, idx, arr) => line !== '' || (idx > 0 && arr[idx - 1] !== ''))
    .join('\n');

  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (bodyLines) params.set('body', bodyLines);

  return `mailto:${cleanRecipient}?${params.toString()}`;
}
