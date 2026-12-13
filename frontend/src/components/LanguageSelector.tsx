import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Globe } from 'lucide-react';
import { localePreferenceKey, type Locale } from '../data/locales';
import { i18nPilot, useLocale } from '../hooks/useLocale';
import '../styles/language-selector.css';

const choices = { en: 'English', es: 'Español' } satisfies Record<Locale, string>;

export default function LanguageSelector({ onNavigate }: { onNavigate?: () => void }) {
  const { locale, alternative } = useLocale();
  const { pathname } = useLocation();
  const disclosureRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (!i18nPilot) return;
    const closeOutside = (event: PointerEvent) => {
      const disclosure = disclosureRef.current;
      if (disclosure?.open && !event.composedPath().includes(disclosure)) disclosure.open = false;
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, []);
  if (!i18nPilot) return null;

  // The URL identifies the current language even on a 404, but that page has no alternate.
  const active = locale;
  const languageLabel = locale === 'es' ? 'Idioma' : 'Language';
  const preferred = (() => {
    try { return localStorage.getItem(localePreferenceKey); } catch { return null; }
  })();

  const originId = onNavigate ? 'mobile-navigation-trigger' : 'desktop-language-trigger';
  return <details ref={disclosureRef} className="kyoru-language" lang={active ?? locale} key={pathname} onBlur={(event) => {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
  }} onKeyDown={(event) => {
    if (event.key !== 'Escape' || !event.currentTarget.open) return;
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.open = false;
    event.currentTarget.querySelector('summary')?.focus();
  }}>
    <summary id={onNavigate ? undefined : originId} aria-label={`${languageLabel}${active ? `: ${choices[active]}` : ''}`}>
      <Globe className="kyoru-language__globe" aria-hidden="true" size={14} />
      <span>{onNavigate ? languageLabel : null}{onNavigate && active ? ' / ' : ''}{active?.toUpperCase() ?? (onNavigate ? '' : languageLabel)}</span>
      <ChevronDown className="kyoru-language__chevron" aria-hidden="true" size={13} />
    </summary>
    <div className="kyoru-language__options">
      {(['en', 'es'] as const).map((next) => {
        const to = alternative(next);
        if (!to || next === active) return <span key={next} lang={next} aria-current={next === active ? 'true' : undefined}>{choices[next]}</span>;
        return <Link key={next} lang={next} hrefLang={next} to={to} data-locale-origin={originId} onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          try { localStorage.setItem(localePreferenceKey, next); } catch { /* storage is optional */ }
          const disclosure = event.currentTarget.closest('details');
          if (!onNavigate && event.detail === 0) disclosure?.querySelector('summary')?.focus({ preventScroll: true });
          disclosure?.removeAttribute('open');
          onNavigate?.();
        }}>{choices[next]}</Link>;
      })}
      {!alternative(locale) ? <p lang={active === 'es' ? 'es' : 'en'}>{active === 'es' ? 'Esta página aún no tiene una versión alternativa.' : 'This page does not have an alternate language version yet.'}</p> : null}
      {(preferred === 'en' || preferred === 'es') && preferred !== active && alternative(locale) ? <p>{locale === 'es' ? 'Preferencia guardada:' : 'Saved preference:'} <span lang={preferred}>{choices[preferred]}</span></p> : null}
    </div>
  </details>;
}
