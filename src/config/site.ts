/**
 * Configuración central del sitio.
 * Editá acá los datos del estudio, contacto y contenidos.
 * (Al terminar, reemplazá los valores marcados con TODO.)
 */

export const site = {
  name: "Estudio Jurídico Coré",
  lawyer: "Dra. Coré Gimena",
  tagline: "Abogacía",
  address: "Av. Las Américas 1175",
  city: "Aristóbulo del Valle, Misiones",
  location: "Av. Las Américas 1175, Aristóbulo del Valle, Misiones",
  // Coordenadas exactas para el pin del mapa (27°05'41.9"S 54°53'31.8"W).
  mapQuery: "-27.094972,-54.892167",
  description:
    "Estudio Jurídico Coré, dirigido por la Dra. Coré Gimena. Asesoramiento legal cercano y profesional. Agendá tu consulta.",
  url: "https://estudiocore.com",
};

export const contact = {
  // Número en formato internacional, solo dígitos (AR: 54 9 + área + número)
  whatsappNumber: "5493755649558",
  whatsappDisplay: "+54 3755 64-9558",
  whatsappMessage:
    "Hola, me gustaría hacer una consulta",
  instagram: "core.estudiojuridico",
  instagramUrl: "https://instagram.com/core.estudiojuridico",
  email: "core.estudiojuridico@gmail.com",
  emailSubject: "Consulta - Estudio Jurídico Coré",
  emailBody:
    "Hola, me gustaría hacer una consulta con el Estudio Jurídico Coré.\n\nMi nombre es:\nMotivo de la consulta:\n",
  // Tema claro para que el texto de los inputs se lea bien (queda como tarjeta clara sobre el fondo oscuro).
  calendlyUrl:
    "https://calendly.com/core-estudiojuridico/30min?hide_gdpr_banner=1&background_color=f5efe3&text_color=2a251d&primary_color=a9763f",
};

export const whatsappHref = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
  contact.whatsappMessage,
)}`;

export const emailHref = `mailto:${contact.email}?subject=${encodeURIComponent(
  contact.emailSubject,
)}&body=${encodeURIComponent(contact.emailBody)}`;

// Mapa: usa site.mapQuery (dirección específica para geocodificar bien el pin).
const mapQuery = encodeURIComponent(site.mapQuery);
export const mapEmbedUrl = `https://www.google.com/maps?q=${mapQuery}&z=17&output=embed`;
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

export const navLinks = [
  { href: "#estudio", label: "El estudio" },
  { href: "#areas", label: "Áreas" },
  { href: "#valores", label: "Valores" },
  { href: "#agenda", label: "Agendá" },
  { href: "#contacto", label: "Contacto" },
];

export const values = [
  {
    num: "01",
    title: "Disciplina",
    text: "Cada plazo, cada escrito y cada detalle tratado con rigor profesional.",
  },
  {
    num: "02",
    title: "Foco",
    text: "Nos concentramos en tu objetivo y en la estrategia para alcanzarlo.",
  },
  {
    num: "03",
    title: "Constancia",
    text: "Seguimiento sostenido de tu caso, sin dejar nada librado al azar.",
  },
  {
    num: "04",
    title: "Éxito",
    text: "Trabajamos orientados a resultados concretos y defendibles.",
  },
];

export const areas = [
  {
    icon: "&#128106;",
    title: "Derecho de Familia",
    items: [
      "Cuota alimentaria",
      "Régimen de comunicación",
      "Cuidado personal",
      "Divorcio",
      "División de bienes",
      "Compensación económica",
    ],
  },
  {
    icon: "&#127963;",
    title: "Derecho Civil",
    items: [
      "Sucesiones",
      "Usucapión (regularización de terrenos)",
      "Accidentes de tránsito",
      "Amparos de salud",
      "Daños y perjuicios",
      "Defensa del consumidor",
    ],
  },
  {
    icon: "&#128188;",
    title: "Derecho Laboral",
    items: [
      "Accidentes laborales (ART)",
      "Despidos",
      "Trabajo no registrado o mal registrado",
      "Indemnizaciones",
    ],
  },
  {
    icon: "&#128179;",
    title: "Veraz y Créditos",
    items: [
      "Trámites para eliminar deudas",
      "Actualización de perfiles crediticios",
      "Mejora de historiales crediticios",
      "Análisis de informes (Veraz, Nosis y BCRA)",
    ],
  },
];

// Modalidad de atención (del documento de servicios).
export const attention =
  "Atención presencial en Av. Las Américas 1175 (Aristóbulo del Valle) y virtual en toda la provincia de Misiones.";

// Métricas para los contadores animados (ajustar valores reales).
export const stats = [
  { value: 10, suffix: "+", label: "Años de trayectoria" },
  { value: 500, suffix: "+", label: "Casos acompañados" },
  { value: 24, suffix: "h", label: "Respuesta a consultas" },
  { value: 100, suffix: "%", label: "Atención personalizada" },
];
