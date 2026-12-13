import { homeCopy as t } from '../data/homeCopy';
import { useLocale } from '../hooks/useLocale';
import Link from './PilotLink';
import { ArrowRight } from 'lucide-react';
import { yorutsugi } from '../data/yorutsugi';

export default function HomeOriginal() {
  const { locale } = useLocale();
  return (
    <section className="kyoru-original" aria-labelledby="home-original-title">
      <div className="kyoru-ip">
        <header className="kyoru-ip__header">
          <div className="kyoru-section-index"><span>{t.kyoruOriginal[locale]}</span></div>
          <p className="kyoru-ip__status">{t.worldStatus[locale]}</p>
        </header>
        <div className="kyoru-ip__story">
          <h2 id="home-original-title">{yorutsugi.title}</h2>
          <p>{t.originalIntro[locale]}</p>
        </div>
        <div className="kyoru-ip__composition">
          <div className="kyoru-ip__manuscript" aria-hidden="true" data-kyoru-media-slot="yorutsugi-world">
            <span className="kyoru-ip__margin">ORIGINAL / 001</span>
            <span className="kyoru-ip__world">{t.aWorld[locale]}<br />{t.taking[locale]}<br /><em>{t.shapeEnd[locale]}</em></span>
            <span className="kyoru-ip__folio">{t.brandWords[locale]}</span>
          </div>
          <div className="kyoru-ip__details">
            <ul className="kyoru-ip__territories" aria-label={t.territories[locale]}>
              <li><strong>MANGA</strong><span>{t.formatOriginal[locale]}</span></li>
              <li><strong>{t.animation[locale]}</strong><span>{t.future[locale]}</span></li>
              <li><strong>{t.world[locale]}</strong><span>{t.worldbuilding[locale]}</span></li>
              <li><strong>{t.characters[locale]}</strong><span>{t.characterDesign[locale]}</span></li>
            </ul>
            <dl className="kyoru-ip__metadata">
              <div><dt>{t.format[locale]}</dt><dd>{t.manga[locale]}</dd></div>
              <div><dt>{t.genre[locale]}</dt><dd>{t.fantasy[locale]}</dd></div>
              <div><dt>{t.status[locale]}</dt><dd>{t.developing[locale]}</dd></div>
            </dl>
            <Link to={yorutsugi.route} className="kyoru-inline-action kyoru-ip__action"><span>{t.exploreWorld[locale]}</span><span className="kyoru-inline-action__line" aria-hidden="true" /><ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
