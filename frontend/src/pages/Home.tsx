import { homeCopy as t } from '../data/homeCopy';
import { useLocale } from '../hooks/useLocale';
import React, { useEffect, useRef } from 'react';
import Link from '../components/PilotLink';
import { ArrowRight } from 'lucide-react';
import KyoruHero from '../components/KyoruHero';
import HomeCapabilities from '../components/HomeCapabilities';
import HomeOriginal from '../components/HomeOriginal';
import HomeProcess from '../components/HomeProcess';
import HomeStudio from '../components/HomeStudio';
import HomeShowreel from '../components/HomeShowreel';
import HomeContactFinale from '../components/HomeContactFinale';
import { yorutsugi } from '../data/yorutsugi';

const Home: React.FC = () => {
  const { locale } = useLocale();
  const selectedWorkRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const feature = selectedWorkRef.current;
    if (!feature) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let visible = true;
    const update = () => {
      frame = 0;
      if (motion.matches) {
        feature.style.removeProperty('--work-reveal');
        feature.style.removeProperty('--work-offset');
        return;
      }
      const bounds = feature.getBoundingClientRect();
      const height = window.innerHeight;
      const clamp = (value: number) => Math.max(0, Math.min(1, value));
      const entry = clamp((height - bounds.top) / (height * 0.5));
      const exit = clamp(bounds.bottom / (height * 0.35));
      const visibility = Math.min(entry, exit);
      feature.style.setProperty('--work-reveal', String(0.3 + visibility * 0.7));
      feature.style.setProperty('--work-offset', `${((1 - entry) * 12 - (1 - exit) * 8).toFixed(1)}px`);
    };
    const schedule = () => { if (visible && !motion.matches && !frame) frame = window.requestAnimationFrame(update); };
    const observer = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible && frame) { window.cancelAnimationFrame(frame); frame = 0; }
      schedule();
    }, { rootMargin: '20% 0px' });
    observer?.observe(feature);
    const changeMotion = () => { update(); };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    motion.addEventListener('change', changeMotion);
    update();
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      motion.removeEventListener('change', changeMotion);
      observer?.disconnect();
      feature.style.removeProperty('--work-reveal');
      feature.style.removeProperty('--work-offset');
    };
  }, []);

  return (
    <div className="w-full" lang={locale}>
      <KyoruHero />

      <section className="kyoru-selected-work kyoru-selected-work--world" aria-labelledby="selected-work-title">
        <div className="kyoru-selected-work__inner">
          <div className="kyoru-section-index">
            <span>{t.selected[locale]}</span>
          </div>

          <article ref={selectedWorkRef} className="kyoru-selected-work__feature">
            <div className="kyoru-selected-work__field">
              <img className="kyoru-selected-work__art" src="/images/Yorutsugi 1.png"
                alt={t.selectedAlt[locale]}
                width={1672} height={941} loading="lazy" decoding="async" />
            </div>

            <div className="kyoru-selected-work__content">
              <p className="kyoru-selected-work__eyebrow">{t.original[locale]}</p>
              <h2 id="selected-work-title" className="kyoru-selected-work__title">YORUTSUGI</h2>
              <p className="kyoru-selected-work__type">{t.selectedKind[locale]}</p>
              <p className="kyoru-selected-work__status">{t.selectedStatus[locale]}</p>
              <p className="kyoru-selected-work__description">
                {t.selectedIntro[locale]}
              </p>
              <Link to={yorutsugi.route} className="kyoru-inline-action">
                <span>{t.exploreYorutsugi[locale]}</span>
                <span className="kyoru-inline-action__line" aria-hidden="true" />
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </section>

      <HomeCapabilities />

      <HomeOriginal />
      <HomeProcess />

      <HomeStudio />
      <HomeShowreel />

      <HomeContactFinale /></div>
  );
};

export default Home;
