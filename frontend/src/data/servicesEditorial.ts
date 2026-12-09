type Localized<T> = { en: T; es: T };
export const servicesLocale = 'en' satisfies keyof Localized<unknown>;
export const serviceDisciplines = ['digital', 'design', 'illustration', '3d', 'motion', 'games'] as const;
export type ServiceDiscipline = (typeof serviceDisciplines)[number];

type PageCopy = {
  metadata: { title: string; description: string; language: 'en' | 'es'; locale: 'en_US' | 'es_CO' };
  hero: [string, string];
  intro: string;
  explore: string;
  talk: string;
  signal: [string, string, string];
  index: string;
  indexIntro: string;
  contact: string;
  invitation: string;
  contactAction: string;
  disciplines: Record<ServiceDiscipline, { title: string; summary: string }>;
};

export const servicesEditorial: Localized<PageCopy> = {
  en: {
    metadata: {
      title: 'Creative services & disciplines | Kyoru Studio',
      description: 'Explore Kyoru Studio’s work across web development, 3D, motion, visual identity, original manga and interactive research.',
      language: 'en', locale: 'en_US',
    },
    hero: ['Make the imagined', 'tangible.'],
    intro: 'We design and build digital experiences, 3D worlds and moving images. Art, technology and storytelling shape how we work.',
    explore: 'Explore the disciplines', talk: 'Let’s talk', signal: ['Art', 'Technology', 'Story'],
    index: 'Six disciplines. A shared practice.',
    indexIntro: 'From client work to original worlds and experiments. Each discipline has its own scope and availability.',
    contact: 'What should take shape next?',
    invitation: 'Tell us what you’re imagining and what it needs to do.',
    contactAction: 'Start a project',
    disciplines: {
      digital: { title: 'Digital & Web', summary: 'Websites, interfaces and interactive digital products designed around how people use them.' },
      design: { title: 'Design & Branding', summary: 'Visual identities and art direction that give a project a distinct, consistent language.' },
      illustration: { title: 'Illustration & Manga', summary: 'Characters and fictional worlds shaped through illustration and sequential storytelling.' },
      '3d': { title: '3D & Visualization', summary: 'Models, rendered environments and interactive spaces that make spatial ideas tangible.' },
      motion: { title: 'Animation & Motion', summary: 'Animated and audiovisual pieces that bring rhythm and movement to an idea.' },
      games: { title: 'Games & Interactive', summary: 'An experimental practice exploring game prototypes, interactive narratives and playable worlds.' },
    },
  },
  es: {
    metadata: {
      title: 'Servicios y disciplinas creativas | Kyoru Studio',
      description: 'Conoce el trabajo de Kyoru Studio en desarrollo web, 3D, animación, identidad visual, manga original e investigación interactiva.',
      language: 'es', locale: 'es_CO',
    },
    hero: ['Dale forma a', 'lo imaginado.'],
    intro: 'Diseñamos y construimos experiencias digitales, mundos 3D e imágenes en movimiento. El arte, la tecnología y la narrativa orientan nuestro trabajo.',
    explore: 'Explorar disciplinas', talk: 'Hablemos', signal: ['Arte', 'Tecnología', 'Narrativa'],
    index: 'Seis disciplinas. Una práctica compartida.',
    indexIntro: 'De los proyectos para clientes a los mundos originales y la experimentación. Cada disciplina tiene su propio alcance y disponibilidad.',
    contact: '¿Qué quieres hacer realidad?',
    invitation: 'Cuéntanos qué imaginas y qué necesitas lograr.',
    contactAction: 'Presentar mi proyecto',
    disciplines: {
      digital: { title: 'Digital y Web', summary: 'Sitios, interfaces y productos digitales interactivos diseñados en torno a quienes los usan.' },
      design: { title: 'Diseño e Identidad Visual', summary: 'Identidad visual y dirección artística para dar a cada proyecto un lenguaje propio y coherente.' },
      illustration: { title: 'Ilustración y Manga', summary: 'Personajes y mundos de ficción que toman forma mediante la ilustración y la narrativa secuencial.' },
      '3d': { title: '3D y Visualización', summary: 'Modelos, entornos renderizados y espacios interactivos que materializan ideas tridimensionales.' },
      motion: { title: 'Animación y Movimiento', summary: 'Piezas animadas y audiovisuales que dan ritmo y movimiento a una idea.' },
      games: { title: 'Videojuegos e Interactividad', summary: 'Práctica experimental centrada en prototipos de juegos, narrativas interactivas y mundos jugables.' },
    },
  },
};
