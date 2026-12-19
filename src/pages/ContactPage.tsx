import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { profile } from '../data/profile';
import {
  buildMailtoHref,
  validateContactForm,
  type ContactPayload,
} from '../lib/validation';
import { copyTextToClipboard } from '../lib/clipboard';

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success'; message: string }
  | { status: 'unconfigured'; message: string; mailtoHref: string }
  | { status: 'error'; message: string; mailtoHref: string };

export function ContactPage() {
  const [form, setForm] = useState<ContactPayload>({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof ContactPayload, string>>>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = async () => {
    const copied = await copyTextToClipboard(profile.email);
    if (copied) {
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    } else {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleFieldChange = (field: keyof ContactPayload, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validation = validateContactForm(form);
    if (!validation.valid) {
      setFieldErrors(validation.errors);
      setSubmitState({ status: 'idle' });
      return;
    }

    setFieldErrors({});
    setSubmitState({ status: 'submitting' });

    const mailtoHref = buildMailtoHref(profile.email, validation.sanitized);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validation.sanitized),
      });

      const data = await response.json().catch(() => null);

      if (response.ok && data?.delivered === true) {
        setSubmitState({
          status: 'success',
          message: data.message || 'Your message has been delivered successfully.',
        });
        setForm({ fullName: '', email: '', subject: '', message: '' });
        return;
      }

      if (data?.errors) {
        setFieldErrors(data.errors);
        setSubmitState({ status: 'idle' });
        return;
      }

      if (response.status === 503 || data?.configured === false) {
        setSubmitState({
          status: 'unconfigured',
          message:
            data?.message ||
            'Email delivery credentials are not configured on the server yet. Use your email client below to send directly.',
          mailtoHref,
        });
        return;
      }

      setSubmitState({
        status: 'error',
        message:
          data?.message ||
          'Could not deliver your message right now. You can send it directly via email below.',
        mailtoHref,
      });
    } catch {
      setSubmitState({
        status: 'error',
        message:
          'Network error while reaching the contact service. Use the direct email link below instead.',
        mailtoHref,
      });
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <header className="max-w-3xl">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#60A5FA]">
          Get in Touch
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
          Let&apos;s Connect
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
          Have an idea, opportunity or project in mind? I&apos;d be happy to connect and explore possibilities.
        </p>
      </header>

      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Direct Contact Channels */}
        <aside className="lg:col-span-5 space-y-4">
          <div className="rounded-xl border border-white/[0.08] bg-[#111117] p-6 space-y-5">
            <h2 className="text-lg font-semibold text-white">Direct Channels</h2>

            <div className="space-y-4 border-t border-white/[0.07] pt-5">
              <div className="rounded-lg border border-white/[0.06] bg-[#15151E] p-4 space-y-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-start gap-3.5 hover:opacity-90 transition-opacity"
                >
                  <Mail className="h-5 w-5 text-[#60A5FA] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs text-zinc-400">Email</p>
                    <p className="text-sm font-medium text-zinc-100 break-all mt-0.5">
                      {profile.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-center justify-between gap-2 border-t border-white/[0.06] pt-3">
                  <span className="text-[11px] text-zinc-400">Direct email address</span>
                  <button
                    type="button"
                    onClick={() => void handleCopyEmail()}
                    className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-white/[0.1] bg-[#1B1B26] px-2.5 py-1 text-xs font-medium text-zinc-200 hover:border-white/[0.22] hover:text-white transition-colors"
                  >
                    {emailCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        <span className="text-emerald-300">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <a
                href={profile.socials.github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3.5 rounded-lg border border-white/[0.06] bg-[#15151E] p-4 hover:border-white/[0.16] transition-colors"
              >
                <Github className="h-5 w-5 text-[#60A5FA] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-xs text-zinc-400">
                    GitHub{profile.socials.github.isPlaceholder ? ' (Editable Placeholder)' : ''}
                  </p>
                  <p className="text-sm font-medium text-zinc-100 break-all mt-0.5">
                    {profile.socials.github.handle}
                  </p>
                </div>
              </a>

              <a
                href={profile.socials.linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3.5 rounded-lg border border-white/[0.06] bg-[#15151E] p-4 hover:border-white/[0.16] transition-colors"
              >
                <Linkedin className="h-5 w-5 text-[#60A5FA] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-xs text-zinc-400">
                    LinkedIn{profile.socials.linkedin.isPlaceholder ? ' (Editable Placeholder)' : ''}
                  </p>
                  <p className="text-sm font-medium text-zinc-100 break-all mt-0.5">
                    {profile.socials.linkedin.handle}
                  </p>
                </div>
              </a>
            </div>
          </div>
        </aside>

        {/* Contact Form */}
        <section className="lg:col-span-7">
          <form
            noValidate
            onSubmit={handleSubmit}
            className="rounded-2xl border border-white/[0.08] bg-[#111117] p-6 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-fullName"
                  className="block text-sm font-medium text-zinc-200"
                >
                  Full Name
                </label>
                <input
                  id="contact-fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  required
                  value={form.fullName}
                  onChange={(e) => handleFieldChange('fullName', e.target.value)}
                  placeholder="Your full name"
                  aria-invalid={Boolean(fieldErrors.fullName)}
                  aria-describedby={fieldErrors.fullName ? 'error-fullName' : undefined}
                  className="mt-2 w-full min-h-[44px] rounded-lg border border-white/[0.1] bg-[#0B0B10] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-[#3B82F6] focus:outline-none"
                />
                {fieldErrors.fullName ? (
                  <p id="error-fullName" className="mt-1.5 text-xs text-rose-400">
                    {fieldErrors.fullName}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-zinc-200"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={form.email}
                  onChange={(e) => handleFieldChange('email', e.target.value)}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? 'error-email' : undefined}
                  className="mt-2 w-full min-h-[44px] rounded-lg border border-white/[0.1] bg-[#0B0B10] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-[#3B82F6] focus:outline-none"
                />
                {fieldErrors.email ? (
                  <p id="error-email" className="mt-1.5 text-xs text-rose-400">
                    {fieldErrors.email}
                  </p>
                ) : null}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-sm font-medium text-zinc-200"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={form.subject}
                onChange={(e) => handleFieldChange('subject', e.target.value)}
                placeholder="Project collaboration, opportunity, or inquiry"
                aria-invalid={Boolean(fieldErrors.subject)}
                aria-describedby={fieldErrors.subject ? 'error-subject' : undefined}
                className="mt-2 w-full min-h-[44px] rounded-lg border border-white/[0.1] bg-[#0B0B10] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-[#3B82F6] focus:outline-none"
              />
              {fieldErrors.subject ? (
                <p id="error-subject" className="mt-1.5 text-xs text-rose-400">
                  {fieldErrors.subject}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-sm font-medium text-zinc-200"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={(e) => handleFieldChange('message', e.target.value)}
                placeholder="Tell me about your idea, role, or project..."
                aria-invalid={Boolean(fieldErrors.message)}
                aria-describedby={fieldErrors.message ? 'error-message' : undefined}
                className="mt-2 w-full rounded-lg border border-white/[0.1] bg-[#0B0B10] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-[#3B82F6] focus:outline-none"
              />
              {fieldErrors.message ? (
                <p id="error-message" className="mt-1.5 text-xs text-rose-400">
                  {fieldErrors.message}
                </p>
              ) : null}
            </div>

            {submitState.status === 'success' ? (
              <div
                role="status"
                className="flex items-start gap-3 rounded-lg border border-emerald-500/30 bg-emerald-950/30 p-4 text-sm text-emerald-200"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5 text-emerald-400" aria-hidden="true" />
                <span>{submitState.message}</span>
              </div>
            ) : null}

            {submitState.status === 'unconfigured' || submitState.status === 'error' ? (
              <div
                role="alert"
                className="rounded-lg border border-amber-500/35 bg-amber-950/25 p-4 text-sm text-amber-100 space-y-3"
              >
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 shrink-0 mt-0.5 text-amber-400" aria-hidden="true" />
                  <p>{submitState.message}</p>
                </div>
                <a
                  href={submitState.mailtoHref}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white hover:bg-[#3B82F6] transition-colors"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open in Email App ({profile.email})</span>
                </a>
              </div>
            ) : null}

            <div className="pt-1">
              <button
                type="submit"
                disabled={submitState.status === 'submitting'}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 hover:bg-[#3B82F6] disabled:opacity-60 transition-colors"
              >
                {submitState.status === 'submitting' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
