import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import Link from './PilotLink';
import { useLocale, i18nPilot } from '../hooks/useLocale';
import { digitalWebCopy as t } from '../data/digitalWebCopy';
import { servicesEditorial } from '../data/servicesEditorial';
import { positioning, type disciplines } from '../data/disciplines';
import { CapabilityIndex, ProcessMark } from './DigitalWebDiagrams';
import '../styles/digital-web.css';

type Props = {
  detail: (typeof disciplines)[number]['detail'];
  position: keyof typeof positioning;
  next: { id: string; to: string; title: string };
};

const projectRoutes = [
  { to: '/', name: t.homeName, note: t.homeNote },
  { to: '/services', name: t.servicesName, note: t.servicesNote },
] as const;

const process = [
  { title: t.discovery, description: t.discoveryBody },
  { title: t.design, description: t.designBody },
  { title: t.development, description: t.developmentBody },
  { title: t.validation, description: t.validationBody },
] as const;

export default function DigitalWebDetail({ detail, position, next }: Props) {
  const { locale: routeLocale } = useLocale();
  const locale = i18nPilot ? routeLocale : 'es';
  const availability = positioning[position][locale];
  return (
    <article className="kyoru-digital" lang={locale}>
      <header className="kyoru-digital__hero">
        <div className="kyoru-digital__rail">
          <Link to="/services" className="kyoru-digital__link">
            <ArrowLeft aria-hidden="true" /> {t.all[locale]}
          </Link>
          <div className="kyoru-digital__hero-grid">
            <h1 tabIndex={-1} data-route-focus="" data-route-pop-focus="">
              {t.ideas[locale]} <em>{t.interactive[locale]}</em>
            </h1>
            <div className="kyoru-digital__brief">
              <p className="kyoru-digital__status">{t.detailTitle[locale]} <span aria-hidden="true">/</span> {availability}</p>
              <p>{t.detailDescription[locale]}</p>
              {detail.cta && <Link className="kyoru-digital__link" to={detail.cta.to}>
                {t.detailCta[locale]} <ArrowUpRight aria-hidden="true" />
              </Link>}
            </div>
          </div>
          <figure className="kyoru-digital__responsive">
            <div className="kyoru-digital__screens">
              <div className="kyoru-digital__desktop-shot">
                <span aria-hidden="true">{t.desktop[locale]}</span>
                <img src="/images/Kyoru/digital-web-home-desktop.webp" width={1280} height={800} fetchPriority="high" decoding="async" alt={t.desktopAlt[locale]} />
              </div>
              <div className="kyoru-digital__mobile-shot">
                <span aria-hidden="true">{t.mobile[locale]}</span>
                <img src="/images/Kyoru/digital-web-home-mobile.webp" width={390} height={844} decoding="async" alt={t.mobileAlt[locale]} />
              </div>
            </div>
            <figcaption>{t.homeCaption[locale]}</figcaption>
          </figure>
        </div>
      </header>

      <section className="kyoru-digital__capabilities" aria-labelledby="digital-capabilities">
        <div className="kyoru-digital__rail">
          <div>
            <h2 id="digital-capabilities">{t.digitalCapabilities[locale]}</h2>
            <p>{t.detailScope[locale]}</p>
          </div>
          <CapabilityIndex locale={locale} />
        </div>
      </section>

      <section className="kyoru-digital__case" aria-labelledby="digital-case">
        <div className="kyoru-digital__rail kyoru-digital__split">
          <div>
            <h2 id="digital-case">{t.siteTitle[locale]}<br />Kyoru Studio.</h2>
            <p className="kyoru-digital__status">{t.inHouse[locale]}</p>
            <p>{t.siteIntro[locale]}</p>
            <dl className="kyoru-digital__case-notes">
              <div><dt>{t.devices[locale]}</dt><dd>{t.deviceBody[locale]}</dd></div>
              <div><dt>{t.implementation[locale]}</dt><dd>{t.implementationBody[locale]}</dd></div>
              <div><dt>{t.access[locale]}</dt><dd>{t.accessBody[locale]}</dd></div>
            </dl>
          </div>
          <figure className="kyoru-digital__case-shot">
            <img src="/images/Kyoru/digital-web-services-desktop.webp" width={1280} height={800} loading="lazy" decoding="async" alt={t.servicesAlt[locale]} />
            <figcaption>{t.serviceCaption[locale]}</figcaption>
          </figure>
          <nav className="kyoru-digital__routes" aria-label={t.tour[locale]}>
            <ul role="list">
              {projectRoutes.map(({ to, name, note }) => (
                <li key={to}>
                  <Link to={to} className="kyoru-digital__route">
                    <span className="kyoru-digital__route-name">{name[locale]}</span>
                    <span className="kyoru-digital__route-note">{note[locale]}</span>
                    <ArrowUpRight aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <section className="kyoru-digital__method" aria-labelledby="digital-method">
        <div className="kyoru-digital__rail">
          <h2 id="digital-method">{t.method[locale]}</h2>
          <p>{t.methodBody[locale]}</p>
          <ol className="kyoru-digital__steps" role="list">
            {process.map((step, index) => (
              <li key={step.title.en}>
                <span aria-hidden="true">0{index + 1}</span>
                <ProcessMark step={index} />
                <h3>{step.title[locale]}</h3>
                <p>{step.description[locale]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {detail.cta && <section className="kyoru-digital__contact" aria-labelledby="digital-contact">
        <div className="kyoru-digital__rail kyoru-digital__split">
          <div>
            <h2 id="digital-contact">{t.contact[locale]}</h2>
            <p>{t.contactBody[locale]}</p>
          </div>
          <Link to={detail.cta.to} className="kyoru-digital__link">
            {t.detailCta[locale]} <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </section>}

      <nav className="kyoru-digital__rail kyoru-digital__next" aria-label={t.explore[locale]}>
        <p>{t.next[locale]}</p>
        <Link id={next.id} data-history-origin to={next.to} className="kyoru-digital__link">
          {locale === 'en' ? servicesEditorial.en.disciplines.design.title : next.title} <ArrowRight aria-hidden="true" />
        </Link>
      </nav>
    </article>
  );
}
