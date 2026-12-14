import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import Link from './PilotLink';
import { SpatialSpecimen, TopologyDiagram, UVLayout } from './Visualization3DDiagrams';
import { approvedVisualizationMedia, visualization3DCopy, visualizationApplications } from '../data/visualization3DCopy';
import type { Locale } from '../data/locales';
import '../styles/visualization-3d.css';

type Props = {
  locale: Locale;
  disciplineTitle: string;
  description: string;
  positioning: string;
  capabilities: readonly string[];
  scope: string;
  contactLabel?: string;
  next: { id: string; to: string; title: string };
};

const surfaces = ['wire', 'clay', 'material'] as const;

export default function Visualization3DDetail({ locale, disciplineTitle, description, positioning, capabilities, scope, contactLabel, next }: Props) {
  const t = visualization3DCopy[locale];
  const contact = contactLabel ?? (locale === 'es' ? 'Contactar con el estudio' : 'Contact the studio');

  return (
    <article className="kyoru-volume" lang={locale}>
      <header className="kyoru-volume__hero kyoru-volume__rail">
        <div className="kyoru-volume__orientation">
          <Link id="visualization-services-hero" data-history-origin to="/services" className="kyoru-volume__link">
            <ArrowLeft aria-hidden="true" />{t.back}
          </Link>
          <span>{disciplineTitle}</span>
        </div>
        <div className="kyoru-volume__opening">
          <h1 tabIndex={-1} data-route-focus="" data-route-pop-focus="">{t.title}</h1>
          <div>
            <p className="kyoru-volume__position">{positioning}</p>
            <p className="kyoru-volume__intro">{description}</p>
            <Link id="visualization-contact-hero" data-history-origin to="/contact" className="kyoru-volume__link kyoru-volume__link--primary">
              {contact}<ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>
        <figure className="kyoru-volume__specimens" aria-labelledby="visualization-specimen-title">
          <p id="visualization-specimen-title">{t.specimenTitle}</p>
          <ol role="list">
            {surfaces.map((surface, i) => (
              <li key={surface}>
                <SpatialSpecimen surface={surface} />
                <p><span aria-hidden="true">0{i + 1}</span>{t.states[i]}</p>
              </li>
            ))}
          </ol>
          <figcaption>{t.specimenCaption}</figcaption>
        </figure>
      </header>

      <section className="kyoru-volume__scope kyoru-volume__rail" aria-labelledby="visualization-scope-title">
        <div>
          <h2 id="visualization-scope-title">{t.scopeTitle}</h2>
          <p>{scope}</p>
        </div>
        <dl>
          {capabilities.map((capability, i) => <div key={capability}><dt>{capability}</dt><dd>{t.capabilities[i]}</dd></div>)}
        </dl>
      </section>

      <section className="kyoru-volume__anatomy" aria-labelledby="visualization-anatomy-title">
        <div className="kyoru-volume__rail">
          <h2 id="visualization-anatomy-title">{t.anatomyTitle}</h2>
          <p>{t.anatomyIntro}</p>
          <div className="kyoru-volume__anatomy-layout">
            <figure className="kyoru-volume__atlas">
              <div>
                <div><TopologyDiagram /><p>{t.diagramLabels[0]}</p></div>
                <div><UVLayout /><p>{t.diagramLabels[1]}</p></div>
              </div>
              <figcaption>{t.diagramCaption}</figcaption>
            </figure>
            <dl>
              {t.anatomy.map(({ title, body }) => <div key={title}><dt>{title}</dt><dd>{body}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>

      <section className="kyoru-volume__applications kyoru-volume__rail" aria-labelledby="visualization-applications-title">
        <h2 id="visualization-applications-title">{t.applicationsTitle}</h2>
        <p>{t.applicationsIntro}</p>
        <dl>
          {visualizationApplications.map((kind) => {
            const item = t.applications[kind];
            const cover = approvedVisualizationMedia[kind]?.cover;
            return (
              <div key={kind}>
                <dt>{item.title}</dt>
                <dd>
                  <p>{item.body}</p>
                  {cover && (
                    <figure>
                      <img src={cover.src} width={cover.width} height={cover.height} alt={cover.alt[locale]} loading="lazy" decoding="async" />
                      {cover.caption && <figcaption>{cover.caption[locale]}</figcaption>}
                    </figure>
                  )}
                </dd>
              </div>
            );
          })}
        </dl>
      </section>

      <section className="kyoru-volume__process kyoru-volume__rail" id="visualization-process" aria-labelledby="visualization-process-title">
        <h2 id="visualization-process-title">{t.processTitle}</h2>
        <ol role="list">
          {t.steps.map(({ title, body }, i) => (
            <li key={title}>
              <span aria-hidden="true">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="kyoru-volume__end">
        <div className="kyoru-volume__rail">
          <div className="kyoru-volume__invitation">
            <h2>{t.closingTitle}</h2>
            <div>
              <p>{t.closingBody}</p>
              <Link id="visualization-contact-end" data-history-origin to="/contact" className="kyoru-volume__link kyoru-volume__link--primary">
                {contact}<ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </div>
          <nav className="kyoru-volume__path" aria-label={t.navigation}>
            <Link id="visualization-services-end" data-history-origin to="/services" className="kyoru-volume__link">
              <ArrowLeft aria-hidden="true" />{t.back}
            </Link>
            <div>
              <p>{t.next}</p>
              <Link id={next.id} data-history-origin to={next.to} className="kyoru-volume__link">
                {next.title}<ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </article>
  );
}
