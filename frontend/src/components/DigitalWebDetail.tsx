import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { disciplines } from '../data/disciplines';
import { CapabilityIndex, ProcessMark } from './DigitalWebDiagrams';
import '../styles/digital-web.css';

type Props = {
  detail: (typeof disciplines)[number]['detail'];
  availability: string;
  next: { id: string; to: string; title: string };
};

const projectRoutes = [
  { to: '/', name: 'Inicio', note: 'Una entrada editorial al trabajo y las producciones del estudio.' },
  { to: '/services', name: 'Servicios', note: 'Un índice que conserva el contexto de cada disciplina.' },
] as const;

const process = [
  { title: 'Descubrimiento', description: 'Acordar qué debe resolver el sitio, para quién y qué contenido necesita.' },
  { title: 'Diseño y experiencia', description: 'Organizar la información, definir recorridos y probar la interfaz antes de construirla.' },
  { title: 'Desarrollo e integración', description: 'Convertir el diseño en una web adaptable e integrar las funciones acordadas.' },
  { title: 'Validación y entrega', description: 'Revisar los recorridos, el teclado y distintos tamaños de pantalla antes de la entrega.' },
] as const;

export default function DigitalWebDetail({ detail, availability, next }: Props) {
  return (
    <article className="kyoru-digital" lang="es">
      <header className="kyoru-digital__hero">
        <div className="kyoru-digital__rail">
          <Link to="/services" className="kyoru-digital__link">
            <ArrowLeft aria-hidden="true" /> Todas las disciplinas
          </Link>
          <div className="kyoru-digital__hero-grid">
            <h1 tabIndex={-1} data-route-focus="" data-route-pop-focus="">
              Ideas que se <em>vuelven interactivas.</em>
            </h1>
            <div className="kyoru-digital__brief">
              <p className="kyoru-digital__status">{detail.title} <span aria-hidden="true">/</span> {availability}</p>
              <p>{detail.description}</p>
              {detail.cta && <Link className="kyoru-digital__link" to={detail.cta.to}>
                {detail.cta.label} <ArrowUpRight aria-hidden="true" />
              </Link>}
            </div>
          </div>
          <figure className="kyoru-digital__responsive">
            <div className="kyoru-digital__screens">
              <div className="kyoru-digital__desktop-shot">
                <span aria-hidden="true">Escritorio</span>
                <img src="/images/Kyoru/digital-web-home-desktop.webp" width={1280} height={800} fetchPriority="high" decoding="async" alt="Inicio de Kyoru Studio en escritorio, con navegación horizontal y la película al lado del titular." />
              </div>
              <div className="kyoru-digital__mobile-shot">
                <span aria-hidden="true">Móvil</span>
                <img src="/images/Kyoru/digital-web-home-mobile.webp" width={390} height={844} decoding="async" alt="El mismo inicio en móvil: menú compacto, titular y contenido audiovisual apilados." />
              </div>
            </div>
            <figcaption>KYORU WEB · Inicio en escritorio y móvil</figcaption>
          </figure>
        </div>
      </header>

      <section className="kyoru-digital__capabilities" aria-labelledby="digital-capabilities">
        <div className="kyoru-digital__rail">
          <div>
            <h2 id="digital-capabilities">Capacidades digitales</h2>
            <p>{detail.scope}</p>
          </div>
          <CapabilityIndex capabilities={detail.capabilities} />
        </div>
      </section>

      <section className="kyoru-digital__case" aria-labelledby="digital-case">
        <div className="kyoru-digital__rail kyoru-digital__split">
          <div>
            <h2 id="digital-case">La web de<br />Kyoru Studio.</h2>
            <p className="kyoru-digital__status">Proyecto propio</p>
            <p>La plataforma del estudio reúne trabajo creativo, servicios y mundos originales en una misma experiencia. La composición se adapta a pantallas pequeñas sin perder el recorrido entre disciplinas y contacto.</p>
            <dl className="kyoru-digital__case-notes">
              <div><dt>Multidispositivo</dt><dd>La navegación se adapta al espacio disponible.</dd></div>
              <div><dt>Implementación</dt><dd>El índice de servicios conecta cada disciplina con su propio detalle.</dd></div>
              <div><dt>Accesibilidad</dt><dd>Navegación por teclado y alternativa estática al movimiento.</dd></div>
            </dl>
          </div>
          <figure className="kyoru-digital__case-shot">
            <img src="/images/Kyoru/digital-web-services-desktop.webp" width={1280} height={800} loading="lazy" decoding="async" alt="Servicios de Kyoru Studio en escritorio, con el Hero Film, los enlaces de entrada y el comienzo del índice de disciplinas." />
            <figcaption>KYORU WEB · Índice de servicios</figcaption>
          </figure>
          <nav className="kyoru-digital__routes" aria-label="Recorrido por el proyecto propio">
            <ul role="list">
              {projectRoutes.map(({ to, name, note }) => (
                <li key={to}>
                  <Link to={to} className="kyoru-digital__route">
                    <span className="kyoru-digital__route-name">{name}</span>
                    <span className="kyoru-digital__route-note">{note}</span>
                    <ArrowUpRight aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <section className="kyoru-digital__method" aria-labelledby="digital-method">
        <div className="kyoru-digital__rail">
          <h2 id="digital-method">Del propósito a la entrega.</h2>
          <p>Una propuesta de trabajo que ajustamos al alcance de cada proyecto.</p>
          <ol className="kyoru-digital__steps" role="list">
            {process.map((step, index) => (
              <li key={step.title}>
                <span aria-hidden="true">0{index + 1}</span>
                <ProcessMark step={index} />
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {detail.cta && <section className="kyoru-digital__contact" aria-labelledby="digital-contact">
        <div className="kyoru-digital__rail kyoru-digital__split">
          <div>
            <h2 id="digital-contact">¿Qué necesita hacer tu web?</h2>
            <p>Cuéntanos a quién quieres llegar y qué debería poder hacer en el sitio.</p>
          </div>
          <Link to={detail.cta.to} className="kyoru-digital__link">
            {detail.cta.label} <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </section>}

      <nav className="kyoru-digital__rail kyoru-digital__next" aria-label="Explorar disciplinas">
        <p>Siguiente disciplina</p>
        <Link id={next.id} data-history-origin to={next.to} className="kyoru-digital__link">
          {next.title} <ArrowRight aria-hidden="true" />
        </Link>
      </nav>
    </article>
  );
}
