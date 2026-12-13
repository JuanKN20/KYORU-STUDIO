import { homeCopy as t } from '../data/homeCopy';
import { useLocale } from '../hooks/useLocale';
import Link from './PilotLink';
import { ArrowRight } from 'lucide-react';

export default function HomeStudio() {
  const { locale } = useLocale();
  return (
    <section className="kyoru-studio" aria-labelledby="home-studio-title">
      <div className="kyoru-practice">
        <h2 id="home-studio-title" className="kyoru-practice__manifesto">
          <span>{t.art[locale]} <i aria-hidden="true">×</i></span>{' '}
          <strong>{t.technology[locale]} <i aria-hidden="true">×</i></strong>{' '}
          <span>{t.narrative[locale]}</span>
        </h2>
        <p className="kyoru-practice__description">{t.studioIntro[locale]}</p>
        <Link to="/estudio" className="kyoru-inline-action kyoru-practice__action"><span>{t.meet[locale]}</span><span className="kyoru-inline-action__line" aria-hidden="true" /><ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
