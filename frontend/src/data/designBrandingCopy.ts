import type { Localized } from './locales';

type Note = { title: string; body: string };
type Four<T> = readonly [T, T, T, T];
type Copy = {
  back: string; title: string; intro: string; study: string;
  capabilities: string; capabilitiesIntro: string; capabilityNotes: Four<string>;
  system: string; systemIntro: string; systemNotes: Four<Note>;
  applications: string; applicationsIntro: string; print: Note; digital: Note;
  series: string; sampleTitle: string; sampleDetail: string;
  process: string; steps: Four<Note>;
  close: string; contact: string; next: string; navigation: string;
};

export const designBrandingCopy = {
  en: {
    back: 'All disciplines',
    title: 'Identity with intention.',
    intro: 'We bring graphic design, visual identity and art direction together to give a project a recognizable voice, wherever it appears.',
    study: 'Concept study: a motif built on a grid.',
    capabilities: 'Four ways to shape an identity.',
    capabilitiesIntro: 'From the character of a single piece to the decisions that make the whole recognizable.',
    capabilityNotes: [
      'Arrange type, image and space so a piece communicates what matters first.',
      'Define the visual cues that make a project recognizable across formats.',
      'Connect the way a project presents itself with what it wants to stand for.',
      'Set the tone and guide visual decisions so individual pieces feel related.',
    ],
    system: 'The rules behind the look.',
    systemIntro: 'This study uses Kyoru’s type roles and draws on its palette. A geometric motif shows what can change and what should stay recognizable.',
    systemNotes: [
      { title: 'Type', body: 'Display sets the tone; sans-serif carries the practical information.' },
      { title: 'Color', body: 'Near-black and warm white form the base. Carmine marks emphasis.' },
      { title: 'Composition', body: 'A shared grid keeps relationships intact when the format changes.' },
      { title: 'Graphic language', body: 'The same cut and curve can move or change scale without losing their character.' },
    ],
    applications: 'One language, different formats.',
    applicationsIntro: 'Two conceptual studies made for this page. They are not client projects.',
    print: { title: 'Print poster', body: 'The motif opens up while the headline and supporting text hold a clear order.' },
    digital: { title: 'Digital cover', body: 'A tighter frame keeps the motif recognizable and gives the title more room.' },
    series: 'Kyoru Studio / Concept study',
    sampleTitle: 'Form in focus.',
    sampleDetail: 'A study in type, rhythm and contrast.',
    process: 'From intent to application.',
    steps: [
      { title: 'Discovery', body: 'We discuss the context, the audience and what the identity needs to communicate.' },
      { title: 'Concept', body: 'We define a visual direction that gives those needs a clear point of view.' },
      { title: 'Visual system', body: 'We work out how typography, color, layout and graphic elements fit together.' },
      { title: 'Application & delivery', body: 'We test the system in the agreed formats and define the handoff around the project scope.' },
    ],
    close: 'What should your identity communicate?',
    contact: 'Discuss a design project',
    next: 'Next discipline',
    navigation: 'Explore disciplines',
  },
  es: {
    back: 'Todas las disciplinas',
    title: 'Identidad con intención.',
    intro: 'Reunimos diseño gráfico, identidad visual y dirección artística para dar al proyecto una voz reconocible en cada soporte.',
    study: 'Estudio conceptual: un motivo construido sobre una retícula.',
    capabilities: 'Cuatro maneras de dar forma a una identidad.',
    capabilitiesIntro: 'Del carácter de una pieza a las decisiones que hacen reconocible el conjunto.',
    capabilityNotes: [
      'Ordenamos tipografía, imagen y espacio para que cada pieza comunique primero lo esencial.',
      'Definimos los rasgos visuales que permiten reconocer un proyecto en distintos formatos.',
      'Vinculamos la forma de presentar un proyecto con lo que quiere representar.',
      'Marcamos el tono y orientamos las decisiones visuales para dar coherencia al conjunto.',
    ],
    system: 'Las reglas detrás de la forma.',
    systemIntro: 'Este estudio usa los roles tipográficos de Kyoru y toma su paleta como referencia. Un motivo geométrico muestra qué puede cambiar y qué debe seguir siendo reconocible.',
    systemNotes: [
      { title: 'Tipografía', body: 'La fuente display marca el tono; la sans serif sostiene la información práctica.' },
      { title: 'Color', body: 'El negro profundo y el blanco cálido son la base. El carmesí marca el énfasis.' },
      { title: 'Composición', body: 'Una retícula compartida conserva las relaciones al cambiar de formato.' },
      { title: 'Lenguaje gráfico', body: 'El corte y la curva pueden cambiar de posición o escala sin perder su carácter.' },
    ],
    applications: 'Un lenguaje, distintos formatos.',
    applicationsIntro: 'Dos estudios conceptuales hechos para esta página. No son proyectos de clientes.',
    print: { title: 'Afiche impreso', body: 'El motivo gana espacio, mientras el titular y el texto de apoyo conservan su jerarquía.' },
    digital: { title: 'Portada digital', body: 'Un encuadre más estrecho mantiene reconocible el motivo y da más espacio al título.' },
    series: 'Kyoru Studio / Estudio conceptual',
    sampleTitle: 'La forma en foco.',
    sampleDetail: 'Un estudio de tipografía, ritmo y contraste.',
    process: 'De la intención a la aplicación.',
    steps: [
      { title: 'Descubrimiento', body: 'Conversamos sobre el contexto, el público y lo que la identidad necesita comunicar.' },
      { title: 'Conceptualización', body: 'Definimos una dirección visual que responde a esas necesidades con un punto de vista claro.' },
      { title: 'Sistema visual', body: 'Definimos cómo se relacionan la tipografía, el color, la composición y los elementos gráficos.' },
      { title: 'Aplicación y entrega', body: 'Probamos el sistema en los formatos acordados y definimos la entrega según el alcance del proyecto.' },
    ],
    close: '¿Qué debe comunicar tu identidad?',
    contact: 'Conversar sobre un proyecto de diseño',
    next: 'Siguiente disciplina',
    navigation: 'Explorar disciplinas',
  },
} satisfies Localized<Copy>;
