import { useEffect } from 'react';
import { matchPath } from 'react-router-dom';
import { findDiscipline, servicePath } from '../data/disciplines';
import { servicesEditorial, servicesLocale } from '../data/servicesEditorial';
import { localizedDocument, notFoundMetadata, siteUrl as SITE_URL, socialImageUrl as SOCIAL_IMAGE_URL } from '../data/pilotMetadata';
import { i18nCandidate, i18nPilot } from '../hooks/useLocale';

type RouteMetadataEntry = {
  title: string;
  description: string;
  language: 'en' | 'es';
  locale: 'en_US' | 'es_CO';
};

const routeMetadata: Record<string, RouteMetadataEntry> = {
  '/': {
    title: 'Kyoru Studio | Independent Creative Studio',
    description:
      'Kyoru Studio creates digital experiences, visual productions and original worlds where art, technology and storytelling become one.',
    language: 'en',
    locale: 'en_US',
  },
  '/services': servicesEditorial[servicesLocale].metadata,
  '/trabajos': {
    title: 'Proyectos y producciones originales | Kyoru Studio',
    description:
      'Explora los proyectos, producciones originales y mundos creativos desarrollados por Kyoru Studio.',
    language: 'es',
    locale: 'es_CO',
  },
  '/trabajos/yorutsugi': {
    title: 'YORUTSUGI | Producción original de Kyoru Studio',
    description:
      'Conoce YORUTSUGI, manga original de fantasía y acción producido por Kyoru Studio y actualmente en desarrollo.',
    language: 'es',
    locale: 'es_CO',
  },
  '/estudio': {
    title: 'Estudio creativo y tecnológico | Kyoru Studio',
    description:
      'Conoce el enfoque de Kyoru Studio: creatividad, tecnología y narrativa aplicadas a experiencias digitales y producciones visuales.',
    language: 'es',
    locale: 'es_CO',
  },
  '/juegos': {
    title: 'Videojuegos y experiencias interactivas | Kyoru Studio',
    description:
      'Capacidades de Kyoru Studio para prototipos, mecánicas, narrativa, arte y experiencias interactivas.',
    language: 'es',
    locale: 'es_CO',
  },
  '/contact': {
    title: 'Contacto | Kyoru Studio',
    description:
      'Comparte tu idea o proyecto con Kyoru Studio para iniciar una conversación sobre su dirección creativa y tecnológica.',
    language: 'es',
    locale: 'es_CO',
  },
};

function setMetaContent(selector: string, content: string) {
  const element = document.head.querySelector<HTMLMetaElement>(selector);
  if (element) element.content = content;
}

function setOgAlternate(locale: string | undefined) {
  const current = document.head.querySelector<HTMLMetaElement>('meta[property="og:locale:alternate"]');
  if (!locale) { current?.remove(); return; }
  const meta = current ?? document.createElement('meta');
  meta.setAttribute('property', 'og:locale:alternate');
  meta.content = locale;
  if (!current) document.head.append(meta);
}

function setCanonical(url: string | null) {
  const existingCanonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');

  if (!url) {
    existingCanonical?.remove();
    return;
  }

  const canonical = existingCanonical ?? document.createElement('link');
  canonical.rel = 'canonical';
  canonical.href = url;
  if (!existingCanonical) document.head.append(canonical);
}

type RouteMetadataProps = {
  pathname: string;
};

export default function RouteMetadata({ pathname }: RouteMetadataProps) {
  useEffect(() => {
    document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((link) => link.remove());
    if (i18nPilot) {
      const page = localizedDocument(pathname, i18nCandidate);
      document.title = page.title;
      document.documentElement.lang = page.language;
      setCanonical(page.canonical ?? null);
      setOgAlternate(page.ogAlternate);
      for (const [key, value] of Object.entries(page.tags)) {
        setMetaContent(`meta[${key.startsWith('og:') ? 'property' : 'name'}="${key}"]`, value);
      }
      for (const [lang, href] of Object.entries(page.alternates ?? {})) {
        const link = document.createElement('link');
        link.rel = 'alternate';
        link.hreflang = lang;
        link.href = href;
        document.head.append(link);
      }
      return;
    }
    const detailMatch = matchPath('/services/:slug', pathname);
    const discipline = findDiscipline(detailMatch?.params.slug);
    const metadata: RouteMetadataEntry | undefined = discipline ? {
      title: `${discipline.detail.title} | Kyoru Studio`,
      description: discipline.detail.description,
      language: 'es',
      locale: 'es_CO',
    } : routeMetadata[pathname];
    const isIndexable = Boolean(metadata);
    const fallback = notFoundMetadata('/es');
    const title = metadata?.title ?? fallback.title;
    const description =
      metadata?.description ?? fallback.description;
    const locale = metadata?.locale ?? fallback.locale;

    document.title = title;
    document.documentElement.lang = metadata?.language ?? fallback.language;

    const pageUrl = new URL(discipline ? servicePath(discipline.slug) : pathname, SITE_URL).toString();
    setCanonical(isIndexable ? pageUrl : null);
    setMetaContent('meta[name="robots"]', isIndexable ? 'index,follow' : 'noindex,follow');
    setMetaContent('meta[name="description"]', description);
    setMetaContent('meta[property="og:title"]', title);
    setMetaContent('meta[property="og:description"]', description);
    setMetaContent('meta[property="og:url"]', isIndexable ? pageUrl : SITE_URL);
    setMetaContent('meta[property="og:locale"]', locale);
    setOgAlternate(isIndexable ? (locale === 'en_US' ? 'es_CO' : 'en_US') : undefined);
    setMetaContent('meta[property="og:image"]', SOCIAL_IMAGE_URL);
    setMetaContent('meta[property="og:image:alt"]', metadata ? 'Kyoru Studio logo' : fallback.imageAlt);
    setMetaContent('meta[name="twitter:title"]', title);
    setMetaContent('meta[name="twitter:description"]', description);
    setMetaContent('meta[name="twitter:image"]', SOCIAL_IMAGE_URL);
    setMetaContent('meta[name="twitter:image:alt"]', metadata ? 'Kyoru Studio logo' : fallback.imageAlt);
  }, [pathname]);

  return null;
}
