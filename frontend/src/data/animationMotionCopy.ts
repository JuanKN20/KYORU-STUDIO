import type { Localized } from './locales';

type Note = { title: string; body: string };
type Four<T> = readonly [T, T, T, T];
type Application = 'story' | 'identity' | 'audiovisual' | 'digital';
type Poster = { src: `/${string}.${'webp' | 'avif'}`; width: number; height: number; alt: Localized<string> };
type Production = {
  id: string;
  title: Localized<string>;
  description: Localized<string>;
  application: Application;
  kind: '2d' | '3d' | 'motion-graphics' | 'audiovisual' | 'storyboard' | 'frames' | 'showreel';
  status: 'review' | 'approved';
  poster: Poster;
  video?: { src: `/${string}.${'mp4' | 'webm'}`; durationSeconds: number; captions?: Localized<`/${string}.vtt`>; transcript?: Localized<string> };
  projectPath?: `/${string}`;
};

// No public production has been selected for this page. Only approved entries are rendered.
export const motionProductions: readonly Production[] = [];
export const motionApplications: readonly Application[] = ['story', 'identity', 'audiovisual', 'digital'];

type Copy = {
  title: string; back: string; contact: string; heroCaption: string; heroStart: string; heroEnd: string;
  capabilitiesTitle: string; capabilities: Four<string>;
  studyTitle: string; studyIntro: string;
  linear: string; eased: string; linearNote: string; easedNote: string; frame: string; frameHint: string;
  play: string; pause: string; reduced: string;
  frameValue: (frame: number, last: number, linear: number, eased: number) => string;
  position: (value: number) => string;
  principles: readonly [Note, Note, Note, Note];
  applicationsTitle: string; applicationsIntro: string; applications: Record<Application, Note>;
  processTitle: string; steps: Four<Note>;
  closeTitle: string; closeBody: string; next: string; navigation: string;
};

