import { digitalWebCopy } from './digitalWebCopy';
import { contactCopy } from './contactCopy';
import { findDiscipline, localizedDetail } from './disciplines';
import { getPilotRoute, localizedPath, pathLocale, pilotPaths, type Locale, type PilotPath } from './locales';
import { servicesEditorial } from './servicesEditorial';
import { publicCopy } from './remainingPublicCopy';
import { yorutsugiEditorial } from './yorutsugi';

export const siteUrl = 'https://kyorustudio.com';
export const socialImageUrl = `${siteUrl}/images/Kyoru/Logo%20Kyoru.png`;

type Entry = { title: string; description: string };
const metadata: Partial<Record<PilotPath, Record<Locale, Entry>>> = {
  '/': {
    en: { title: 'Kyoru Studio | Independent Creative Studio', description: 'Kyoru Studio creates digital experiences, visual productions and original worlds where art, technology and storytelling become one.' },
    es: { title: 'Kyoru Studio | Estudio creativo independiente', description: 'Kyoru Studio crea experiencias digitales, producciones visuales y mundos originales que reúnen arte, tecnología y narrativa.' },
  },
  '/services': { en: servicesEditorial.en.metadata, es: servicesEditorial.es.metadata },
  '/contact': {
    en: { title: contactCopy.metaTitle.en, description: contactCopy.metaDescription.en },
    es: { title: contactCopy.metaTitle.es, description: contactCopy.metaDescription.es },
  },
  '/services/digital-web': {
    en: { title: `${digitalWebCopy.detailTitle.en} | Kyoru Studio`, description: digitalWebCopy.detailDescription.en },
    es: { title: `${digitalWebCopy.detailTitle.es} | Kyoru Studio`, description: digitalWebCopy.detailDescription.es },
  },
  '/trabajos': {
    en: { title: 'Projects & original productions | Kyoru Studio', description: 'Explore the projects, original productions and creative worlds developed by Kyoru Studio.' },
    es: { title: 'Proyectos y producciones originales | Kyoru Studio', description: 'Explora los proyectos, producciones originales y mundos creativos desarrollados por Kyoru Studio.' },
  },
  '/trabajos/yorutsugi': {
    en: { title: 'YORUTSUGI | An original Kyoru Studio production', description: yorutsugiEditorial.en.description },
    es: { title: 'YORUTSUGI | Producción original de Kyoru Studio', description: yorutsugiEditorial.es.description },
  },
  '/estudio': {
    en: { title: 'Creative & technology studio | Kyoru Studio', description: 'Learn how Kyoru Studio brings creativity, technology and storytelling together in digital experiences and visual productions.' },
    es: { title: 'Estudio creativo y tecnológico | Kyoru Studio', description: 'Conoce el enfoque de Kyoru Studio: creatividad, tecnología y narrativa aplicadas a experiencias digitales y producciones visuales.' },
  },
  '/juegos': {
    en: { title: 'Games & interactive experiences | Kyoru Studio', description: 'Explore Kyoru Studio’s practice in prototyping, gameplay mechanics, storytelling, art and interactive experiences.' },
    es: { title: 'Videojuegos y experiencias interactivas | Kyoru Studio', description: 'Capacidades de Kyoru Studio para prototipos, mecánicas, narrativa, arte y experiencias interactivas.' },
  },
};

export function pilotMetadata(pathname: string) {
  const route = getPilotRoute(pathname);
  if (!route) return undefined;
  const { locale: language, path } = route;
  const discipline = path.startsWith('/services/') ? findDiscipline(path.slice('/services/'.length)) : undefined;
  const detail = discipline ? localizedDetail(discipline, language) : undefined;
  const entry = metadata[path]?.[language] ?? (detail ? { title: `${detail.title} | Kyoru Studio`, description: detail.description } : undefined);
  if (!entry) return undefined;
  const canonical = `${siteUrl}${localizedPath(path, language)}`;
  const en = `${siteUrl}${localizedPath(path, 'en')}`;
  const es = `${siteUrl}${localizedPath(path, 'es')}`;
  return {
    ...entry, language, canonical,
    locale: language === 'es' ? 'es_CO' as const : 'en_US' as const,
    imageAlt: language === 'es' ? 'Logotipo de Kyoru Studio' : 'Kyoru Studio logo',
    alternates: { en, es, 'x-default': en },
  };
}

export function notFoundMetadata(pathname: string) {
  const language = pathLocale(pathname);
  const t = publicCopy('notFound', language);
  return {
    title: `${t('title')} | Kyoru Studio`, description: t('description'), language,
    locale: language === 'es' ? 'es_CO' as const : 'en_US' as const,
    imageAlt: language === 'es' ? 'Logotipo de Kyoru Studio' : 'Kyoru Studio logo',
  };
}

export function localizedDocument(pathname: string, allowIndexing: boolean) {
  const route = pilotMetadata(pathname);
  const page = route ?? notFoundMetadata(pathname);
  return {
    title: page.title,
    language: page.language,
    canonical: route?.canonical,
    alternates: route?.alternates,
    ogAlternate: route ? (page.language === 'en' ? 'es_CO' : 'en_US') : undefined,
    tags: {
      robots: route && allowIndexing ? 'index,follow' : 'noindex,follow',
      description: page.description,
      'og:title': page.title,
      'og:description': page.description,
      'og:url': route?.canonical ?? siteUrl,
      'og:locale': page.locale,
      'og:image': socialImageUrl,
      'og:image:alt': page.imageAlt,
      'twitter:title': page.title,
      'twitter:description': page.description,
      'twitter:image': socialImageUrl,
      'twitter:image:alt': page.imageAlt,
    },
  };
}

export function localizedPublicPaths() {
  return pilotPaths.flatMap((path) => [localizedPath(path, 'en'), localizedPath(path, 'es')]);
}
