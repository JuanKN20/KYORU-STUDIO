import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import Link from './PilotLink';
import { MotionComparison, MotionContactSheet } from './AnimationMotionDiagrams';
import { animationMotionCopy, motionApplications, motionProductions } from '../data/animationMotionCopy';
import type { Locale } from '../data/locales';
import '../styles/animation-motion.css';

type Props = {
  locale: Locale;
  disciplineTitle: string;
  description: string;
  positioning: string;
  scope: string;
  capabilities: readonly string[];
  contactLabel?: string;
  next: { id: string; to: string; title: string };
};

export default function AnimationMotionDetail({ locale, disciplineTitle, description, positioning, scope, capabilities, contactLabel, next }: Props) {
  const t = animationMotionCopy[locale];
  const contact = contactLabel ?? t.contact;

  return (
    <article className="kyoru-motion" lang={locale}>
      <header className="kyoru-motion__hero kyoru-motion__rail">
        <div className="kyoru-motion__orientation">
          <Link id="motion-services-hero" data-history-origin to="/services" className="kyoru-motion__link"><ArrowLeft aria-hidden="true" />{t.back}</Link>
          <span>{disciplineTitle}</span>
        </div>
        <div className="kyoru-motion__opening">
          <h1 tabIndex={-1} data-route-focus="" data-route-pop-focus="">{t.title}</h1>
          <div className="kyoru-motion__brief">
            <p className="kyoru-motion__position">{positioning}</p>
            <p>{description}</p>
            <Link id="motion-contact-hero" data-history-origin to="/contact" className="kyoru-motion__link kyoru-motion__link--primary">{contact}<ArrowUpRight aria-hidden="true" /></Link>
          </div>
          <figure className="kyoru-motion__hero-sheet">
            <MotionContactSheet />
            <div className="kyoru-motion__endpoint"><span>{t.heroStart}</span><span>{t.heroEnd}</span></div>
            <figcaption>{t.heroCaption}</figcaption>
          </figure>
        </div>
      </header>

      <section className="kyoru-motion__capabilities kyoru-motion__rail" aria-labelledby="motion-capabilities-title">
        <div><h2 id="motion-capabilities-title">{t.capabilitiesTitle}</h2><p>{scope}</p></div>
        <dl>
          {capabilities.map((capability, i) => <div key={capability}><dt>{capability}</dt><dd>{t.capabilities[i]}</dd></div>)}
        </dl>
      </section>

      <section className="kyoru-motion__study" aria-labelledby="motion-study-title">
        <div className="kyoru-motion__rail">
          <h2 id="motion-study-title">{t.studyTitle}</h2>
          <p>{t.studyIntro}</p>
          <MotionComparison locale={locale} />
          <dl className="kyoru-motion__principles">
            {t.principles.map(({ title, body }) => <div key={title}><dt>{title}</dt><dd>{body}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="kyoru-motion__applications kyoru-motion__rail" aria-labelledby="motion-applications-title">
        <h2 id="motion-applications-title">{t.applicationsTitle}</h2>
        <p>{t.applicationsIntro}</p>
        <dl>
          {motionApplications.map(key => (
            <div key={key}>
              <dt>{t.applications[key].title}</dt>
              <dd>
                <p>{t.applications[key].body}</p>
                {motionProductions.filter(production => production.application === key && production.status === 'approved').map(production => (
                  <figure key={production.id}>
                    <img src={production.poster.src} width={production.poster.width} height={production.poster.height}
                      alt={production.poster.alt[locale]} loading="lazy" decoding="async" />
                    <figcaption>
                      <strong>{production.title[locale]}</strong>
                      <p>{production.description[locale]}</p>
                    </figcaption>
                  </figure>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="motion-process" className="kyoru-motion__process kyoru-motion__rail" aria-labelledby="motion-process-title">
        <h2 id="motion-process-title">{t.processTitle}</h2>
        <ol role="list">
          {t.steps.map(({ title, body }, i) => <li key={title}><span aria-hidden="true">0{i + 1}</span><h3>{title}</h3><p>{body}</p></li>)}
        </ol>
      </section>

      <div className="kyoru-motion__end">
        <div className="kyoru-motion__rail">
          <div className="kyoru-motion__invitation">
            <h2>{t.closeTitle}</h2>
            <div>
              <p>{t.closeBody}</p>
              <Link id="motion-contact-end" data-history-origin to="/contact" className="kyoru-motion__link kyoru-motion__link--primary">{contact}<ArrowUpRight aria-hidden="true" /></Link>
            </div>
          </div>
          <nav className="kyoru-motion__path" aria-label={t.navigation}>
            <Link id="motion-services-end" data-history-origin to="/services" className="kyoru-motion__link"><ArrowLeft aria-hidden="true" />{t.back}</Link>
            <div><p>{t.next}</p><Link id={next.id} data-history-origin to={next.to} className="kyoru-motion__link">{next.title}<ArrowRight aria-hidden="true" /></Link></div>
          </nav>
        </div>
      </div>
    </article>
  );
}
