import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import Link from './PilotLink';
import GamesInteractiveDemo, { SystemsMap } from './GamesInteractiveDemo';
import { gamesInteractiveCopy, interactiveProductions } from '../data/gamesInteractiveCopy';
import type { Locale } from '../data/locales';
import '../styles/games-interactive.css';

type Props = {
  locale: Locale;
  disciplineTitle: string;
  description: string;
  positioning: string;
  scope: string;
  capabilities: readonly string[];
  detailPath: string;
  next: { id: string; to: string; title: string };
};

export default function GamesInteractiveDetail({ locale, disciplineTitle, description, positioning, scope, capabilities, detailPath, next }: Props) {
  const t = gamesInteractiveCopy[locale];
  const { search } = useLocation();
  const approved = interactiveProductions.filter(project => project.publication === 'approved');

  return (
    <article className="kyoru-games" lang={locale}>
      <header className="kyoru-games__hero kyoru-games__rail">
        <div className="kyoru-games__orientation">
          <Link id="games-services-hero" data-history-origin to="/services" className="kyoru-games__link"><ArrowLeft aria-hidden="true" />{t.back}</Link>
          <span>{disciplineTitle}</span>
        </div>
        <h1 tabIndex={-1} data-route-focus="" data-route-pop-focus="">{t.title}</h1>
        <div className="kyoru-games__spread">
          <div className="kyoru-games__brief">
            <p className="kyoru-games__position">{positioning}</p>
            <p>{description}</p>
            <Link id="games-try" data-history-origin to={`${detailPath}${search}#games-demo`} className="kyoru-games__link kyoru-games__link--primary">{t.play}<ArrowDown aria-hidden="true" /></Link>
          </div>
          <figure className="kyoru-games__schema">
            <SystemsMap />
            <ul className="kyoru-games__map-labels" role="list">{t.mapLabels.map(label => <li key={label}>{label}</li>)}</ul>
            <figcaption>{t.mapCaption}</figcaption>
          </figure>
        </div>
      </header>

      <section className="kyoru-games__capabilities kyoru-games__rail" aria-labelledby="games-capabilities-title">
        <h2 id="games-capabilities-title">{t.capabilitiesTitle}</h2>
        <p>{scope}</p>
        <dl>
          {capabilities.map((name, i) => <div key={name}><dt>{name}</dt><dd>{t.capabilities[i]}</dd></div>)}
        </dl>
      </section>

      <div className="kyoru-games__lab">
        <section className="kyoru-games__rail" aria-labelledby="games-demo">
          <h2 id="games-demo" tabIndex={-1}>{t.demoTitle}</h2>
          <p className="kyoru-games__intro">{t.demoIntro}</p>
          <GamesInteractiveDemo locale={locale} />
        </section>
        <section className="kyoru-games__rail kyoru-games__anatomy" aria-labelledby="games-anatomy-title">
          <h2 id="games-anatomy-title">{t.anatomyTitle}</h2>
          <ol role="list">
            {t.anatomy.map(({ title, body }, i) => <li key={title}>
              <div><span aria-hidden="true">0{i + 1}</span><h3>{title}</h3>{i < t.anatomy.length - 1 && <ArrowRight aria-hidden="true" />}</div><p>{body}</p>
            </li>)}
          </ol>
        </section>
      </div>

      <section className="kyoru-games__research kyoru-games__rail" aria-labelledby="games-research-title">
        <h2 id="games-research-title">{t.researchTitle}</h2>
        <div>{t.research.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
        {approved.length > 0 && <div className="kyoru-games__productions">
          {approved.map(project => <article key={project.id}>
            {project.cover && <img src={project.cover.src} width={project.cover.width} height={project.cover.height}
              alt={project.cover.alt[locale]} loading="lazy" decoding="async" />}
            <h3>{project.projectPath?.[locale]
              ? <Link className="kyoru-games__link" to={project.projectPath[locale]}>{project.title[locale]}<ArrowUpRight aria-hidden="true" /></Link>
              : project.title[locale]}</h3>
            <p>{project.description[locale]}</p>
          </article>)}
        </div>}
      </section>

      <section className="kyoru-games__process kyoru-games__rail" aria-labelledby="games-process-title">
        <h2 id="games-process-title">{t.processTitle}</h2>
        <ol role="list">
          {t.process.map(({ title, body }, i) => <li key={title}><span aria-hidden="true">0{i + 1}</span><h3>{title}</h3><p>{body}</p></li>)}
        </ol>
      </section>

      <div className="kyoru-games__end">
        <div className="kyoru-games__rail">
          <div className="kyoru-games__invitation">
            <h2>{t.closeTitle}</h2>
            <div><p>{t.closeBody}</p><Link id="games-catalog" data-history-origin to="/juegos" className="kyoru-games__link kyoru-games__link--primary">{t.games}<ArrowUpRight aria-hidden="true" /></Link></div>
          </div>
          <nav className="kyoru-games__path" aria-label={t.navigation}>
            <Link id="games-services-end" data-history-origin to="/services" className="kyoru-games__link"><ArrowLeft aria-hidden="true" />{t.back}</Link>
            <div><p>{t.next}</p><Link id={next.id} data-history-origin to={next.to} className="kyoru-games__link">{next.title}<ArrowRight aria-hidden="true" /></Link></div>
          </nav>
        </div>
      </div>
    </article>
  );
}
