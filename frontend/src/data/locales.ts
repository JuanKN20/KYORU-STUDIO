import { disciplines, servicePath } from './disciplines';

export type Locale = 'en' | 'es';
export type Localized<T> = Record<Locale, T>;

export const corePublicPaths = ['/', '/services', '/contact', '/trabajos', '/trabajos/yorutsugi', '/estudio', '/juegos'] as const;
export const pilotPaths = [...corePublicPaths, ...disciplines.map(({ slug }) => servicePath(slug))] as const;
export type PilotPath = (typeof pilotPaths)[number];

export function localizedPath(path: PilotPath, locale: Locale) {
  return locale === 'en' ? path : path === '/' ? '/es' : `/es${path}`;
}

export function getPilotRoute(pathname: string): { path: PilotPath; locale: Locale } | undefined {
  const clean = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  const locale = pathLocale(clean);
  const path = locale === 'es' ? clean.slice(3) || '/' : clean;
  const known = pilotPaths.find((candidate) => candidate === path);
  return known ? { path: known, locale } : undefined;
}

export function pathLocale(pathname: string): Locale {
  return /^\/es(?:\/|$)/i.test(pathname) ? 'es' : 'en';
}

export const localePreferenceKey = 'kyoru-preferred-locale';