export const animationMotionCopy = {
  en: {
    title: 'Stories brought to life.', back: 'All disciplines', contact: 'Discuss an animation project',
    heroCaption: 'A trajectory held in stills. The gap between positions suggests how the form will move.',
    heroStart: 'First pose', heroEnd: 'Last pose',
    capabilitiesTitle: 'What movement adds.',
    capabilities: [
      'In 2D, poses and drawings establish gesture and rhythm. In 3D, volume, staging and camera movement also shape the shot.',
      'Use typography, shapes and visual sequences to guide attention, explain a relationship or carry an identity.',
      'Bring visual direction, movement and editing together around what the piece needs to communicate.',
      'Shape short visual sequences for a particular digital setting, where format and reading time affect the rhythm.',
    ],
    studyTitle: 'Same path. Different rhythm.',
    studyIntro: 'In this conceptual study, two marks share the same path, start and finish. Compare them at the same frame to see how spacing changes the pace.',
    linear: 'Linear', eased: 'Ease-in-out', linearNote: 'Equal spacing between samples.', easedNote: 'Closer at the ends; farther apart in the middle.',
    frame: 'Frame', frameHint: 'Drag the slider or use the arrow keys to compare one frame at a time.',
    play: 'Play once', pause: 'Pause', reduced: 'Reduced motion: use the frame selector to compare still positions.',
    frameValue: (frame, last, linear, eased) => `Frame ${frame} of ${last}. Linear: ${linear}% of the path. Ease-in-out: ${eased}%.`,
    position: value => `${value}% of path`,
    principles: [
      { title: 'Keyframes & trajectory', body: 'Keyframes anchor the first and last poses. The red arc is the path both marks follow between them.' },
      { title: 'Timing & spacing', body: 'Timing sets how long the move takes. Spacing sets how far the mark travels in each equal time interval.' },
      { title: 'Interpolation', body: 'It determines the positions between keyframes. Linear timing covers equal distances; ease-in-out changes the distance from one frame to the next.' },
      { title: 'Acceleration & rhythm', body: 'The eased mark accelerates away from the start and decelerates before the finish, although both marks arrive together.' },
    ],
    applicationsTitle: 'Motion in context.',
    applicationsIntro: 'The story, audience and medium determine whether movement explains, guides attention or sets a tone.',
    applications: {
      story: { title: 'Animated storytelling', body: 'Use 2D or 3D animation to communicate an action, a change of mood or a point of view.' },
      identity: { title: 'Motion graphics', body: 'Give type, symbols or visual information a reading order over time.' },
      audiovisual: { title: 'Audiovisual pieces', body: 'Build a sequence around the relationship between shots, movement and editorial rhythm.' },
      digital: { title: 'Animated digital content', body: 'Adapt a visual idea to the duration, scale and context in which it will be seen.' },
    },
    processTitle: 'From story to final frame.',
    steps: [
      { title: 'Concept & story', body: 'Define what needs to be understood or felt and where movement can carry that meaning.' },
      { title: 'Storyboard & planning', body: 'Work out the shots, beats and transitions before deciding how to produce them.' },
      { title: 'Animation & production', body: 'Develop the motion and build the visual sequence around the agreed direction.' },
      { title: 'Refinement & delivery', body: 'Review timing, continuity and legibility, and prepare the result for its intended setting.' },
    ],
    closeTitle: 'What should move, and why?', closeBody: 'Tell us what the piece needs to communicate and where it will be seen. That gives us a starting point for the scope.',
    next: 'Next discipline', navigation: 'Explore disciplines',
  },
  es: {
    title: 'Historias que cobran vida.', back: 'Todas las disciplinas', contact: 'Consultar un proyecto de animación',
    heroCaption: 'Una trayectoria dibujada en fotogramas. La distancia entre posiciones sugiere cómo se moverá la forma.',
    heroStart: 'Primera pose', heroEnd: 'Última pose',
    capabilitiesTitle: 'Lo que aporta el movimiento.',
    capabilities: [
      'En 2D, las poses y el dibujo definen el gesto y el ritmo. En 3D, el volumen, la puesta en escena y la cámara también construyen el plano.',
      'Usar tipografía, formas y secuencias visuales para guiar la atención, explicar una relación o expresar una identidad.',
      'Reunir dirección visual, movimiento y montaje en torno a lo que necesita comunicar la pieza.',
      'Dar forma a secuencias visuales breves para un entorno digital concreto, donde el formato y el tiempo de lectura condicionan el ritmo.',
    ],
    studyTitle: 'Misma trayectoria. Otro ritmo.',
    studyIntro: 'En este estudio conceptual, dos marcas comparten trayectoria, inicio y final. Compáralas en el mismo fotograma para ver cómo el espaciado cambia el ritmo.',
    linear: 'Lineal', eased: 'Aceleración suave', linearNote: 'La distancia entre muestras es constante.', easedNote: 'Más juntas en los extremos; más separadas en el centro.',
    frame: 'Fotograma', frameHint: 'Arrastra el control o usa las flechas del teclado para comparar fotograma a fotograma.',
    play: 'Reproducir una vez', pause: 'Pausar', reduced: 'Movimiento reducido: usa el selector para comparar posiciones estáticas.',
    frameValue: (frame, last, linear, eased) => `Fotograma ${frame} de ${last}. Lineal: ${linear} % de la trayectoria. Suave: ${eased} %.`,
    position: value => `${value} % del recorrido`,
    principles: [
      { title: 'Fotogramas clave y trayectoria', body: 'Los fotogramas clave fijan la primera y la última pose. El arco rojo es el camino que ambas marcas siguen entre ellas.' },
      { title: 'Tiempo y espaciado', body: 'El tiempo define cuánto dura el movimiento. El espaciado define cuánto avanza la marca en cada intervalo igual de tiempo.' },
      { title: 'Interpolación', body: 'Calcula las posiciones entre fotogramas clave. La lineal recorre distancias iguales; la suave cambia la distancia de un fotograma al siguiente.' },
      { title: 'Aceleración y ritmo', body: 'La marca suave acelera al salir y frena antes de llegar, aunque las dos marcas terminan juntas.' },
    ],
    applicationsTitle: 'Movimiento en contexto.',
    applicationsIntro: 'La historia, el público y el medio determinan si el movimiento explica, orienta la mirada o marca un tono.',
    applications: {
      story: { title: 'Narrativa animada', body: 'Usar animación 2D o 3D para comunicar una acción, un cambio de ánimo o un punto de vista.' },
      identity: { title: 'Gráficos en movimiento', body: 'Dar a la tipografía, los símbolos o la información visual un orden de lectura en el tiempo.' },
      audiovisual: { title: 'Piezas audiovisuales', body: 'Construir una secuencia desde la relación entre planos, movimiento y ritmo de montaje.' },
      digital: { title: 'Contenido digital animado', body: 'Adaptar una idea visual a la duración, la escala y el contexto en que se verá.' },
    },
    processTitle: 'De la historia al último fotograma.',
    steps: [
      { title: 'Concepto y narrativa', body: 'Definir qué necesita entender o sentir el público y qué puede comunicar el movimiento.' },
      { title: 'Storyboard y planificación', body: 'Ordenar los planos, momentos y transiciones antes de decidir cómo producirlos.' },
      { title: 'Animación y producción', body: 'Desarrollar el movimiento y construir la secuencia visual según la dirección acordada.' },
      { title: 'Refinamiento y entrega', body: 'Revisar el ritmo, la continuidad y la legibilidad, y preparar la pieza para su contexto de uso.' },
    ],
    closeTitle: '¿Qué debería moverse y por qué?', closeBody: 'Cuéntanos qué debe comunicar la pieza y dónde se verá. Ese es el punto de partida para definir su alcance.',
    next: 'Siguiente disciplina', navigation: 'Explorar disciplinas',
  },
} satisfies Localized<Copy>;
