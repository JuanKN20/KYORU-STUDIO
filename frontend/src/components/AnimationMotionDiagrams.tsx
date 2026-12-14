import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { animationMotionCopy } from '../data/animationMotionCopy';
import type { Locale } from '../data/locales';

const lastFrame = 24;
const duration = 2000;
const reduceQuery = '(prefers-reduced-motion: reduce)';
const sampleTimes = [0, .25, .5, .75, 1];
// Circular arc: an equal change of angle covers an equal length, unlike an ellipse.
const point = (progress: number) => {
  const angle = (2 * progress - 1) * .73;
  return { x: 240 + 278 * Math.sin(angle), y: 316 - 278 * Math.cos(angle) };
};
const start = point(0), end = point(1);
const arc = `M ${start.x} ${start.y} A 278 278 0 0 1 ${end.x} ${end.y}`;
const interpolate = (time: number, eased: boolean) => eased ? time * time * (3 - 2 * time) : time;

export function MotionContactSheet() {
  return (
    <svg className="kyoru-motion__contact-sheet" viewBox="0 0 480 154" aria-hidden="true" focusable="false">
      <path className="kyoru-motion__sheet-rule" d="M10 14H470M10 133H470M10 14V22M470 14V22M10 124V133M470 124V133" />
      <path className="kyoru-motion__arc" d={arc} />
      {Array.from({ length: 9 }, (_, i) => {
        const { x, y } = point(interpolate(i / 8, true));
        return <circle key={i} className="kyoru-motion__ghost" cx={x} cy={y} r={i % 4 === 0 ? 4 : 1.65} />;
      })}
      {[0, .25, .5, .75, 1].map((time, i) => {
        const { x, y } = point(interpolate(time, true));
        return <path key={time} className="kyoru-motion__sheet-tick" d={`M ${x} ${y + 11} V 126`} opacity={i % 4 === 0 ? '.8' : '.4'} />;
      })}
      <g transform="translate(240 38) rotate(-45)"><rect className="kyoru-motion__sheet-pose" x="-13" y="-13" width="26" height="26" /></g>
      <path className="kyoru-motion__sheet-rule" d="M63 133v9m17-9v4m17-4v4m18-4v4m18-4v4m18-4v9m18-9v4m18-4v4m18-4v4m18-4v4m18-4v9m18-9v4m18-4v4m18-4v4m18-4v4m18-4v9m18-9v4m18-4v4m18-4v4m17-4v4m18-4v9" />
    </svg>
  );
}

function MotionTrack({ progress, eased }: { progress: number; eased: boolean }) {
  const { x, y } = point(progress);
  return (
    <svg className="kyoru-motion__track" viewBox="0 19 480 104" aria-hidden="true" focusable="false">
      <path className="kyoru-motion__arc" d={arc} />
      {sampleTimes.map(time => {
        const { x, y } = point(interpolate(time, eased));
        return <circle key={time} className="kyoru-motion__sample" cx={x} cy={y} r="4" />;
      })}
      <g data-motion-position={progress.toFixed(4)} transform={`translate(${x} ${y}) rotate(-45)`}>
        <rect className="kyoru-motion__track-pose" x="-9" y="-9" width="18" height="18" />
      </g>
    </svg>
  );
}

export function MotionComparison({ locale }: { locale: Locale }) {
  const t = animationMotionCopy[locale];
  const [frame, setFrame] = useState(6);
  const [playing, setPlaying] = useState(false);
  const [reduced, setReduced] = useState(() => typeof window !== 'undefined' && window.matchMedia(reduceQuery).matches);

  useEffect(() => {
    const preference = window.matchMedia(reduceQuery);
    function sync(event: MediaQueryListEvent) {
      setReduced(event.matches);
      if (event.matches) setPlaying(false);
    }
    preference.addEventListener('change', sync);
    return () => preference.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!playing || reduced) return;
    let raf: number;
    let startTime: number | undefined;
    let lastSample = 0;
    function tick(now: number) {
      startTime ??= now;
      const sample = Math.min(lastFrame, Math.floor((now - startTime) * lastFrame / duration));
      if (sample !== lastSample) {
        lastSample = sample;
        setFrame(sample);
      }
      if (sample === lastFrame) setPlaying(false);
      else raf = requestAnimationFrame(tick);
    }
    function onVisibility() { if (document.hidden) setPlaying(false); }
    document.addEventListener('visibilitychange', onVisibility);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [playing, reduced]);

  const linear = frame / lastFrame;
  const eased = interpolate(linear, true);
  const percent = (value: number) => Math.round(value * 100);

  return (
    <div className="kyoru-motion__demo" data-playing={playing}>
      <div className="kyoru-motion__tracks">
        {[
          { name: t.linear, note: t.linearNote, progress: linear, eased: false },
          { name: t.eased, note: t.easedNote, progress: eased, eased: true },
        ].map(track => (
          <figure key={track.name}>
            <div className="kyoru-motion__track-heading"><strong>{track.name}</strong><span>{t.position(percent(track.progress))}</span></div>
            <MotionTrack progress={track.progress} eased={track.eased} />
            <figcaption>{track.note}</figcaption>
          </figure>
        ))}
      </div>
      <div className="kyoru-motion__controls">
        <div className="kyoru-motion__scrub">
          <div className="kyoru-motion__scrub-label"><label htmlFor="motion-frame">{t.frame}</label><span aria-hidden="true">{frame} / {lastFrame}</span></div>
          <input id="motion-frame" type="range" min={0} max={lastFrame} step={1} value={frame}
            aria-describedby="motion-frame-hint" aria-valuetext={t.frameValue(frame, lastFrame, percent(linear), percent(eased))}
            onChange={(event) => { setPlaying(false); setFrame(event.currentTarget.valueAsNumber); }} />
          <p id="motion-frame-hint">{reduced ? t.reduced : t.frameHint}</p>
        </div>
        <button id="motion-play" type="button" disabled={reduced}
          onClick={() => { if (playing) setPlaying(false); else { setFrame(0); setPlaying(true); } }}>
          {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
          <span className="kyoru-motion__play-label"><span aria-hidden="true">{t.play}</span><span>{playing ? t.pause : t.play}</span></span>
        </button>
      </div>
    </div>
  );
}
