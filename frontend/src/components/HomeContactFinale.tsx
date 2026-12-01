import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function HomeContactFinale() {
  return (
    <section className="kyoru-contact-finale" aria-labelledby="home-contact-title">
      <div className="kyoru-invitation">
        <h2 id="home-contact-title">WHAT SHOULD<br /><span>EXIST NEXT?</span></h2>
        <div className="kyoru-invitation__response">
          <p>Tell us what you&apos;re imagining. Let&apos;s shape your next experience, production or original world.</p>
          <Link to="/contact" className="kyoru-invitation__action"><span>START A PROJECT</span><ArrowUpRight size={28} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}
