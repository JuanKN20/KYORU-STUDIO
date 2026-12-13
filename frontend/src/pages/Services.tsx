import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import Link from '../components/PilotLink';
import { disciplines, positioning, servicePath } from '../data/disciplines';
import { serviceDisciplines, servicesEditorial } from '../data/servicesEditorial';
import { useLocale } from '../hooks/useLocale';
import { DisciplineGraphic } from '../components/ServicesGraphics';
import ServicesHeroFilm from '../components/ServicesHeroFilm';
import '../styles/services.css';

const modules = serviceDisciplines.map((id) => ({
  id,
  discipline: disciplines.find((item) => item.id === id),
}));

export default function Services() {
  const { locale } = useLocale();
  const copy = servicesEditorial[locale];
  const [filmTools, setFilmTools] = useState<HTMLDivElement | null>(null);

  return (
    <div className="kyoru-services" lang={locale}>
      <header className="kyoru-services__hero" aria-labelledby="services-page-title">
        <div className="kyoru-services__rail kyoru-services__hero-layout">
          <div className="kyoru-services__intro">
            <h1 id="services-page-title" tabIndex={-1} data-route-focus="">{copy.hero[0]} <strong>{copy.hero[1]}</strong></h1>
            <p>{copy.intro}</p>
            <div className="kyoru-services__actions">
              <Link to="#servicios" className="kyoru-services__action">
                {copy.explore} <ArrowDown aria-hidden="true" />
              </Link>
              <Link to="/contact" className="kyoru-services__action">
                {copy.talk} <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
        <ServicesHeroFilm locale={locale} tools={filmTools} />
      </header>

      <section className="kyoru-services__index" aria-labelledby="services-categories-title">
        <div ref={setFilmTools} className="kyoru-services__rail kyoru-services__film-tools" />
        <div id="servicios" tabIndex={-1} className="kyoru-services__rail">
          <header className="kyoru-services__index-heading">
            <h2 id="services-categories-title">{copy.index}</h2>
            <p>{copy.indexIntro}</p>
          </header>
          <ol className="kyoru-services__entries" role="list">
            {modules.map(({ id, discipline }, index) => {
              if (!discipline) return null;
              const titleId = `${id}-title`;
              const summaryId = `${id}-summary`;
              const entry = copy.disciplines[id];
              return (
                <li
                  key={discipline.id}
                  id={discipline.legacyAnchor ?? discipline.slug}
                  tabIndex={-1}
                  className="kyoru-services__entry"
                  data-discipline={id}
                >
                  <Link
                    to={servicePath(discipline.slug)}
                    id={`services-explore-${discipline.id}`}
                    data-history-origin
                    data-discipline-preview={discipline.id}
                    aria-labelledby={titleId}
                    aria-describedby={summaryId}
                    className="kyoru-services__entry-link"
                  >
                    <div className="kyoru-services__entry-copy">
                      <span aria-hidden="true" className="kyoru-services__number">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <h3 id={titleId}>{entry.title}</h3>
                      <div id={summaryId} className="kyoru-services__entry-detail">
                        <span className="kyoru-services__position" data-position={discipline.position}>
                          {positioning[discipline.position][locale]}
                        </span>
                        <p>{entry.summary}</p>
                      </div>
                      <ArrowUpRight aria-hidden="true" className="kyoru-services__arrow" />
                    </div>
                    <div className="kyoru-services__art" aria-hidden="true">
                      <DisciplineGraphic discipline={id} />
                    </div>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="kyoru-services__contact" aria-labelledby="services-contact-title">
        <div className="kyoru-services__rail kyoru-services__contact-layout">
          <h2 id="services-contact-title">{copy.contact}</h2>
          <p>{copy.invitation}</p>
          <Link to="/contact" className="kyoru-services__action">
            {copy.contactAction} <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
