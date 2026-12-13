import type { Localized } from './locales';

export const contactCopy = {
  metaTitle: { en: "Contact | Kyoru Studio", es: "Contacto | Kyoru Studio" },
  metaDescription: { en: "Share your idea or project with Kyoru Studio to start a conversation about its creative and technical direction.", es: "Comparte tu idea o proyecto con Kyoru Studio para iniciar una conversación sobre su dirección creativa y tecnológica." },
  generic: { en: "We couldn't confirm your submission. Your details are still in the form. Please try again later.", es: "No pudimos confirmar el envío. Tus datos permanecen en el formulario; inténtalo nuevamente más tarde." },
  timeout: { en: "The server took too long to respond. Your details are still in the form. Wait before trying again to avoid sending a duplicate.", es: "El servidor no respondió dentro del tiempo esperado. Tus datos permanecen en el formulario; antes de reintentar, espera un momento para evitar un envío duplicado." },
  network: { en: "We couldn't connect to the server. Your details are still in the form. Check your connection before trying again.", es: "No pudimos conectar con el servidor. Tus datos permanecen en el formulario; revisa tu conexión antes de intentarlo nuevamente." },
  rate: { en: "You've reached the temporary submission limit. Wait 15 minutes before trying again.", es: "Se alcanzó el límite temporal de envíos. Espera 15 minutos antes de intentarlo nuevamente." },
  rejected: { en: "The server could not accept the submission. Check the length and format of each field before trying again.", es: "El servidor rechazó el contenido del formulario. Revisa la longitud y el formato de los campos antes de intentarlo nuevamente." },
  nameRequired: { en: "Name is required.", es: "El nombre es obligatorio." },
  emailRequired: { en: "Email is required.", es: "El correo electrónico es obligatorio." },
  emailInvalid: { en: "Enter a valid email address.", es: "Ingresa un correo electrónico válido." },
  messageRequired: { en: "A message is required.", es: "El mensaje es obligatorio." },
  messageShort: { en: "Your message must be at least {min} characters.", es: "El mensaje debe tener al menos {min} caracteres." },
  fixFields: { en: "Check the highlighted fields to continue.", es: "Revisa los campos marcados para continuar." },
  success: { en: "We received your message. Thank you for sharing your project with Kyoru Studio.", es: "Recibimos tu mensaje correctamente. Gracias por compartir tu proyecto con Kyoru Studio." },
  talk: { en: "LET’S TALK", es: "HABLEMOS" },
  title: { en: "Tell us what you want to create.", es: "Cuéntanos qué quieres crear." },
  intro: { en: "Share your idea, challenge or project. We’ll review the context to see what creative and technical direction makes sense as a starting point.", es: "Comparte tu idea, necesidad o proyecto. Revisaremos el contexto para comprender qué dirección creativa y tecnológica puede tener sentido como punto de partida." },
  present: { en: "Submit a project", es: "Presentar un proyecto" },
  explore: { en: "Explore services", es: "Explorar servicios" },
  areas: { en: "AREAS OF INTEREST", es: "ÁREAS DE INTERÉS" },
  areasTitle: { en: "Three disciplines for digital projects.", es: "Tres disciplinas para abordar necesidades digitales." },
  start: { en: "WHERE TO START", es: "PUNTO DE PARTIDA" },
  guidance: { en: "What we need to get started.", es: "La información esencial para comenzar." },
  guidanceIntro: { en: "You don’t need to have everything figured out. Clear context helps us understand the need and the initial scope.", es: "No necesitas tener todo resuelto. Un contexto claro ayuda a comprender mejor la necesidad y el alcance inicial." },
  goal: { en: "Explain your goal", es: "Explica el objetivo" },
  goalBody: { en: "What you need to create, improve or communicate.", es: "Qué necesitas crear, mejorar o comunicar." },
  context: { en: "Share the context", es: "Comparte el contexto" },
  contextBody: { en: "What stage the idea is at and who it’s for.", es: "En qué etapa se encuentra la idea y a quién busca servir." },
  references: { en: "Add useful references", es: "Añade referencias útiles" },
  referencesBody: { en: "Any known scope, requirements or decisions already made.", es: "Alcance conocido, requisitos o decisiones ya tomadas." },
  channel: { en: "This form is the main way to start a conversation with Kyoru Studio.", es: "El formulario es el canal principal para iniciar una conversación con Kyoru Studio." },
  services: { en: "View services", es: "Ver servicios" },
  projects: { en: "View projects", es: "Ver proyectos" },
  form: { en: "CONTACT FORM", es: "FORMULARIO DE CONTACTO" },
  formTitle: { en: "Tell us about your project.", es: "Presenta tu proyecto." },
  formIntro: { en: "Fill in the required fields and use your message to share any context you have.", es: "Completa los campos obligatorios y utiliza el mensaje para compartir el contexto disponible." },
  required: { en: "Required fields", es: "Campos obligatorios" },
  name: { en: "Name", es: "Nombre" },
  email: { en: "Email", es: "Correo electrónico" },
  interest: { en: "Area of interest", es: "Área de interés" },
  optional: { en: "(optional)", es: "(opcional)" },
  choose: { en: "Select an area", es: "Selecciona un área" },
  message: { en: "Message", es: "Mensaje" },
  messageHelp: { en: "At least {min} characters.", es: "Mínimo {min} caracteres." },
  takingLonger: { en: "The server is still processing your message and may be starting up. Keep this page open while the submission continues.", es: "El servidor sigue procesando el mensaje y puede estar iniciándose. Mantén esta página abierta; el envío continúa en curso." },
  sending: { en: "Sending message…", es: "Enviando mensaje…" },
  send: { en: "Send message", es: "Enviar mensaje" },
} satisfies Record<string, Localized<string>>;

// Keys are the existing subject values accepted by the API, not translated labels.
export const contactOptions = {
  "Desarrollo Web": { en: "Web Development", es: "Desarrollo Web" },
  "Modelado y Experiencias 3D": { en: "3D Modeling & Experiences", es: "Modelado y Experiencias 3D" },
  "Animación y Contenido Digital": { en: "Animation & Digital Content", es: "Animación y Contenido Digital" },
  "Proyecto multidisciplinario": { en: "Multidisciplinary project", es: "Proyecto multidisciplinario" },
  "Consulta general": { en: "General inquiry", es: "Consulta general" },
} satisfies Record<string, Localized<string>>;

export type ContactSubject = keyof typeof contactOptions;
export const contactSubjects = Object.keys(contactOptions) as ContactSubject[];
export const contactOfficialServices = ["Desarrollo Web", "Modelado y Experiencias 3D", "Animación y Contenido Digital"] as const satisfies readonly ContactSubject[];
