import { useLocation } from 'react-router-dom';
import { getPilotRoute, localizedPath, pathLocale, type Locale } from '../data/locales';

// Ordinary builds cannot activate bilingual routes. Only the explicit F03 modes may do so.
export const i18nCandidate = !import.meta.env.DEV && import.meta.env.MODE === 'i18n-candidate';
export const i18nPilot = import.meta.env.DEV || import.meta.env.MODE === 'i18n-preview' || i18nCandidate;

export function useLocale() {
  const location = useLocation();
  const route = i18nPilot ? getPilotRoute(location.pathname) : undefined;
  const locale = i18nPilot ? pathLocale(location.pathname) : 'en';
  const link = (to: string) => {
    if (locale === 'en') return to;
    const pathname = to.split(/[?#]/, 1)[0];
    const target = getPilotRoute(pathname);
    return target ? `${localizedPath(target.path, locale)}${to.slice(pathname.length)}` : to;
  };
  const alternative = (next: Locale) => route
    ? `${localizedPath(route.path, next)}${location.search}${location.hash}` : null;
  return { locale, link, alternative };
}
