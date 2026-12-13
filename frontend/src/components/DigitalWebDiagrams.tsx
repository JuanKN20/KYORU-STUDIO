import type { Locale } from '../data/locales';
import { digitalWebCopy as t } from '../data/digitalWebCopy';
import { Fragment, useState } from 'react';

const concepts = ["sitemap","landing","flow","interface","response"] as const;

const drawings = (locale: Locale) => ({
  sitemap: <><path d="M240 56v39m-136 32V95h272v32m-136-32v32M232 95h16" /><rect className="digital-svg-accent" x="188" y="16" width="104" height="40" /><text x="240" y="41">{t.diagramHome[locale]}</text>{[t.diagramStudio[locale], t.diagramServices[locale], t.diagramContact[locale]].map((name, i) => <g key={name} transform={`translate(${48 + i * 136} 127)`}><rect width="112" height="57" /><text x="56" y="28">{name}</text><path d="M33 41h46m-46 7h32" /></g>)}</>,
  landing: <><path d="M95 18h290v167H95zM95 40h290M95 85h290M95 128h290M108 29h13m7 0h13M195 72h90M47 59v93m-7-10 7 10 7-10" /><text x="240" y="64">{t.diagramMessage[locale]}</text><text x="240" y="114">{t.diagramEvidence[locale]}</text><rect className="digital-svg-accent" x="178" y="137" width="124" height="37" /><text x="240" y="161">{t.diagramAction[locale]}</text></>,
  flow: <><path d="M135 72h77m46 0h70m-92 23v51h92m-10-81 10 7-10 7m0 60 10 7-10 7m-82-58-24-23 24-23 22 23z" /><rect x="22" y="48" width="113" height="48" /><text x="79" y="77">{t.diagramInput[locale]}</text><text x="236" y="79">?</text><rect className="digital-svg-accent" x="328" y="48" width="130" height="48" /><text x="393" y="77">{t.diagramOutcome[locale]}</text><rect x="328" y="122" width="130" height="48" /><text x="393" y="151">{t.diagramReview[locale]}</text></>,
  interface: <><rect x="51" y="18" width="378" height="166" /><path d="M51 58h378M164 58v126M70 127h71m-71 15h55M183 115h219m-219 14h148M365 35h14m9 0h14" /><text x="240" y="44">{t.diagramNav[locale]}</text><text x="107" y="108">{t.diagramMenu[locale]}</text><text x="288" y="101">{t.diagramContent[locale]}</text><rect className="digital-svg-accent" x="296" y="141" width="106" height="30" /><text x="349" y="162">{t.diagramControl[locale]}</text></>,
  response: <><rect x="19" y="64" width="122" height="56" /><text x="80" y="98">{t.diagramAction[locale]}</text><rect x="179" y="64" width="122" height="56" /><text x="240" y="98">{t.diagramEvent[locale]}</text><rect className="digital-svg-accent" x="339" y="64" width="122" height="56" /><text x="400" y="98">{t.diagramResponse[locale]}</text><path d="M141 92h38m-8-6 8 6-8 6m130-6h38m-8-6 8 6-8 6M400 120v44H80v-44m-7 10 7-10 7 10" /></>,
});

export function CapabilityIndex({ locale }: { locale: Locale }) {
  const [selected, setSelected] = useState(0);

  return <fieldset className="kyoru-digital__selector">
    <legend className="sr-only">{t.select[locale]}</legend>
    <div className="kyoru-digital__index">
    {concepts.map((concept, index) => {
      const open = selected === index;
      const id = `digital-example-${index}`;
      return <Fragment key={concept}>
        <label className="kyoru-digital__choice">
          <input type="radio" name="digital-capability" checked={open} aria-controls={id}
            onChange={() => setSelected(index)} />
          <span id={`${id}-label`}>{t[`${concept}Label`][locale]}</span>
        </label>
        <div className="kyoru-digital__example" id={id} role="region" aria-labelledby={`${id}-label`} hidden={!open}>
          <figure>
              <svg viewBox="0 0 480 200" fill="none" aria-hidden="true" focusable="false">{drawings(locale)[concept]}</svg>
              <figcaption>{t.diagram[locale]} · {t[`${concept}Caption`][locale]}</figcaption>
            </figure>
            <p>{t[`${concept}Body`][locale]}</p>
            <p>{t[`${concept}Use`][locale]}</p>
        </div>
      </Fragment>;
    })}
    </div>
  </fieldset>;
}

const processMarks = [
  <><circle cx="25" cy="24" r="13" /><circle cx="25" cy="24" r="5" /><path d="M35 34l12 12M25 5v7M6 24h7" /></>,
  <><path d="M7 9h42v34H7zM7 19h42M20 19v24M25 27h17m-17 7h10" /><path d="M10 14h5" /></>,
  <><path d="M17 13 6 25l11 12m22-24 11 12-11 12M33 9l-9 34" /></>,
  <><path d="M14 10h28v37H14zM20 30l5 5 11-13M20 16h12" /><path d="M24 46v5m8-5v5" /></>,
];

export function ProcessMark({ step }: { step: number }) {
  return <svg viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeWidth="1.6"
    aria-hidden="true" focusable="false">{processMarks[step]}</svg>;
}
