import { homeCopy as t } from '../data/homeCopy';
import { useLocale } from '../hooks/useLocale';
import { useState } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import Link from './PilotLink';
import { ArrowUpRight, Plus } from 'lucide-react';

import { disciplines, homeDisciplineCopy, positioning, servicePath } from '../data/disciplines';
import { servicesEditorial } from '../data/servicesEditorial';
import { entryKeyFor, lastCommittedEntry, readEntry, rememberEntry } from '../services/navigationMemory';

export default function HomeCapabilities() {
  const location = useLocation();
  const key = entryKeyFor(location);
  const navigation = useNavigationType();
  const previous = lastCommittedEntry();
  const saved = navigation === 'POP' ? readEntry(key)?.discipline
    : navigation === 'REPLACE' && previous?.pathname === location.pathname ? readEntry(previous.key)?.discipline
    : undefined;
  return <CapabilitiesAccordion key={key} entryKey={key} initialActive={saved === undefined ? 'digital' : saved} />;
}

function CapabilitiesAccordion({ entryKey, initialActive }: { entryKey: string; initialActive: string | null }) {
  const { locale } = useLocale();
  const [active, setActive] = useState(initialActive);
  const selected = disciplines.find((item) => item.id === active);
  const getCopy = (item: (typeof disciplines)[number]) => homeDisciplineCopy(item, locale, servicesEditorial.es.disciplines[item.id].title);
  const preview = selected ? getCopy(selected) : undefined;

  const toggle = (id: string) => {
    const next = active === id ? null : id;
    rememberEntry(entryKey, { discipline: next });
    setActive(next);
  };

  return (
    <section id="home-capabilities" className="kyoru-capabilities kyoru-capabilities--editorial" aria-labelledby="capabilities-title">
      <div className="kyoru-capabilities__inner">
        <header className="kyoru-capabilities__heading">
          <div className="kyoru-section-index"><span>{t.capabilities[locale]}</span></div>
          <div><h2 id="capabilities-title">{t.create[locale]}</h2><p className="kyoru-disciplines__intro">{t.six[locale]}</p></div>
        </header>
        <div className="kyoru-disciplines">
          <div className="kyoru-disciplines__list">
            {disciplines.map((item) => {
              const open = active === item.id;
              const copy = getCopy(item);
              return (
                <div className="kyoru-discipline" key={item.id}>
                  <h3><button type="button" id={`discipline-${item.id}`} aria-expanded={open} aria-controls={`discipline-panel-${item.id}`} onClick={() => toggle(item.id)}>
                    <span>{copy.title}</span><Plus aria-hidden="true" className={open ? 'is-open' : ''} />
                  </button></h3>
                  <div id={`discipline-panel-${item.id}`} role="region" aria-labelledby={`discipline-${item.id}`} aria-hidden={!open} className={`kyoru-discipline__panel${open ? ' is-open' : ''}`}>
                    <div><div className="kyoru-discipline__body"><p>{copy.description}</p><ul>{copy.areas.map((area) => <li key={area}>{area}</li>)}</ul><Link id={`capability-explore-${item.id}`} data-history-origin to={servicePath(item.slug)} tabIndex={open ? 0 : -1}>{copy.explore} <ArrowUpRight aria-hidden="true" size={16} /></Link></div></div>
                  </div>
                </div>
              );
            })}
          </div>
          <aside className="kyoru-disciplines__preview" aria-label={t.practice[locale]}>
            <div key={active ?? 'closed'} className="kyoru-disciplines__preview-copy"><p className="kyoru-disciplines__label">{preview?.title ?? t.vision[locale]}</p><p className="kyoru-disciplines__statement">{preview?.headline ?? t.oneMedium[locale]}</p><p>{preview?.panel ?? t.choose[locale]}</p>{selected && <p className="kyoru-disciplines__label">{positioning[selected.position][locale]}</p>}</div>
            <div className="kyoru-disciplines__technology"><h3>{t.applied[locale]}</h3><p>{t.appliedIntro[locale]}</p></div>
          </aside>
        </div>
        <p className="kyoru-disciplines__footer">{t.looking[locale]} <Link id="capability-explore-all" data-history-origin to="/services">{t.allServices[locale]} <ArrowUpRight aria-hidden="true" size={16} /></Link></p>
      </div>
    </section>
  );
}
