import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const primaryLinks = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/trabajos', label: 'Projects' },
  { to: '/estudio', label: 'Studio' },
  { to: '/contact', label: 'Contact' },
];

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="kyoru-footer">
      <div className="kyoru-end__inner">
        <div className="kyoru-end__brand">
          <Link to="/" className="kyoru-end__wordmark" aria-label="Kyoru Studio — Home">
            KYORU STUDIO
          </Link>
          <p>An independent studio for digital experiences, visual productions and original worlds.</p>
        </div>

        <div className="kyoru-end__columns">
          <nav className="kyoru-end__nav" aria-label="Footer navigation">
            <h2>NAVIGATION</h2>
            <ul>
              {primaryLinks.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <section className="kyoru-end__original" aria-labelledby="footer-productions-title">
            <h2 id="footer-productions-title">ORIGINAL PRODUCTION</h2>
            <Link to="/trabajos/yorutsugi">
              <span>
                <strong>YORUTSUGI</strong>
                <small>IN DEVELOPMENT</small>
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </section>
        </div>

        <div className="kyoru-end__bottom">
          <p>© {year} Kyoru Studio. All rights reserved.</p>
          <p>ART × TECHNOLOGY × STORY</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
