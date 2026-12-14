import type { Localized } from './locales';

type Note = { title: string; body: string };
type Quad<T> = readonly [T, T, T, T];
type Application = 'objects' | 'products' | 'spaces' | 'interactive';

type ApprovedImage = {
  src: `/${string}.${'webp' | 'avif'}`;
  width: number;
  height: number;
  alt: Localized<string>;
  caption?: Localized<string>;
};

type ApplicationMedia = {
  cover?: ApprovedImage;
  topology?: ApprovedImage;
  texture?: ApprovedImage;
  comparison?: { before: ApprovedImage; after: ApprovedImage };
  video?: { src: `/${string}.${'mp4' | 'webm'}`; poster: ApprovedImage; captions?: Localized<`/${string}.vtt`> };
  modelReference?: { file: `/${string}.${'glb' | 'gltf'}`; label: Localized<string> };
  productReference?: { path: `/${string}`; label: Localized<string> };
};

// Populate only with cleared resources. References do not imply a viewer, download or product listing.
export const approvedVisualizationMedia: Partial<Record<Application, ApplicationMedia>> = {};
export const visualizationApplications: readonly Application[] = ['objects', 'products', 'spaces', 'interactive'];

type Copy = {
  title: string;
  back: string;
  specimenTitle: string;
  specimenCaption: string;
  states: readonly [string, string, string];
  scopeTitle: string;
  capabilities: Quad<string>;
  anatomyTitle: string;
  anatomyIntro: string;
  diagramLabels: readonly [string, string];
  diagramCaption: string;
  anatomy: readonly [Note, Note, Note, Note, Note, Note];
  applicationsTitle: string;
  applicationsIntro: string;
  applications: Record<Application, Note>;
  processTitle: string;
  steps: Quad<Note>;
  closingTitle: string;
  closingBody: string;
  navigation: string;
  next: string;
};

