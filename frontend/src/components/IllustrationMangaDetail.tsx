import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import Link from './PilotLink';
import { homeCopy } from '../data/homeCopy';
import { illustrationMangaCopy, illustrationMangaMedia } from '../data/illustrationMangaCopy';
import type { Locale } from '../data/locales';
import { yorutsugi, yorutsugiEditorial } from '../data/yorutsugi';
import '../styles/illustration-manga.css';

type Props = {
  locale: Locale;
  disciplineTitle: string;
  positioning: string;
  capabilities: readonly string[];
  next: { id: string; to: string; title: string };
};

type Frame = 'wide' | 'detail' | 'pause';
const frames: readonly Frame[] = ['wide', 'detail', 'pause'];

// Three crops of an abstract signal, not narrative artwork or a character study.
function StoryFrame({ frame }: { frame: Frame }) {
  if (frame === 'wide') return (
    <svg className="kyoru-ink__frame" viewBox="0 0 500 290" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <rect className="kyoru-ink__frame-dark" width="500" height="290" />
      <circle className="kyoru-ink__frame-red" cx="302" cy="119" r="65" />
      <path className="kyoru-ink__frame-paper" d="M0 245 167 181 299 190 500 138V166L300 206 167 195 0 278Z" />
      <path className="kyoru-ink__frame-shade" d="M0 93 200 0h29L0 122zM415 290l85-43v43z" />
      <path className="kyoru-ink__frame-guide" d="M0 248 167 185 299 194 500 143M0 148 500 102" />
    </svg>
  );
  if (frame === 'detail') return (
    <svg className="kyoru-ink__frame" viewBox="0 0 310 290" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <rect className="kyoru-ink__frame-paper" width="310" height="290" />
      <circle className="kyoru-ink__frame-red" cx="183" cy="137" r="131" />
      <path className="kyoru-ink__frame-dark" d="M0 290V236L310 69v51L0 280Z" />
      <path className="kyoru-ink__frame-guide" d="M0 250 310 93M0 262 310 105" />
    </svg>
  );
  return (
    <svg className="kyoru-ink__frame" viewBox="0 0 250 290" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <rect className="kyoru-ink__frame-dark" width="250" height="290" />
      <path className="kyoru-ink__frame-shade" d="M155 0h95v290H81z" />
      <path className="kyoru-ink__frame-red" d="M159 0h14l-70 290H89z" />
      <path className="kyoru-ink__frame-guide" d="m180 0-69 290M0 220l89-31" />
    </svg>
  );
}

export default function IllustrationMangaDetail({ locale, disciplineTitle, positioning, capabilities, next }: Props) {
  const t = illustrationMangaCopy[locale];
  const project = yorutsugiEditorial[locale];
  return (
    <article className="kyoru-ink" lang={locale}>
      <header className="kyoru-ink__hero kyoru-ink__rail">
        <div className="kyoru-ink__orientation">
          <Link id="illustration-services-hero" data-history-origin to="/services" className="kyoru-ink__link">
            <ArrowLeft aria-hidden="true" />{t.back}
          </Link>
          <span>{disciplineTitle}</span>
        </div>
        <div className="kyoru-ink__opening">
          <h1 tabIndex={-1} data-route-focus="" data-route-pop-focus="">{t.title}</h1>
          <div className="kyoru-ink__intro">
            <p className="kyoru-ink__position">{positioning}</p>
            <p>{t.intro}</p>
            <Link id="illustration-work-hero" data-history-origin to={yorutsugi.route} className="kyoru-ink__link kyoru-ink__link--primary">
              {t.explore}<ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>
        <figure className="kyoru-ink__sequence">
          <div className="kyoru-ink__strip" aria-hidden="true">
            {frames.map((frame) => <StoryFrame key={frame} frame={frame} />)}
          </div>
          <figcaption>{t.sequenceCaption}</figcaption>
        </figure>
      </header>

      <section className="kyoru-ink__capabilities kyoru-ink__rail" aria-labelledby="illustration-capabilities-title">
        <h2 id="illustration-capabilities-title">{t.capabilitiesTitle}</h2>
        <p>{t.capabilitiesIntro}</p>
        <dl>
          {capabilities.map((name, index) => (
            <div key={name}><dt>{name}</dt><dd>{t.capabilityNotes[index]}</dd></div>
          ))}
        </dl>
      </section>

      <section className="kyoru-ink__study" aria-labelledby="illustration-study-title">
        <div className="kyoru-ink__rail">
          <h2 id="illustration-study-title">{t.studyTitle}</h2>
          <p>{t.studyIntro}</p>
          <ol className="kyoru-ink__beats" role="list">
            {frames.map((frame, index) => (
              <li key={frame}>
                <figure>
                  <StoryFrame frame={frame} />
                  <figcaption>
                    <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                    <div><h3>{t.beats[index].title}</h3><p>{t.beats[index].body}</p></div>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="kyoru-ink__original kyoru-ink__rail" aria-labelledby="illustration-original-title">
        <div className="kyoru-ink__project">
          <h2 id="illustration-original-title">{yorutsugi.title}</h2>
          <p className="kyoru-ink__position">{project.label} · {project.editorialStatus}</p>
          <p>{project.description}</p>
          <Link id="illustration-work-feature" data-history-origin to={yorutsugi.route} className="kyoru-ink__link">
            {t.explore}<ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
        <img {...illustrationMangaMedia.yorutsugi} alt={homeCopy.selectedAlt[locale]} loading="lazy" decoding="async" />
      </section>

      <section className="kyoru-ink__process kyoru-ink__rail" id="illustration-process" aria-labelledby="illustration-process-title">
        <div><h2 id="illustration-process-title">{t.processTitle}</h2><p>{t.processIntro}</p></div>
        <ol role="list">
          {t.steps.map(({ title, body }, index) => (
            <li key={title}>
              <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <div><h3>{title}</h3><p>{body}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <div className="kyoru-ink__end">
        <div className="kyoru-ink__rail">
          <h2>{t.close}</h2>
          <Link id="illustration-work-end" data-history-origin to={yorutsugi.route} className="kyoru-ink__link kyoru-ink__link--primary">
            {t.explore}<ArrowUpRight aria-hidden="true" />
          </Link>
          <nav className="kyoru-ink__path" aria-label={t.navigation}>
            <Link id="illustration-services-end" data-history-origin to="/services" className="kyoru-ink__link">
              <ArrowLeft aria-hidden="true" />{t.back}
            </Link>
            <div>
              <p>{t.next}</p>
              <Link id={next.id} data-history-origin to={next.to} className="kyoru-ink__link">
                {next.title}<ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </article>
  );
}
