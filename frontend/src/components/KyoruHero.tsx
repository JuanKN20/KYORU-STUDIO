import { homeCopy as t } from '../data/homeCopy';
import { useLocale } from '../hooks/useLocale';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from './PilotLink';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import KyoruIntro from './KyoruIntro';

const KYORU_INTRO_SESSION_KEY = 'kyoru-intro-seen-v1';
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

const shouldPlayKyoruIntro = () => {
  if (typeof window === 'undefined') return false;

  try {
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return false;
    return window.sessionStorage.getItem(KYORU_INTRO_SESSION_KEY) !== 'true';
  } catch {
    return false;
  }
};

const shouldPlayAmbientVideo = () => {
  if (typeof window === 'undefined') return false;
  return !window.matchMedia(REDUCED_MOTION_QUERY).matches;
};

const KyoruHero: React.FC = () => {
  const { locale } = useLocale();
  const [introActive, setIntroActive] = useState(shouldPlayKyoruIntro);
  const [heroVideoPlaying, setHeroVideoPlaying] = useState(false);
  const [ambientVideoAllowed, setAmbientVideoAllowed] = useState(shouldPlayAmbientVideo);
  const [ambientVideoPlaying, setAmbientVideoPlaying] = useState(false);
  const [ambientFallback, setAmbientFallback] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const ambientVideoRef = useRef<HTMLVideoElement>(null);
  const filmRef = useRef<HTMLVideoElement>(null);
  const disableIntro = useCallback(() => setIntroActive(false), []);

  useEffect(() => {
    const motionQuery = window.matchMedia(REDUCED_MOTION_QUERY);
    const handleMotionPreference = () => {
      setAmbientVideoAllowed(!motionQuery.matches);
      if (motionQuery.matches) setAmbientVideoPlaying(false);
    };

    handleMotionPreference();
    motionQuery.addEventListener('change', handleMotionPreference);
    return () => motionQuery.removeEventListener('change', handleMotionPreference);
  }, []);

  useEffect(() => {
    const video = ambientVideoRef.current;
    if (!ambientVideoAllowed || !video) return;
    let disposed = false;
    let frameId: number | undefined;
    let paintId: number | undefined;
    const reveal = () => {
      if (!disposed && video.readyState >= 2) {
        setAmbientVideoPlaying(true);
        setAmbientFallback(false);
        window.clearTimeout(timeout);
      }
    };
    const frameReady = () => {
      if (frameId !== undefined) video.cancelVideoFrameCallback(frameId);
      if ('requestVideoFrameCallback' in video) frameId = video.requestVideoFrameCallback(reveal);
      else paintId = window.requestAnimationFrame(reveal);
    };
    const fail = () => {
      if (!disposed) {
        setAmbientVideoPlaying(false);
        setAmbientFallback(true);
      }
    };
    const timeout = window.setTimeout(fail, 8000);
    video.addEventListener('playing', frameReady);
    video.addEventListener('error', fail);
    if (!video.paused && video.readyState >= 2) frameReady();
    return () => {
      disposed = true;
      window.clearTimeout(timeout);
      if (frameId !== undefined) video.cancelVideoFrameCallback(frameId);
      if (paintId !== undefined) window.cancelAnimationFrame(paintId);
      video.removeEventListener('playing', frameReady);
      video.removeEventListener('error', fail);
    };
  }, [ambientVideoAllowed]);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || typeof IntersectionObserver === 'undefined') return;

    let inView = true;
    const syncPlayback = () => {
      const active = inView && !document.hidden && !motionPaused && !window.matchMedia(REDUCED_MOTION_QUERY).matches;
      hero.dataset.atmosphereActive = String(active);
      for (const video of [ambientVideoRef.current, filmRef.current]) {
        if (!video) continue;
        if (active) void video.play().catch(() => {
          if (video === ambientVideoRef.current) setAmbientFallback(true);
        });
        else video.pause();
      }
    };
    const observer = new IntersectionObserver(
      ([entry]) => { inView = entry.isIntersecting; syncPlayback(); },
      { rootMargin: '12% 0px' },
    );

    observer.observe(hero);
    syncPlayback();
    document.addEventListener('visibilitychange', syncPlayback);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', syncPlayback);
    };
  }, [ambientVideoAllowed, motionPaused]);

  return (
    <section
      ref={heroRef}
      data-atmosphere-active="true"
      data-motion-paused={motionPaused ? 'true' : 'false'}
      className={`kyoru-immersive-hero${introActive ? ' kyoru-immersive-hero--intro' : ''}`}
      aria-labelledby="home-hero-title"
    >
      <div className="kyoru-immersive-hero__viewport">
        <KyoruIntro active={introActive} sessionKey={KYORU_INTRO_SESSION_KEY} onStorageUnavailable={disableIntro} />

        <div
          className="kyoru-immersive-hero__atmosphere"
          data-ambient-video-playing={ambientVideoPlaying ? 'true' : 'false'}
          data-static-fallback={!ambientVideoAllowed || ambientFallback ? 'true' : 'false'}
          aria-hidden="true"
        >
          <span className="kyoru-immersive-hero__moon-scene" />
          {ambientVideoAllowed && (
            <video
              ref={ambientVideoRef}
              className="kyoru-immersive-hero__ambient-video"
              src="/videos/Cinematic 1.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              tabIndex={-1}
            />
          )}
        </div>

        <div className="kyoru-immersive-hero__inner">
          <div className="kyoru-immersive-hero__title-frame">
            <h1 id="home-hero-title" tabIndex={-1} data-route-focus="" className="kyoru-immersive-hero__title">
              <span className="kyoru-immersive-hero__title-line kyoru-immersive-hero__title-line--imagine">
                <span>{t.imagine[locale]}</span> <span>{t.beyond[locale]}</span>
              </span>
              <span className="kyoru-immersive-hero__title-line kyoru-immersive-hero__title-line--build">
                <span>{t.build[locale]}</span> <span>{t.whats[locale]}</span> <span>{t.next[locale]}</span>
              </span>
            </h1>
          </div>

          <div
            className="kyoru-immersive-hero__media"
            data-video-playing={heroVideoPlaying ? 'true' : 'false'}
            aria-hidden="true"
          >
            <div className="kyoru-immersive-hero__media-frame">
              <div className="kyoru-immersive-hero__fallback">
                <span className="kyoru-immersive-hero__fallback-word kyoru-immersive-hero__fallback-word--unknown">{t.unknown[locale]}</span>
                <span className="kyoru-immersive-hero__fallback-word kyoru-immersive-hero__fallback-word--real">{t.real[locale]}</span>
                <span className="kyoru-immersive-hero__fallback-origin" />
                <span className="kyoru-immersive-hero__fallback-line" />
              </div>
              <video
                ref={filmRef}
                className="kyoru-immersive-hero__video"
                src="/videos/Video 1 Home.web.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                tabIndex={-1}
                onPlaying={() => setHeroVideoPlaying(true)}
                onError={() => setHeroVideoPlaying(false)}
              />
            </div>
          </div>

          <div className="kyoru-immersive-hero__support">
            <p className="kyoru-immersive-hero__copy">
              <span>{t.ideas[locale]}</span>
              <span>
                {t.shape[locale]}
              </span>
            </p>

            <div className="kyoru-immersive-hero__actions">
              <Link to="/trabajos" className="kyoru-action kyoru-action--explore">
                <span>{t.exploreWork[locale]}</span>
                <span className="kyoru-action__line" aria-hidden="true" />
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/contact" className="kyoru-action kyoru-action--commercial">
                <span>{t.startProject[locale]}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <button type="button" className="kyoru-motion-control" aria-pressed={motionPaused} onClick={() => setMotionPaused((paused) => !paused)}>
              {motionPaused ? t.resume[locale] : t.pause[locale]}
            </button>
          </div>

          <div className="kyoru-immersive-hero__handoff" aria-hidden="true">
            <span>{t.theUnknown[locale]}</span>
            <i />
            <span>{t.becomesReal[locale]}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default KyoruHero;