export const visualization3DCopy = {
  en: {
    title: 'Giving imagination dimension.',
    back: 'All disciplines',
    specimenTitle: 'One form, three states',
    specimenCaption: 'Conceptual SVG study. The shape stays fixed as edges become surfaces and a material changes how those surfaces read under light.',
    states: ['Wireframe', 'Neutral surface', 'Applied material'],
    scopeTitle: 'What needs to take shape?',
    capabilities: [
      'Build the form of an object or asset, with proportions and detail suited to where it will be used.',
      'Use cameras, materials and light to communicate an object or scene clearly in a rendered image.',
      'Assemble digital spaces with a coherent sense of scale, composition and atmosphere.',
      'Design a spatial experience around what someone needs to explore or do, within the constraints of its target medium.',
    ],
    anatomyTitle: 'Anatomy of a 3D asset.',
    anatomyIntro: 'The silhouette is only the start. A model also needs a surface structure, a place for textures to land and a level of detail that suits its use.',
    diagramLabels: ['Mesh with a face selected', 'Flattened UV layout'],
    diagramCaption: 'Conceptual UV diagram: the highlighted side face maps to the flat strip. The checker marks show where a texture lands on that face.',
    anatomy: [
      { title: 'Geometry', body: 'Vertices in three-dimensional space define the form, dimensions and silhouette.' },
      { title: 'Topology', body: 'Edges and faces organize that geometry. Their arrangement affects where detail is held and how surfaces can be edited.' },
      { title: 'UV coordinates', body: 'A flat layout connects points on the surface to positions in a texture. Seams split the surface into islands.' },
      { title: 'Materials & textures', body: 'A material describes how the surface responds to light; textures can vary properties such as color or roughness across it.' },
      { title: 'Lighting', body: 'Direction, intensity and softness reveal depth and make the same material read differently.' },
      { title: 'Optimization', body: 'Polygon density, texture size and file format should follow the viewing distance, target platform and how the asset will be used.' },
    ],
    applicationsTitle: 'Different uses, different decisions.',
    applicationsIntro: 'The same spatial idea may need a standalone asset, a single image, a complete scene or a way to explore it.',
    applications: {
      objects: { title: 'Objects & digital assets', body: 'An individual form whose proportions, materials and level of detail follow its role in a larger project.' },
      products: { title: 'Product visualization', body: 'An image or set of views that makes shape, scale and finish easier to understand.' },
      spaces: { title: 'Environments & sets', body: 'A scene that uses layout, objects and lighting to communicate how a space feels or works.' },
      interactive: { title: 'Interactive experiences', body: 'A space or object that can be explored in ways defined by the project, with detail tailored to its target medium.' },
    },
    processTitle: 'From requirements to delivery.',
    steps: [
      { title: 'Concept & requirements', body: 'Define the intended use, viewing conditions and what the result needs to communicate.' },
      { title: 'Modeling & structure', body: 'Establish the form and topology, then add detail where it matters to the result.' },
      { title: 'Materials & visualization', body: 'Set up materials and textures, using cameras and light to check how the asset reads.' },
      { title: 'Optimization & delivery', body: 'Balance detail against the target constraints and agree on the formats that fit the project.' },
    ],
    closingTitle: 'Tell us what you need to visualize.',
    closingBody: 'An object, a rendered scene or an interactive space: the intended use is the starting point for defining the scope.',
    navigation: 'Explore disciplines',
    next: 'Next discipline',
  },
  es: {
    title: 'Damos dimensión a la imaginación.',
    back: 'Todas las disciplinas',
    specimenTitle: 'Una forma, tres estados',
    specimenCaption: 'Estudio conceptual en SVG. La forma se mantiene: la malla da paso a las superficies y el material cambia cómo se perciben bajo la luz.',
    states: ['Malla de aristas', 'Superficie neutra', 'Material aplicado'],
    scopeTitle: '¿Qué necesita tomar forma?',
    capabilities: [
      'Construir la forma de un objeto o recurso con proporciones y detalle adecuados al lugar donde se usará.',
      'Usar cámaras, materiales y luz para mostrar con claridad un objeto o una escena en una imagen renderizada.',
      'Construir espacios digitales con una escala, una composición y una atmósfera coherentes.',
      'Diseñar una experiencia espacial a partir de lo que alguien necesita explorar o hacer, dentro de los límites del medio elegido.',
    ],
    anatomyTitle: 'Anatomía de un recurso 3D.',
    anatomyIntro: 'La silueta es solo el principio. Un modelo también necesita una estructura de superficie, un mapa para sus texturas y un nivel de detalle acorde a su uso.',
    diagramLabels: ['Malla con una cara seleccionada', 'Mapa UV desplegado'],
    diagramCaption: 'Diagrama UV conceptual: la cara lateral marcada corresponde a la franja plana. El damero indica dónde se aplica la textura sobre esa cara.',
    anatomy: [
      { title: 'Geometría', body: 'Los vértices en el espacio tridimensional definen la forma, las dimensiones y la silueta.' },
      { title: 'Topología', body: 'Las aristas y las caras organizan esa geometría. Su distribución influye en dónde se concentra el detalle y cómo se pueden editar las superficies.' },
      { title: 'Coordenadas UV', body: 'Un mapa plano relaciona puntos de la superficie con posiciones en la textura. Las costuras separan la superficie en islas.' },
      { title: 'Materiales y texturas', body: 'El material describe cómo responde una superficie a la luz; las texturas pueden distribuir propiedades como el color o la rugosidad.' },
      { title: 'Iluminación', body: 'La dirección, la intensidad y la suavidad de la luz revelan la profundidad y cambian la percepción de un mismo material.' },
      { title: 'Optimización', body: 'La densidad de polígonos, el tamaño de las texturas y el formato dependen de la distancia de observación, la plataforma y el uso final.' },
    ],
    applicationsTitle: 'Cada uso exige decisiones distintas.',
    applicationsIntro: 'Una misma idea espacial puede necesitar un objeto independiente, una imagen, una escena completa o una forma de recorrerla.',
    applications: {
      objects: { title: 'Objetos y recursos digitales', body: 'Una pieza cuyas proporciones, materiales y detalle responden a su papel dentro de un proyecto mayor.' },
      products: { title: 'Visualización de productos', body: 'Una imagen o un conjunto de vistas que permiten entender mejor la forma, la escala y el acabado.' },
      spaces: { title: 'Entornos y escenarios', body: 'Una escena que usa la distribución, los objetos y la luz para comunicar cómo se siente o funciona un espacio.' },
      interactive: { title: 'Experiencias interactivas', body: 'Un espacio u objeto que puede explorarse según lo que defina el proyecto, con el detalle adecuado al medio.' },
    },
    processTitle: 'De los requisitos a la entrega.',
    steps: [
      { title: 'Concepto y requisitos', body: 'Definir el uso previsto, cómo se verá la pieza y qué necesita comunicar.' },
      { title: 'Modelado y estructura', body: 'Establecer la forma y la topología, y desarrollar el detalle donde aporta al resultado.' },
      { title: 'Materiales y visualización', body: 'Configurar materiales y texturas, y usar las cámaras y la luz para comprobar cómo se percibe el recurso.' },
      { title: 'Optimización y entrega', body: 'Ajustar el detalle a los límites del medio y acordar los formatos que convienen al proyecto.' },
    ],
    closingTitle: 'Cuéntanos qué necesitas visualizar.',
    closingBody: 'Un objeto, una escena renderizada o un espacio interactivo: el uso previsto es el punto de partida para definir el alcance.',
    navigation: 'Explorar disciplinas',
    next: 'Siguiente disciplina',
  },
} satisfies Localized<Copy>;
