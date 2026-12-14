import type { Localized } from './locales';

type Note = { title: string; body: string };
type Copy = {
  title: string;
  intro: string;
  sequenceCaption: string;
  capabilitiesTitle: string;
  capabilitiesIntro: string;
  capabilityNotes: readonly [string, string, string, string, string];
  studyTitle: string;
  studyIntro: string;
  beats: readonly [Note, Note, Note];
  processTitle: string;
  processIntro: string;
  steps: readonly [Note, Note, Note, Note];
  back: string;
  explore: string;
  next: string;
  navigation: string;
  close: string;
};

// Only artwork already approved for public use belongs in this collection.
export const illustrationMangaMedia = {
  yorutsugi: { src: '/images/Yorutsugi 1.png', width: 1672, height: 941 },
};

export const illustrationMangaCopy = {
  en: {
    title: 'Stories drawn into existence.',
    intro: 'A gesture can tell us who a character is. A change of frame can tell us what they see. We turn both into stories through illustration and sequential art.',
    sequenceCaption: 'A wide frame, a cut, a pause. An abstract sequence, not a page from YORUTSUGI.',
    capabilitiesTitle: 'From a single image to a world.',
    capabilitiesIntro: 'Five practices shape the way a story looks, from the character of one image to the visual rules of an entire setting.',
    capabilityNotes: [
      'Use line, value and color to give a single image its own point of view.',
      'Tell a story across panels, deciding what to show and what the reader infers between frames.',
      'Make a character readable through silhouette, posture and expression before any dialogue appears.',
      'Test visual ideas early, comparing forms, settings and moods before settling on a direction.',
      'Give an imagined setting consistent rules for its places, objects and visual atmosphere.',
    ],
    studyTitle: 'What happens between frames?',
    studyIntro: 'In this conceptual study, the same red form changes scale and position. No dialogue is needed: the reader connects the frames and supplies the movement.',
    beats: [
      { title: 'Establish the space', body: 'Composition and atmosphere: a distant red mark and a wide dark field establish the scale before the eye moves.' },
      { title: 'Cut to a detail', body: 'Framing and expression: the same form fills the frame. The tighter crop changes the emotional emphasis.' },
      { title: 'Leave a pause', body: 'Sequence and rhythm: the mark thins to an edge. The empty space slows the last beat and lets the reader infer what changed.' },
    ],
    processTitle: 'How a story takes visual form.',
    processIntro: 'These stages describe one way to work. The order and techniques can change with the story and its format.',
    steps: [
      { title: 'Narrative & concept', body: 'Decide what the audience needs to understand or feel, and which ideas the images can carry.' },
      { title: 'Visual development', body: 'Explore forms, expressions and settings to find a language that belongs to the story.' },
      { title: 'Composition & sequence', body: 'Choose the point of view, what stays outside the frame, and the pace between images.' },
      { title: 'Production & refinement', body: 'Develop the final images, then review whether clarity, continuity and atmosphere hold together.' },
    ],
    back: 'All disciplines',
    explore: 'Explore YORUTSUGI',
    next: 'Next discipline',
    navigation: 'Explore disciplines',
    close: 'See the work in development.',
  },
  es: {
    title: 'Historias que nacen del dibujo.',
    intro: 'Un gesto puede revelar quién es un personaje. Un cambio de encuadre, lo que ve. Con la ilustración y el arte secuencial convertimos ambos en historia.',
    sequenceCaption: 'Un plano abierto, un corte, una pausa. Una secuencia abstracta, no una página de YORUTSUGI.',
    capabilitiesTitle: 'De una imagen a un mundo.',
    capabilitiesIntro: 'Cinco prácticas dan forma visual a una historia, desde el carácter de una imagen hasta las reglas gráficas de todo un escenario.',
    capabilityNotes: [
      'Dar a una sola imagen un punto de vista propio mediante la línea, los valores tonales y el color.',
      'Narrar entre viñetas: decidir qué mostrar y qué dejar que el lector deduzca entre un cuadro y otro.',
      'Hacer reconocible a un personaje por su silueta, postura y expresión antes de que aparezca el diálogo.',
      'Poner a prueba ideas visuales comparando formas, escenarios y atmósferas antes de fijar una dirección.',
      'Dar a un escenario imaginado reglas coherentes para sus lugares, objetos y atmósfera visual.',
    ],
    studyTitle: '¿Qué sucede entre viñetas?',
    studyIntro: 'En este estudio conceptual, una misma forma roja cambia de escala y posición. No hace falta diálogo: quien lee conecta las viñetas y reconstruye el movimiento.',
    beats: [
      { title: 'Situar la mirada', body: 'Composición y atmósfera: una marca roja distante y un campo oscuro abierto establecen la escala antes de mover la mirada.' },
      { title: 'Cortar al detalle', body: 'Encuadre y expresión: la misma forma llena la viñeta. El recorte más estrecho cambia la intensidad emocional.' },
      { title: 'Dejar una pausa', body: 'Secuencia y ritmo: la marca se reduce a un borde. El espacio vacío ralentiza el último tiempo y deja que el lector deduzca qué cambió.' },
    ],
    processTitle: 'Cómo toma forma visual una historia.',
    processIntro: 'Estas etapas describen una forma de trabajar. El orden y las técnicas pueden cambiar según la historia y su formato.',
    steps: [
      { title: 'Narrativa y concepto', body: 'Definir qué debe entender o sentir el público y qué ideas pueden comunicar las imágenes.' },
      { title: 'Desarrollo visual', body: 'Explorar formas, expresiones y entornos hasta encontrar un lenguaje propio de la historia.' },
      { title: 'Composición y secuencia', body: 'Elegir el punto de vista, qué queda fuera del encuadre y el ritmo entre las imágenes.' },
      { title: 'Producción y refinamiento', body: 'Desarrollar las imágenes finales y revisar que la claridad, la continuidad y la atmósfera se sostengan.' },
    ],
    back: 'Todas las disciplinas',
    explore: 'Explorar YORUTSUGI',
    next: 'Siguiente disciplina',
    navigation: 'Explorar disciplinas',
    close: 'Conoce la obra en desarrollo.',
  },
} satisfies Localized<Copy>;
