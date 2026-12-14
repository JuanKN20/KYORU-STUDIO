import type { Locale } from './locales';
import type { Direction, Outcome } from './gamesInteractiveRules';

type Point = { title: string; body: string };
type GamesCopy = {
  title: string; back: string; play: string; games: string; next: string; navigation: string;
  mapCaption: string; mapLabels: readonly [string, string, string];
  capabilitiesTitle: string; capabilities: readonly [string, string, string];
  demoTitle: string; demoIntro: string; instructions: string; boardLabel: string;
  controls: string; directions: Record<Direction, string>; reset: string; readBoard: string; wallList: string; goalLocation: string;
  legend: readonly [string, string, string]; outcomes: Record<Outcome, string>;
  location: string; anatomyTitle: string; anatomy: readonly Point[];
  researchTitle: string; research: readonly [string, string];
  processTitle: string; process: readonly Point[]; closeTitle: string; closeBody: string;
};

export const gamesInteractiveCopy = {
  en: {
    title: 'Worlds made to be experienced.', back: 'All disciplines', play: 'Try the prototype', games: 'Explore Games', next: 'Next discipline', navigation: 'Explore disciplines',
    mapCaption: 'A space becomes playable when a choice changes what happens next.', mapLabels: ['Entry', 'Decision', 'Destination'],
    capabilitiesTitle: 'What makes a world playable?',
    capabilities: [
      'Turn a mechanic into a small playable experience. Test whether the rules are clear and the choices matter before expanding the scope.',
      'Explore how space, sequence and player decisions affect the story. A response can change what someone notices, understands or does next.',
      'Experiment with game engines and system programming to test how input, rules and feedback work together.',
    ],
    demoTitle: 'Find a way through.',
    demoIntro: 'A conceptual prototype built for this page. Move the solid piece from the lower-left corner to the outlined target in the upper-right. Hatched tiles block movement.',
    instructions: 'Focus the board and use the arrow keys, or use the four direction buttons. Tab moves on to the controls and then out of the board.',
    boardLabel: 'Prototype board, seven columns and five rows', controls: 'Move the piece',
    directions: { up: 'Move up', left: 'Move left', down: 'Move down', right: 'Move right' }, reset: 'Reset prototype', readBoard: 'Read board layout',
    wallList: 'Obstacles by row and column:', goalLocation: 'Target: row {row}, column {col}.',
    legend: ['Your piece', 'Obstacle', 'Target'],
    outcomes: { ready: 'Ready to move.', moved: 'Piece moved.', wall: 'Obstacle. Choose another direction.', edge: 'Edge of the board. Choose another direction.', complete: 'Target reached. Reset to play again.' },
    location: 'Row {row}, column {col}.', anatomyTitle: 'One move, four parts.',
    anatomy: [
      { title: 'Input', body: 'An arrow key or direction button sends a move in one direction.' },
      { title: 'Logic', body: 'The rule checks the next tile. A wall or the edge stops the move.' },
      { title: 'State', body: 'A valid move changes the piece’s position. Reaching the target completes the run.' },
      { title: 'Feedback', body: 'The piece, the target symbol and a text message show what changed.' },
    ],
    researchTitle: 'Play is how we test an idea.',
    research: ['A prototype gives a question a shape: can someone read the space, understand the rule and make a meaningful choice?',
      'This is an experimental practice. The board above illustrates one interaction principle; it is not a released game. Games is a separate page.'],
    processTitle: 'From rule to playable world.',
    process: [
      { title: 'Concept & Mechanics', body: 'Define what the player can do and why the choice matters to the world or the story.' },
      { title: 'Prototyping', body: 'Build the smallest playable version that can test the core mechanic.' },
      { title: 'Systems & Experience', body: 'Connect rules, state, space and feedback so each action has a readable consequence.' },
      { title: 'Playtesting & Refinement', body: 'Observe where people hesitate, then refine rules, pacing and feedback before testing again.' },
    ],
    closeTitle: 'Keep exploring.', closeBody: 'Visit the separate Games page, or continue through the studio’s disciplines.',
  },
  es: {
    title: 'Mundos hechos para experimentar.', back: 'Todas las disciplinas', play: 'Probar el prototipo', games: 'Explorar Videojuegos', next: 'Siguiente disciplina', navigation: 'Explorar disciplinas',
    mapCaption: 'Un espacio se vuelve jugable cuando una decisión cambia lo que ocurre después.', mapLabels: ['Entrada', 'Decisión', 'Destino'],
    capabilitiesTitle: '¿Qué hace jugable a un mundo?',
    capabilities: [
      'Convertir una mecánica en una experiencia jugable pequeña. Antes de ampliar el alcance, comprobamos si las reglas se entienden y las decisiones importan.',
      'Explorar cómo el espacio, la secuencia y las decisiones del jugador afectan la historia. Una respuesta puede cambiar lo que alguien ve, entiende o hace después.',
      'Experimentar con motores de videojuegos y programación de sistemas para comprobar cómo se conectan los controles, las reglas y la respuesta.',
    ],
    demoTitle: 'Encuentra el camino.',
    demoIntro: 'Un prototipo conceptual hecho para esta página. Lleva la pieza sólida de la esquina inferior izquierda hasta la meta delineada arriba a la derecha. Las casillas rayadas bloquean el paso.',
    instructions: 'Enfoca el tablero y usa las flechas del teclado, o usa los cuatro botones de dirección. Tab recorre los controles y luego sale del tablero.',
    boardLabel: 'Tablero del prototipo, siete columnas y cinco filas', controls: 'Mover la pieza',
    directions: { up: 'Mover arriba', left: 'Mover a la izquierda', down: 'Mover abajo', right: 'Mover a la derecha' }, reset: 'Reiniciar prototipo', readBoard: 'Leer la distribución del tablero',
    wallList: 'Obstáculos por fila y columna:', goalLocation: 'Meta: fila {row}, columna {col}.',
    legend: ['Tu pieza', 'Obstáculo', 'Meta'],
    outcomes: { ready: 'Listo para moverte.', moved: 'Pieza movida.', wall: 'Hay un obstáculo. Prueba otra dirección.', edge: 'Límite del tablero. Prueba otra dirección.', complete: 'Meta alcanzada. Reinicia para volver a jugar.' },
    location: 'Fila {row}, columna {col}.', anatomyTitle: 'Un movimiento, cuatro partes.',
    anatomy: [
      { title: 'Entrada', body: 'Una flecha del teclado o un botón envía una orden de movimiento.' },
      { title: 'Lógica', body: 'La regla comprueba la siguiente casilla. Un obstáculo o el límite detienen el movimiento.' },
      { title: 'Estado', body: 'Un movimiento válido cambia la posición. Llegar a la meta completa el recorrido.' },
      { title: 'Respuesta', body: 'La pieza, el símbolo de la meta y un mensaje muestran lo que cambió.' },
    ],
    researchTitle: 'Jugar es una forma de poner a prueba una idea.',
    research: ['Un prototipo le da forma a una pregunta: ¿se puede leer el espacio, entender la regla y tomar una decisión que importe?',
      'Esta es una práctica experimental. El tablero de arriba ilustra un principio de interacción: no es un videojuego publicado. Videojuegos tiene su propia página.'],
    processTitle: 'De la regla al mundo jugable.',
    process: [
      { title: 'Concepto y mecánicas', body: 'Definir qué puede hacer el jugador y por qué esa decisión importa en el mundo o la historia.' },
      { title: 'Prototipado', body: 'Construir la versión jugable más pequeña con la que se pueda comprobar la mecánica central.' },
      { title: 'Sistemas y experiencia', body: 'Conectar reglas, estado, espacio y respuesta para que cada acción tenga una consecuencia clara.' },
      { title: 'Pruebas de juego y refinamiento', body: 'Observar dónde surgen dudas y ajustar las reglas, el ritmo y la respuesta antes de volver a probar.' },
    ],
    closeTitle: 'Sigue explorando.', closeBody: 'Visita la página de Videojuegos o continúa por las disciplinas del estudio.',
  },
} satisfies Record<Locale, GamesCopy>;

type LocalizedText = Readonly<Record<Locale, string>>;
type ProjectImage = Readonly<{ src: string; width: number; height: number; alt: LocalizedText }>;
type ProjectMedia = Readonly<
  { kind: 'capture'; image: ProjectImage } |
  { kind: 'trailer'; src: string; poster: ProjectImage; captions?: Readonly<Partial<Record<Locale, string>>> }
>;

export type InteractiveProduction = Readonly<{
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  kind: 'prototype' | 'original-game' | 'interactive-experience';
  stage: 'research' | 'in-development' | 'released';
  technologies?: readonly string[];
  cover?: ProjectImage;
  media?: readonly ProjectMedia[];
  projectPath?: Readonly<Partial<Record<Locale, string>>>;
  demoUrl?: string;
  publication: 'internal' | 'approved';
}>;

// Curated editorial references only: never a fallback for the dynamic Games catalog.
export const interactiveProductions: readonly InteractiveProduction[] = [];
