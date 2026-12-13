import { publicCopy } from '../data/remainingPublicCopy';
import { i18nPilot, useLocale } from '../hooks/useLocale';
import React from 'react';
import { useLocation } from 'react-router-dom';
import Link from '../components/PilotLink';

const NotFound: React.FC = () => {
  const location = useLocation();
  // Keep the existing Spanish production 404 while the pilot remains local.
  const { locale: current } = useLocale();
  const locale = i18nPilot ? current : 'es';
  const t = publicCopy('notFound', locale);

  return (
    <div className="akai-page [overflow-wrap:anywhere]" lang={locale}>
      <section className="akai-panel p-6 text-center md:p-10">
        <p className="text-xs uppercase tracking-[0.24em] text-red-300">{t('code')}</p>
        <h1 tabIndex={-1} data-route-focus="" className="mt-3 text-3xl font-bold text-white md:text-4xl">{t('title')}</h1>
        <p className="mx-auto mt-3 max-w-3xl text-sm text-zinc-300 md:text-base">
          {t('lead')} <span className="inline-block max-w-full break-all font-semibold text-red-200">{location.pathname}</span> {t('body')}
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to="/" className="akai-btn-primary">
            {t('home')}
          </Link>
          <Link to="/services" className="akai-btn-secondary">
            {t('services')}
          </Link>
          <Link to="/contact" className="akai-btn-secondary">
            {t('contact')}
          </Link>
        </div>
      </section>
    </div>
  );
};

export default NotFound;
