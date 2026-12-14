import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import Link from './PilotLink';
import { designBrandingCopy } from '../data/designBrandingCopy';
import type { Locale } from '../data/locales';
import '../styles/design-branding.css';

type Props = {
  locale: Locale;
  disciplineTitle: string;
  availability: string;
  capabilities: string[];
  scope: string;
  next: { id: string; to: string; title: string };
};

// A demonstration motif, not a replacement for Kyoru Studio's official emblem.
function StudyMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" className={className} viewBox="0 0 240 240">
      <path fill="currentColor" d="M181 25a99 99 0 1 0 0 190 106 106 0 0 1 0-190Z" />
      <path fill="currentColor" d="M194 37h31L87 202l-23-17Z" />
      <path fill="currentColor" d="M162 191h64v16h-77Z" />
    </svg>
  );
}

function ApplicationProof({ variant, locale }: { variant: 'print' | 'digital'; locale: Locale }) {
  const t = designBrandingCopy[locale];
  const { title, body } = t[variant];
  return (
    <figure className={`kyoru-brand__example kyoru-brand__example--${variant}`}>
      <div className="kyoru-brand__mock" aria-hidden="true">
        <span>{t.series}</span>
        <StudyMark />
        <strong>{t.sampleTitle}</strong>
        <small>{t.sampleDetail}</small>
      </div>
      <figcaption><strong>{title}</strong><p>{body}</p></figcaption>
    </figure>
  );
}

export default function DesignBrandingDetail({ locale, disciplineTitle, availability, capabilities, scope, next }: Props) {
  const t = designBrandingCopy[locale];
  return (
    <article className="kyoru-brand" lang={locale}>
      <header className="kyoru-brand__hero kyoru-brand__rail">
        <div className="kyoru-brand__top">
          <Link id="design-branding-back" data-history-origin to="/services" className="kyoru-brand__link">
            <ArrowLeft aria-hidden="true" /> {t.back}
          </Link>
          <span>{disciplineTitle}</span>
        </div>
        <h1 tabIndex={-1} data-route-focus="" data-route-pop-focus="">{t.title}</h1>
        <div className="kyoru-brand__proof">
          <div className="kyoru-brand__brief">
            <p className="kyoru-brand__availability"><span aria-hidden="true" />{availability}</p>
            <p>{t.intro}</p>
            <Link id="design-branding-contact-hero" data-history-origin to="/contact" className="kyoru-brand__link">
              {t.contact} <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
          <figure className="kyoru-brand__study">
            <div className="kyoru-brand__plate" aria-hidden="true">
              <svg className="kyoru-brand__grid" viewBox="0 0 640 270" preserveAspectRatio="none" focusable="false">
                <path d="M32 28h576v214H32zM32 135h576M96 28v214m112-214v214m112-214v214m112-214v214m112-214v214M208 28l224 214M208 242 432 28" />
                <path d="M24 28h16M32 20v16m568-8h16m-8-8v16M24 242h16m-8-8v16m568-8h16m-8-8v16" />
                <circle cx="320" cy="135" r="88" />
              </svg>
              <StudyMark className="kyoru-brand__plate-mark" />
            </div>
            <figcaption>{t.study}</figcaption>
          </figure>
        </div>
      </header>

      <section className="kyoru-brand__section kyoru-brand__rail kyoru-brand__columns" aria-labelledby="design-capabilities-title">
        <div>
          <h2 id="design-capabilities-title">{t.capabilities}</h2>
          <p>{t.capabilitiesIntro}</p>
        </div>
        <dl className="kyoru-brand__definitions">
          {capabilities.map((name, index) => (
            <div key={name}><dt>{name}</dt><dd>{t.capabilityNotes[index]}</dd></div>
          ))}
        </dl>
      </section>

      <section className="kyoru-brand__paper" aria-labelledby="design-system-title">
        <div className="kyoru-brand__section kyoru-brand__rail kyoru-brand__columns">
          <div>
            <h2 id="design-system-title">{t.system}</h2>
            <p>{t.systemIntro}</p>
            <div className="kyoru-brand__specimen" aria-hidden="true">
              <div><span>Aa</span><b>Aa</b></div>
              <div className="kyoru-brand__inks"><span /><span /><span /></div>
            </div>
          </div>
          <dl className="kyoru-brand__definitions">
            {t.systemNotes.map(({ title, body }) => <div key={title}><dt>{title}</dt><dd>{body}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="kyoru-brand__section kyoru-brand__rail" aria-labelledby="design-applications-title">
        <h2 id="design-applications-title">{t.applications}</h2>
        <p>{t.applicationsIntro}</p>
        <div className="kyoru-brand__examples">
          <ApplicationProof variant="print" locale={locale} />
          <ApplicationProof variant="digital" locale={locale} />
        </div>
      </section>

      <section id="design-process" className="kyoru-brand__section kyoru-brand__rail kyoru-brand__process" aria-labelledby="design-process-title">
        <h2 id="design-process-title">{t.process}</h2>
        <ol role="list">
          {t.steps.map(({ title, body }, index) => (
            <li key={title}>
              <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="kyoru-brand__end">
        <div className="kyoru-brand__section kyoru-brand__rail">
          <div className="kyoru-brand__invitation">
            <h2>{t.close}</h2>
            <div>
              <p>{scope}</p>
              <Link id="design-branding-contact-end" data-history-origin to="/contact" className="kyoru-brand__link">
                {t.contact} <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </div>
          <nav className="kyoru-brand__path" aria-label={t.navigation}>
            <Link id="design-branding-services-end" data-history-origin to="/services" className="kyoru-brand__link">
              <ArrowLeft aria-hidden="true" /> {t.back}
            </Link>
            <div>
              <p>{t.next}</p>
              <Link id={next.id} data-history-origin to={next.to} className="kyoru-brand__link">
                {next.title} <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </article>
  );
}
