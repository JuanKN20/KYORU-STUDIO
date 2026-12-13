import React from 'react';
import Link from './PilotLink';
import { shellCopy as t } from '../data/shellCopy';
import { useLocale } from '../hooks/useLocale';
import { ArrowRight } from 'lucide-react';

const primaryLinks = [
  { to: '/', label: 'home' },
  { to: '/services', label: 'services' },
  { to: '/trabajos', label: 'projects' },
  { to: '/estudio', label: 'studio' },
  { to: '/contact', label: 'contact' },
] as const;

const Footer: React.FC = () => {
  const { locale } = useLocale();
  const year = new Date().getFullYear();

  return (
    <footer lang={locale} className="kyoru-footer">
      <div className="kyoru-end__inner">
        <div className="kyoru-end__brand">
          <Link to="/" className="kyoru-end__wordmark" aria-label={t.footerHome[locale]}>
            KYORU STUDIO
          </Link>
          <p>{t.about[locale]}</p>
        </div>

        <div className="kyoru-end__columns">
          <nav className="kyoru-end__nav" aria-label={t.footerNav[locale]}>
            <h2>{t.nav[locale]}</h2>
            <ul>
              {primaryLinks.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{t[item.label][locale]}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <section className="kyoru-end__original" aria-labelledby="footer-productions-title">
            <h2 id="footer-productions-title">{t.original[locale]}</h2>
            <Link to="/trabajos/yorutsugi">
              <span>
                <strong>YORUTSUGI</strong>
                <small>{t.development[locale]}</small>
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </section>
        </div>

        <div className="kyoru-end__bottom">
          <p>© {year} Kyoru Studio. {t.rights[locale]}</p>
          <p>{t.descriptor[locale]}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
