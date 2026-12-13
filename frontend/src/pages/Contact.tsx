import React, { useRef, useState } from 'react';
import Link from '../components/PilotLink';
import { i18nPilot, useLocale } from '../hooks/useLocale';
import { contactCopy, contactOfficialServices, contactOptions, contactSubjects } from '../data/contactCopy';
import { ArrowRight, Check, Mail, Send } from 'lucide-react';
import { createContactMessage, isApiRequestError } from '../services/api';

type ContactFormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type ValidationMessage = 'nameRequired' | 'emailRequired' | 'emailInvalid' | 'messageRequired' | 'messageShort';
type SubmissionMessage = 'generic' | 'timeout' | 'network' | 'rate' | 'rejected' | 'fixFields';
type ContactFormErrors = Partial<Record<keyof ContactFormState, ValidationMessage>>;

const initialFormState: ContactFormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const MIN_MESSAGE_LENGTH = 20;
const LONG_REQUEST_NOTICE_MS = 8000;

function getSubmissionErrorMessage(error: unknown): SubmissionMessage {
  if (!isApiRequestError(error)) {
    return 'generic';
  }

  if (error.kind === 'timeout') {
    return 'timeout';
  }

  if (error.kind === 'network') {
    return 'network';
  }

  if (error.status === 429) {
    return 'rate';
  }

  if (error.status === 400 || error.status === 413) {
    return 'rejected';
  }

  return 'generic';
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function validateForm(values: ContactFormState): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!name) {
    errors.name = 'nameRequired';
  }

  if (!email) {
    errors.email = 'emailRequired';
  } else if (!isValidEmail(email)) {
    errors.email = 'emailInvalid';
  }

  if (!message) {
    errors.message = 'messageRequired';
  } else if (message.length < MIN_MESSAGE_LENGTH) {
    errors.message = 'messageShort';
  }

  return errors;
}

