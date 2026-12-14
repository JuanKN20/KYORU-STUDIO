import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useParams } from 'react-router-dom';
import Link from '../components/PilotLink';
import DigitalWebDetail from '../components/DigitalWebDetail';
import DesignBrandingDetail from '../components/DesignBrandingDetail';
import IllustrationMangaDetail from '../components/IllustrationMangaDetail';
import Visualization3DDetail from '../components/Visualization3DDetail';
import AnimationMotionDetail from '../components/AnimationMotionDetail';
import GamesInteractiveDetail from '../components/GamesInteractiveDetail';
import { disciplines, findDiscipline, localizedDetail, positioning, servicePath } from '../data/disciplines';
import { digitalWebCopy } from '../data/digitalWebCopy';
import { servicesEditorial } from '../data/servicesEditorial';
import { i18nPilot, useLocale } from '../hooks/useLocale';
import NotFound from './NotFound';

const labels = {
  en: { all: 'All disciplines', scope: 'Scope', capabilities: 'Capabilities', explore: 'Explore disciplines', next: 'Next discipline' },
  es: { all: 'Todas las disciplinas', scope: 'Alcance', capabilities: 'Capacidades', explore: 'Explorar disciplinas', next: 'Siguiente disciplina' },
} satisfies Record<'en' | 'es', Record<string, string>>;

export default function ServiceDetail({ explicitSlug }: { explicitSlug?: string }) {
  const { slug } = useParams();
  const { locale: pathLocale } = useLocale();
  const locale = i18nPilot ? pathLocale : 'es';
  const discipline = findDiscipline(explicitSlug ?? slug);
  if (!discipline) return <NotFound />;

  const { position } = discipline;
  const detail = localizedDetail(discipline, locale);
  const copy = labels[locale];
  const next = disciplines[(disciplines.indexOf(discipline) + 1) % disciplines.length];
  const nextLinkId = `service-detail-next-${discipline.slug}`;

  if (discipline.id === 'digital') {
    return <DigitalWebDetail detail={detail} position={position} next={{
      id: nextLinkId, to: servicePath(next.slug), title: localizedDetail(next, locale).title,
    }} />;
  }

  if (discipline.id === 'design') {
    return <DesignBrandingDetail
      locale={locale}
      disciplineTitle={detail.title}
      availability={positioning[position][locale]}
      capabilities={detail.capabilities}
      scope={detail.scope}
      next={{ id: nextLinkId, to: servicePath(next.slug), title: localizedDetail(next, locale).title }}
    />;
  }

  if (discipline.id === 'illustration') {
    return <IllustrationMangaDetail
      locale={locale}
      disciplineTitle={detail.title}
      positioning={positioning[position][locale]}
      capabilities={detail.capabilities}
      next={{ id: nextLinkId, to: servicePath(next.slug), title: localizedDetail(next, locale).title }}
    />;
  }

  if (discipline.id === '3d') {
    const editorial = servicesEditorial[locale].disciplines;
    return <Visualization3DDetail
      locale={locale}
      disciplineTitle={editorial['3d'].title}
      description={detail.description}
      positioning={positioning[position][locale]}
      capabilities={detail.capabilities}
      scope={detail.scope}
      contactLabel={detail.cta?.label}
      next={{ id: nextLinkId, to: servicePath(next.slug), title: editorial[next.id].title }}
    />;
  }

  if (discipline.id === 'motion') {
    const editorial = servicesEditorial[locale].disciplines;
    return <AnimationMotionDetail
      locale={locale}
      disciplineTitle={editorial.motion.title}
      description={detail.description}
      positioning={positioning[position][locale]}
      scope={detail.scope}
      capabilities={detail.capabilities}
      contactLabel={detail.cta?.label}
      next={{ id: nextLinkId, to: servicePath(next.slug), title: editorial[next.id].title }}
    />;
  }

  if (discipline.id === 'games') {
    return <GamesInteractiveDetail
      locale={locale}
      disciplineTitle={servicesEditorial[locale].disciplines.games.title}
      description={detail.description}
      positioning={positioning[position][locale]}
      scope={detail.scope}
      capabilities={detail.capabilities}
      detailPath={servicePath(discipline.slug)}
      next={{ id: nextLinkId, to: servicePath(next.slug), title: next.id === 'digital' ? digitalWebCopy.detailTitle[locale] : localizedDetail(next, locale).title }}
    />;
  }

  return (
    <div className="bg-akai-black px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pt-36">
      <article lang={locale} className="mx-auto max-w-7xl [overflow-wrap:anywhere]">
        <Link to="/services" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-red-200 underline decoration-red-400/60 underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-300">
          <ArrowLeft size={16} aria-hidden="true" /> {copy.all}
        </Link>
        <header className="mt-9 border-b border-red-900/60 pb-10 sm:pb-14">
          <h1 tabIndex={-1} data-route-focus="" data-route-pop-focus="" className="max-w-5xl text-balance hyphens-auto font-[family-name:var(--kyoru-font-display)] text-4xl font-bold leading-[1.04] tracking-tight text-akai-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-300 sm:text-6xl lg:text-7xl">
            {detail.title}
          </h1>
          <p className="mt-4 text-sm font-semibold text-red-200">{positioning[position][locale]}</p>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-zinc-200">{detail.description}</p>
        </header>
        <div className="grid grid-cols-1 gap-9 py-10 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:gap-16 md:py-14">
          <section aria-labelledby="discipline-scope">
            <h2 id="discipline-scope" className="text-2xl font-semibold">{copy.scope}</h2>
            <p className="mt-4 max-w-prose leading-relaxed text-zinc-300">{detail.scope}</p>
            {detail.cta && (
              <Link to={detail.cta.to} className="akai-btn-secondary mt-6 gap-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                {detail.cta.label} <ArrowRight size={16} aria-hidden="true" />
              </Link>
            )}
          </section>
          <section aria-labelledby="discipline-capabilities">
            <h2 id="discipline-capabilities" className="text-2xl font-semibold">{copy.capabilities}</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-zinc-300 marker:text-red-400">
              {detail.capabilities.map((capability) => <li key={capability}>{capability}</li>)}
            </ul>
          </section>
        </div>
        <nav aria-label={copy.explore} className="border-t border-zinc-700 pt-6">
          <p className="text-sm text-zinc-400">{copy.next}</p>
          <Link id={nextLinkId} data-history-origin to={servicePath(next.slug)} className="inline-flex min-h-11 items-center gap-2 font-semibold text-red-200 underline decoration-red-400/60 underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-300">
            {next.id === 'digital' ? digitalWebCopy.detailTitle[locale] : localizedDetail(next, locale).title} <ArrowRight className="shrink-0" size={16} aria-hidden="true" />
          </Link>
        </nav>
      </article>
    </div>
  );
}
