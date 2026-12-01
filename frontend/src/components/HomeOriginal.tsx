import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { yorutsugi } from '../data/yorutsugi';

export default function HomeOriginal() {
  return (
    <section className="kyoru-original" aria-labelledby="home-original-title">
      <div className="kyoru-ip">
        <header className="kyoru-ip__header">
          <div className="kyoru-section-index"><span>KYORU ORIGINAL</span></div>
          <p className="kyoru-ip__status">A WORLD IN DEVELOPMENT</p>
        </header>
        <div className="kyoru-ip__story">
          <h2 id="home-original-title">{yorutsugi.title}</h2>
          <p>YORUTSUGI is Kyoru Studio&apos;s first original production: a fantasy-action manga currently in development.</p>
        </div>
        <div className="kyoru-ip__composition">
          <div className="kyoru-ip__manuscript" aria-hidden="true" data-kyoru-media-slot="yorutsugi-world">
            <span className="kyoru-ip__margin">ORIGINAL / 001</span>
            <span className="kyoru-ip__world">A WORLD<br />TAKING<br /><em>SHAPE.</em></span>
            <span className="kyoru-ip__folio">ART × TECHNOLOGY × STORY</span>
          </div>
          <div className="kyoru-ip__details">
            <ul className="kyoru-ip__territories" aria-label="YORUTSUGI creative territories">
              <li><strong>MANGA</strong><span>Original format</span></li>
              <li><strong>ANIMATION</strong><span>Future exploration</span></li>
              <li><strong>WORLD</strong><span>Visual worldbuilding</span></li>
              <li><strong>CHARACTERS</strong><span>Character design</span></li>
            </ul>
            <dl className="kyoru-ip__metadata">
              <div><dt>FORMAT</dt><dd>ORIGINAL MANGA</dd></div>
              <div><dt>GENRE</dt><dd>FANTASY / ACTION</dd></div>
              <div><dt>STATUS</dt><dd>IN DEVELOPMENT</dd></div>
            </dl>
            <Link to={yorutsugi.route} className="kyoru-inline-action kyoru-ip__action"><span>EXPLORE THE WORLD</span><span className="kyoru-inline-action__line" aria-hidden="true" /><ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