const Contact: React.FC = () => {
  const { locale: pathLocale } = useLocale();
  const locale = i18nPilot ? pathLocale : 'es';
  const t = (key: keyof typeof contactCopy) => contactCopy[key][locale].replace('{min}', String(MIN_MESSAGE_LENGTH));
  const [form, setForm] = useState<ContactFormState>(initialFormState);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [loading, setLoading] = useState(false);
  const [takingLonger, setTakingLonger] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<SubmissionMessage | ''>('');
  const statusRef = useRef<HTMLDivElement>(null);
  const submittingRef = useRef(false);

  const handleChange = (field: keyof ContactFormState, value: string) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
    setErrors((previous) => ({
      ...previous,
      [field]: undefined,
    }));
    setSuccess(false);
    setErrorMessage('');
  };

  const focusStatusMessage = () => {
    window.requestAnimationFrame(() => statusRef.current?.focus());
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submittingRef.current) return;

    const nextErrors = validateForm(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSuccess(false);
      setErrorMessage('fixFields');

      const firstInvalidField = (['name', 'email', 'message'] as const).find((field) => nextErrors[field]);
      if (firstInvalidField) {
        window.requestAnimationFrame(() => document.getElementById(`contact-${firstInvalidField}`)?.focus());
      }
      return;
    }

    setErrors({});
    setSuccess(false);
    setErrorMessage('');
    submittingRef.current = true;
    setLoading(true);
    setTakingLonger(false);
    const longRequestNotice = window.setTimeout(() => {
      setTakingLonger(true);
    }, LONG_REQUEST_NOTICE_MS);

    try {
      await createContactMessage({
        name: form.name.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
        subject: form.subject || undefined,
      });
      setSuccess(true);
      setForm(initialFormState);
      focusStatusMessage();
    } catch (error) {
      setErrorMessage(getSubmissionErrorMessage(error));
      focusStatusMessage();
    } finally {
      window.clearTimeout(longRequestNotice);
      submittingRef.current = false;
      setTakingLonger(false);
      setLoading(false);
    }
  };

  return (
    <div lang={locale} className="w-full overflow-hidden">
      <header className="relative isolate overflow-hidden pt-28 sm:pt-32 lg:pt-36" aria-labelledby="contact-page-title">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-30 bg-[radial-gradient(circle_at_16%_18%,rgba(179,23,47,0.24),transparent_42%),radial-gradient(circle_at_84%_28%,rgba(255,59,92,0.12),transparent_38%),linear-gradient(180deg,#0a0b0f_0%,#050506_62%,#08090d_100%)]"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-20 bg-gradient-to-b from-black/70 via-black/80 to-black/95" />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-akai-grid bg-[length:32px_32px] opacity-[0.15] [mask-image:radial-gradient(circle_at_center,black_18%,transparent_80%)]"
        />

        <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24">
          <div className="grid min-w-0 gap-10 lg:grid-cols-[minmax(0,1.12fr)_minmax(20rem,0.88fr)] lg:items-end lg:gap-14">
            <div className="min-w-0 animate-fade-up motion-reduce:animate-none">
              <div className="flex items-center gap-3">
                <div aria-hidden="true" className="akai-hud-line" />
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-red-300">{t('talk')}</p>
              </div>
              <h1
                id="contact-page-title"
                tabIndex={-1}
                data-route-focus=""
                className="mt-6 max-w-4xl break-words text-[2.45rem] font-black leading-[1.07] tracking-[-0.035em] text-white sm:text-5xl lg:text-[3.5rem] xl:text-6xl"
              >
                {t('title')}
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-relaxed text-zinc-300 sm:text-lg">
                {t('intro')}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href="#contact-form"
                  className="akai-btn-primary w-full gap-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:w-auto"
                >
                  {t('present')}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  to="/services"
                  className="akai-btn-secondary w-full motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:w-auto"
                >
                  {t('explore')}
                </Link>
              </div>
            </div>

            <aside className="akai-panel relative overflow-hidden p-6 sm:p-7" aria-labelledby="contact-services-title">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(255,59,92,0.14),transparent_44%)]"
              />
              <div className="relative">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-red-300">{t('areas')}</p>
                <h2 id="contact-services-title" className="mt-3 text-xl font-bold leading-snug text-white sm:text-2xl">
                  {t('areasTitle')}
                </h2>
                <ul className="mt-6 space-y-3">
                  {contactOfficialServices.map((service) => (
                    <li key={service} className="flex items-center gap-3 rounded-2xl border border-red-900/40 bg-black/30 px-4 py-3">
                      <Check className="h-4 w-4 shrink-0 text-red-300" aria-hidden="true" />
                      <span className="text-sm font-semibold text-zinc-100">{contactOptions[service][locale]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:items-start lg:gap-10 lg:px-8 lg:py-24">
        <aside className="min-w-0 lg:sticky lg:top-28" aria-labelledby="contact-guidance-title">
          <div className="flex items-center gap-3">
            <div aria-hidden="true" className="akai-hud-line" />
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-red-300">{t('start')}</p>
          </div>
          <h2 id="contact-guidance-title" className="akai-section-title mt-3">
            {t('guidance')}
          </h2>
          <p className="akai-section-subtitle leading-relaxed">
            {t('guidanceIntro')}
          </p>

          <ol className="mt-8 space-y-4">
            <li className="akai-panel flex gap-4 p-5">
              <span className="text-sm font-black tracking-[0.18em] text-red-300">01</span>
              <div>
                <h3 className="font-semibold text-white">{t('goal')}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">{t('goalBody')}</p>
              </div>
            </li>
            <li className="akai-panel flex gap-4 p-5">
              <span className="text-sm font-black tracking-[0.18em] text-red-300">02</span>
              <div>
                <h3 className="font-semibold text-white">{t('context')}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">{t('contextBody')}</p>
              </div>
            </li>
            <li className="akai-panel flex gap-4 p-5">
              <span className="text-sm font-black tracking-[0.18em] text-red-300">03</span>
              <div>
                <h3 className="font-semibold text-white">{t('references')}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">{t('referencesBody')}</p>
              </div>
            </li>
          </ol>

          <div className="mt-6 rounded-2xl border border-red-900/40 bg-black/30 p-5">
            <p className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-red-300" aria-hidden="true" />
              {t('channel')}
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <Link
              to="/services"
              className="akai-btn-secondary w-full motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              {t('services')}
            </Link>
            <Link
              to="/trabajos"
              className="akai-btn-secondary w-full motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              {t('projects')}
            </Link>
          </div>
        </aside>

        <section id="contact-form" aria-labelledby="contact-form-title" className="akai-panel scroll-mt-28 p-5 sm:p-7 lg:p-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-red-300">{t('form')}</p>
            <h2 id="contact-form-title" className="mt-3 text-2xl font-bold text-white sm:text-3xl">
              {t('formTitle')}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
              {t('formIntro')}
            </p>
            <p className="mt-3 text-xs text-zinc-400">
              <span aria-hidden="true" className="text-red-300">*</span> {t('required')}
            </p>
          </div>

          <form className="mt-7 space-y-5" onSubmit={handleSubmit} noValidate aria-busy={loading}>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="min-w-0">
                <label htmlFor="contact-name" className="mb-2 block text-xs font-semibold uppercase tracking-wide text-zinc-300">
                  {t('name')} <span aria-hidden="true" className="text-red-300">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(event) => handleChange('name', event.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  required
                  className="min-h-12 w-full rounded-xl border border-red-900/40 bg-black/45 px-4 py-3 text-sm text-white outline-none transition motion-reduce:transition-none focus:border-red-500/70 focus-visible:ring-2 focus-visible:ring-red-400/70"
                />
                {errors.name ? (
                  <p id="contact-name-error" className="mt-2 text-xs text-red-200">
                    {t(errors.name)}
                  </p>
                ) : null}
              </div>

              <div className="min-w-0">
                <label htmlFor="contact-email" className="mb-2 block text-xs font-semibold uppercase tracking-wide text-zinc-300">
                  {t('email')} <span aria-hidden="true" className="text-red-300">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(event) => handleChange('email', event.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  required
                  className="min-h-12 w-full rounded-xl border border-red-900/40 bg-black/45 px-4 py-3 text-sm text-white outline-none transition motion-reduce:transition-none focus:border-red-500/70 focus-visible:ring-2 focus-visible:ring-red-400/70"
                />
                {errors.email ? (
                  <p id="contact-email-error" className="mt-2 text-xs text-red-200">
                    {t(errors.email)}
                  </p>
                ) : null}
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="mb-2 block text-xs font-semibold uppercase tracking-wide text-zinc-300">
                {t('interest')} <span className="normal-case tracking-normal text-zinc-500">{t('optional')}</span>
              </label>
              <select
                id="contact-subject"
                name="subject"
                value={form.subject}
                onChange={(event) => handleChange('subject', event.target.value)}
                className="min-h-12 w-full rounded-xl border border-red-900/40 bg-black/45 px-4 py-3 text-sm text-white outline-none transition motion-reduce:transition-none focus:border-red-500/70 focus-visible:ring-2 focus-visible:ring-red-400/70"
              >
                <option value="">{t('choose')}</option>
                {contactSubjects.map((option) => (
                  <option key={option} value={option}>
                    {contactOptions[option][locale]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="contact-message" className="mb-2 block text-xs font-semibold uppercase tracking-wide text-zinc-300">
                {t('message')} <span aria-hidden="true" className="text-red-300">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={(event) => handleChange('message', event.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-help contact-message-error' : 'contact-message-help'}
                required
                minLength={MIN_MESSAGE_LENGTH}
                rows={7}
                className="min-h-44 w-full resize-y rounded-xl border border-red-900/40 bg-black/45 px-4 py-3 text-sm leading-relaxed text-white outline-none transition motion-reduce:transition-none focus:border-red-500/70 focus-visible:ring-2 focus-visible:ring-red-400/70"
              />
              <p id="contact-message-help" className="mt-2 text-xs text-zinc-500">
                {t('messageHelp')}
              </p>
              {errors.message ? (
                <p id="contact-message-error" className="mt-2 text-xs text-red-200">
                  {t(errors.message)}
                </p>
              ) : null}
            </div>

            {success || errorMessage ? (
              <div
                ref={statusRef}
                tabIndex={-1}
                role={errorMessage ? 'alert' : 'status'}
                aria-live={errorMessage ? 'assertive' : 'polite'}
                className={`rounded-xl border px-4 py-3 text-sm leading-relaxed outline-none focus-visible:ring-2 focus-visible:ring-red-400/70 ${
                  errorMessage
                    ? 'border-red-700/60 bg-red-950/30 text-red-100'
                    : 'border-emerald-500/45 bg-emerald-950/30 text-emerald-100'
                }`}
              >
                {errorMessage ? t(errorMessage) : t('success')}
              </div>
            ) : null}

            {loading && takingLonger ? (
              <p role="status" aria-live="polite" className="text-sm leading-relaxed text-zinc-300">
                {t('takingLonger')}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={loading}
              className="akai-btn-primary min-h-12 w-full gap-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? t('sending') : t('send')}
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      </div>
    </div>
  );
};

export default Contact;
