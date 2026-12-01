import { useEffect, useRef, useState } from 'react';

// Supply only approved media in the multimedia phase. Omitted today: no request or fake controls.
type ShowreelMedia = {
  src: string;
  poster: string;
  alternative: string;
  captions: { src: string; language: string; label: string }[];
};

export default function HomeShowreel({ media }: { media?: ShowreelMedia }) {
  const stage = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');

  useEffect(() => {
    const element = stage.current;
    if (!element || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      element.dataset.inView = String(entry.isIntersecting);
      if (!entry.isIntersecting) video.current?.pause();
    }, { threshold: 0.15 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="kyoru-showreel" aria-labelledby="home-showreel-title">
      <div className="kyoru-screening">
        <header className="kyoru-screening__header">
          <h2 id="home-showreel-title">KYORU <span>IN MOTION.</span></h2>
          <p>Image, sound and motion brought together as a single experience.</p>
        </header>
        <div ref={stage} className="kyoru-screening__stage" data-kyoru-media-slot="showreel" data-media-state={media ? status : 'pending'}>
          {media ? (
            <>
              <video key={media.src} ref={video} controls playsInline preload="none" poster={media.poster} aria-label="Kyoru Studio official showreel" aria-describedby="showreel-alternative"
                onLoadStart={() => setStatus('loading')} onLoadedData={() => setStatus('ready')} onError={() => setStatus('error')}>
                <source src={media.src} />
                {media.captions.map((track) => <track key={track.language} kind="captions" src={track.src} srcLang={track.language} label={track.label} />)}
                Your browser does not support embedded video.
              </video>
              <p className="kyoru-screening__feedback" role="status">{status === 'loading' ? 'Loading the showreel…' : status === 'error' ? 'The showreel could not be loaded. Please try again later.' : ''}</p>
            </>
          ) : (
            <div className="kyoru-screening__pending">
              <p className="kyoru-screening__status">OFFICIAL SHOWREEL<br /><strong>IN DEVELOPMENT</strong></p>
            </div>
          )}
        </div>
        <div className="kyoru-screening__notes">
          <p id="showreel-alternative">{media ? media.alternative : 'Our official showreel is in development. There is no reel available to play yet.'}</p>
        </div>
      </div>
    </section>
  );
}
