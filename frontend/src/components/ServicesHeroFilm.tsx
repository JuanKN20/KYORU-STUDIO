import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const poster = '/videos/services-hero-poster.webp';
const film = '/videos/services-hero.web.mp4';
const labels = {
  en: { pause: 'Pause background video', play: 'Play background video' },
  es: { pause: 'Pausar vídeo de fondo', play: 'Reproducir vídeo de fondo' },
};

export default function ServicesHeroFilm({ locale, tools }: { locale: keyof typeof labels; tools: HTMLDivElement | null }) {
  const layerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [allowMotion, setAllowMotion] = useState(false);
  const [pageReady, setPageReady] = useState(false);
  const [pageVisible, setPageVisible] = useState(false);
  const [inView, setInView] = useState(false);
  const [requested, setRequested] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [hasFrame, setHasFrame] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => {
      setAllowMotion(!preference.matches);
      if (preference.matches) setHasFrame(false);
    };
    const syncVisibility = () => setPageVisible(!document.hidden);
    const markReady = () => setPageReady(true);
    syncMotion();
    syncVisibility();
    if (document.readyState === 'complete') markReady();
    else window.addEventListener('load', markReady, { once: true });
    preference.addEventListener('change', syncMotion);
    document.addEventListener('visibilitychange', syncVisibility);

    const observer = typeof IntersectionObserver === 'undefined' ? null :
      new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    if (observer && layerRef.current) observer.observe(layerRef.current);
    else setInView(true);

    return () => {
      observer?.disconnect();
      window.removeEventListener('load', markReady);
      preference.removeEventListener('change', syncMotion);
      document.removeEventListener('visibilitychange', syncVisibility);
    };
  }, []);

  const canPlay = allowMotion && pageReady && pageVisible && inView && !userPaused && !failed;
  const showVideo = allowMotion && requested && !failed;

  useEffect(() => {
    if (canPlay && !requested) setRequested(true);
  }, [canPlay, requested]);

  useEffect(() => {
    const video = videoRef.current;
    if (!showVideo || !video) return;
    if (!canPlay) {
      video.pause();
      return;
    }
    let cancelled = false;
    void video.play().catch((error: unknown) => {
      if (cancelled) return;
      if (error instanceof DOMException && error.name === 'NotAllowedError') setUserPaused(true);
      else if (!(error instanceof DOMException && error.name === 'AbortError')) setFailed(true);
    });
    return () => { cancelled = true; };
  }, [canPlay, showVideo]);

  const action = labels[locale][userPaused ? 'play' : 'pause'];

  return (
    <>
      <div ref={layerRef} className="kyoru-services__film" aria-hidden="true">
        {showVideo && (
          <video
            ref={videoRef}
            src={film}
            poster={poster}
            autoPlay={canPlay}
            muted
            loop
            playsInline
            preload="metadata"
            data-visible={hasFrame}
            onPlaying={() => setHasFrame(true)}
            onError={() => setFailed(true)}
          />
        )}
      </div>
      {showVideo && tools && createPortal(
        <button
          type="button"
          className="kyoru-services__film-control"
          onClick={() => setUserPaused((paused) => !paused)}
        >
          {action}
        </button>,
        tools,
      )}
    </>
  );
}
