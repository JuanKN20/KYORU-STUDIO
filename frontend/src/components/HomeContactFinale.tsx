import { homeCopy as t } from '../data/homeCopy';
import { useLocale } from '../hooks/useLocale';
import Link from './PilotLink';
import { ArrowUpRight } from 'lucide-react';

export default function HomeContactFinale() {
  const { locale } = useLocale();
  return (
    <section className="kyoru-contact-finale" aria-labelledby="home-contact-title">
      <div className="kyoru-invitation">
        <h2 id="home-contact-title">{t.should[locale]}<br /><span>{t.exist[locale]}</span></h2>
        <div className="kyoru-invitation__response">
          <p>{t.imagineContact[locale]}</p>
          <Link to="/contact" className="kyoru-invitation__action"><span>{t.contactStart[locale]}</span><ArrowUpRight size={28} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}
