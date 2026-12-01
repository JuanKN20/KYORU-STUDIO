import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function HomeStudio() {
  return (
    <section className="kyoru-studio" aria-labelledby="home-studio-title">
      <div className="kyoru-practice">
        <h2 id="home-studio-title" className="kyoru-practice__manifesto">
          <span>ART <i aria-hidden="true">×</i></span>{' '}
          <strong>TECHNOLOGY <i aria-hidden="true">×</i></strong>{' '}
          <span>STORY</span>
        </h2>
        <p className="kyoru-practice__description">Kyoru Studio is an independent creative multimedia studio bringing design, illustration and creative direction together with development, interactive experiences and creative technology to shape narratives, characters and original worlds.</p>
        <Link to="/estudio" className="kyoru-inline-action kyoru-practice__action"><span>MEET THE STUDIO</span><span className="kyoru-inline-action__line" aria-hidden="true" /><ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
