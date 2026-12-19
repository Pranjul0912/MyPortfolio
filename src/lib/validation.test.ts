import test from 'node:test';
import assert from 'node:assert/strict';
import { validateContactForm, buildMailtoHref } from './validation';

test('validateContactForm rejects empty payload with specific field errors', () => {
  const result = validateContactForm({});
  assert.equal(result.valid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.email);
  assert.ok(result.errors.subject);
  assert.ok(result.errors.message);
});

test('validateContactForm rejects invalid email format', () => {
  const result = validateContactForm({
    fullName: 'Aarav Sharma',
    email: 'invalid-email',
    subject: 'Project collaboration',
    message: 'Hi Pranjul, would love to discuss your FindIt system.',
  });
  assert.equal(result.valid, false);
  assert.equal(result.errors.email, 'Please enter a valid email address.');
  assert.equal(result.errors.fullName, undefined);
});

test('validateContactForm trims and sanitizes valid submissions', () => {
  const result = validateContactForm({
    fullName: '  Riya Verma \r\n',
    email: ' riya@example.com ',
    subject: ' Internship inquiry ',
    message: '  Hello Pranjul, I checked out PeerGear and would like to connect.  ',
  });
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
  assert.equal(result.sanitized.fullName, 'Riya Verma');
  assert.equal(result.sanitized.email, 'riya@example.com');
  assert.equal(result.sanitized.subject, 'Internship inquiry');
});

test('buildMailtoHref formats recipient, subject, and body cleanly', () => {
  const href = buildMailtoHref('pranjulgupta0912@gmail.com', {
    fullName: 'Riya Verma',
    email: 'riya@example.com',
    subject: 'Hello',
    message: 'Checking in about Saathi.',
  });
  assert.ok(href.startsWith('mailto:pranjulgupta0912@gmail.com?'));
  assert.ok(href.includes('subject=Hello'));
  assert.ok(href.includes('Saathi'));
});
