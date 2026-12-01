import { useEffect, useRef } from 'react';

const steps = [
  ['00', 'THE UNKNOWN', 'The unknown is where every act of creation begins.'],
  ['01', 'IMAGINE', 'Shaping a possibility into a direction.'],
  ['02', 'DESIGN', 'Turning an idea into structure, language and experience.'],
  ['03', 'BUILD', 'Making it functional, tangible and technically sound.'],
  ['04', 'BRING IT TO LIFE', 'Taking a concept from possibility to something real.'],
];

export default function HomeProcess() {
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = section.current;
    if (!root) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const items = [...root.querySelectorAll<HTMLElement>('.kyoru-making__step')];
    let frame = 0;
    let visible = false;
    const update = () => {
      frame = 0;
      if (motion.matches) { delete root.dataset.activeStage; return; }
      const target = innerHeight * 0.55;
      let active = 0;
      let distance = Infinity;
      items.forEach((item, index) => {
        const rect = item.getBoundingClientRect();
        const next = Math.abs(rect.top + rect.height / 2 - target);
        if (next < distance) { distance = next; active = index; }
      });
      root.dataset.activeStage = String(active);
    };
    const schedule = () => { if (visible && !frame) frame = requestAnimationFrame(update); };
    const change = () => { if (motion.matches) delete root.dataset.activeStage; else schedule(); };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule(); });
    observer.observe(root);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    motion.addEventListener('change', change);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      motion.removeEventListener('change', change);
    };
  }, []);
  return (
    <section ref={section} className="kyoru-process" aria-labelledby="home-process-title">
      <div className="kyoru-making">
        <header className="kyoru-making__header">
          <div className="kyoru-section-index"><span>PROCESS</span></div>
          <h2 id="home-process-title"><span>FROM NOTHING</span>TO SOMETHING.</h2>
          <p>A signal becomes direction, structure and, ultimately, something real.</p>
        </header>
        <div className="kyoru-making__journey">
          <div className="kyoru-making__visual" aria-hidden="true">
            <svg className="kyoru-making__entity" viewBox="0 0 300 300" fill="none">
              <path className="kyoru-making__possibility" d="M55 185L150 70L245 185M75 225L150 105L225 225" />
              <path className="kyoru-making__structure" d="M65 85H235V235H65ZM65 135H235M125 85V235" />
              <path className="kyoru-making__built" d="M75 145H115V225H75ZM135 145H225V175H135ZM135 195H225V225H135Z" />
              <path className="kyoru-making__signal" d="M35 245L265 55" />
              <path className="kyoru-making__point" d="M150 143L157 150L150 157L143 150Z" />
            </svg>
            <span className="kyoru-making__real">REAL.</span>
          </div>
          <ol className="kyoru-making__sequence kyoru-process__sequence">
            {steps.map(([index, title, description], stage) => (
              <li className="kyoru-making__step" data-stage={stage} key={index}>
                <span className="kyoru-making__index">{index}</span>
                <div><h3>{title}</h3><p>{description}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
