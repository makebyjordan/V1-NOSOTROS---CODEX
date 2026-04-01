export type NavItem = {
  href: string;
  label: string;
};

export type Pillar = {
  href: string;
  name: string;
  eyebrow: string;
  summary: string;
  bullets: string[];
};

export type ServicePageContent = {
  slug: string;
  title: string;
  eyebrow: string;
  intro: string;
  lead: string;
  impact: string[];
  capabilities: string[];
  process: { title: string; description: string }[];
  closing: string;
};

export const navItems: NavItem[] = [
  { href: "/desarrollo", label: "Desarrollo" },
  { href: "/marketing", label: "Marketing" },
  { href: "/ia", label: "IA" },
  { href: "/consultoria", label: "Consultoría" },
];

export const pillars: Pillar[] = [
  {
    href: "/desarrollo",
    name: "Desarrollo",
    eyebrow: "Producto + sistemas",
    summary:
      "Diseñamos y construimos activos digitales preparados para automatizar, vender y escalar.",
    bullets: [
      "Web corporativa, producto y experiencia digital",
      "Integraciones, automatización y eficiencia operativa",
      "Base técnica lista para crecer sin rehacerlo todo",
    ],
  },
  {
    href: "/marketing",
    name: "Marketing",
    eyebrow: "Captación + posicionamiento",
    summary:
      "Convertimos la innovación en demanda real con sistemas de contenido, performance y visibilidad.",
    bullets: [
      "Embudo, narrativa y diferenciación de marca",
      "Automatización de campañas y reporting",
      "Estrategia para atraer negocio, no solo visitas",
    ],
  },
  {
    href: "/ia",
    name: "IA",
    eyebrow: "Automatización + inteligencia aplicada",
    summary:
      "Identificamos dónde la IA aporta retorno real y la aterrizamos en flujos, equipos y decisiones.",
    bullets: [
      "Casos de uso realistas y priorizados",
      "Agentes, asistentes y automatización de tareas",
      "IA integrada al negocio, no aislada del contexto",
    ],
  },
  {
    href: "/consultoria",
    name: "Consultoría",
    eyebrow: "Diagnóstico + hoja de ruta",
    summary:
      "Auditamos el punto de partida, detectamos oportunidades y definimos el siguiente movimiento correcto.",
    bullets: [
      "Visión estratégica y foco ejecutivo",
      "Prioridades claras por impacto y madurez",
      "Acompañamiento para implantar con criterio",
    ],
  },
];

export const servicePages: Record<string, ServicePageContent> = {
  desarrollo: {
    slug: "desarrollo",
    eyebrow: "Arquitectura digital",
    title: "Desarrollo pensado para crecer con inteligencia.",
    intro:
      "No construimos piezas sueltas. Diseñamos sistemas digitales sólidos que conectan marca, operativa y crecimiento.",
    lead:
      "Desde la web corporativa hasta herramientas internas y automatizaciones, el objetivo es que la tecnología deje de ser fricción y se convierta en ventaja competitiva.",
    impact: [
      "Menos dependencia de tareas manuales y más fluidez operativa.",
      "Mejor experiencia digital para clientes, equipo y dirección.",
      "Activos tecnológicos preparados para integrar IA cuando tenga sentido.",
    ],
    capabilities: [
      "Webs corporativas premium y entornos de captación.",
      "Dashboards, portales y herramientas internas.",
      "Integraciones entre sistemas, CRM y automatización.",
      "Optimización UX/UI con visión de negocio.",
    ],
    process: [
      {
        title: "Diagnóstico técnico",
        description:
          "Revisamos el ecosistema actual para detectar cuellos de botella, deuda y oportunidades de mejora.",
      },
      {
        title: "Arquitectura priorizada",
        description:
          "Diseñamos un stack y una hoja de ruta realistas, alineados con el momento del negocio.",
      },
      {
        title: "Implementación escalable",
        description:
          "Construimos una base limpia, mantenible y preparada para evolucionar con nuevos servicios y automatizaciones.",
      },
    ],
    closing:
      "Desarrollo no es solo código. Es la infraestructura que sostiene cómo vendes, operas y escalas.",
  },
  marketing: {
    slug: "marketing",
    eyebrow: "Marca y crecimiento",
    title: "Marketing que convierte estrategia en tracción.",
    intro:
      "Diseñamos sistemas de visibilidad, captación y contenido con una lógica medible y conectada a negocio.",
    lead:
      "La combinación entre posicionamiento, automatización y narrativa permite crecer con consistencia sin perder claridad en el mensaje.",
    impact: [
      "Más claridad en la propuesta de valor y su comunicación.",
      "Procesos de captación menos dependientes de improvisación.",
      "Mayor capacidad para medir, iterar y escalar campañas.",
    ],
    capabilities: [
      "Estrategia de marca y narrativa diferencial.",
      "Sistemas de captación y automatización comercial.",
      "Contenido, performance y reporting ejecutivo.",
      "Optimización de embudos y activos digitales.",
    ],
    process: [
      {
        title: "Lectura del mercado",
        description:
          "Analizamos posicionamiento, narrativa y fricciones comerciales para encontrar ventaja real.",
      },
      {
        title: "Sistema de atracción",
        description:
          "Diseñamos mensajes, canales y automatizaciones coherentes con el ciclo de compra.",
      },
      {
        title: "Optimización continua",
        description:
          "Convertimos datos y comportamiento en decisiones de mejora sostenidas.",
      },
    ],
    closing:
      "El marketing correcto no hace ruido. Genera tracción, aprendizaje y oportunidad comercial.",
  },
  ia: {
    slug: "ia",
    eyebrow: "Inteligencia aplicada",
    title: "IA útil, integrada y aterrizada al negocio.",
    intro:
      "La IA tiene valor cuando mejora tiempos, decisiones y resultados. Nuestro trabajo es detectar dónde sí y cómo implantarla sin humo.",
    lead:
      "Analizamos procesos, roles y objetivos para priorizar casos de uso que realmente puedan transformar la operativa, el marketing o la experiencia de cliente.",
    impact: [
      "Automatización de tareas repetitivas con criterio.",
      "Equipos más liberados para trabajo de mayor valor.",
      "Adopción tecnológica con foco en impacto, no en moda.",
    ],
    capabilities: [
      "Mapeo de oportunidades de IA por departamento.",
      "Asistentes internos, agentes y copilotos operativos.",
      "Automatización documental, análisis y soporte.",
      "Planes de adopción, formación y gobernanza inicial.",
    ],
    process: [
      {
        title: "Detección de oportunidades",
        description:
          "Localizamos procesos donde la IA puede ahorrar tiempo, reducir error o acelerar decisiones.",
      },
      {
        title: "Priorización de impacto",
        description:
          "Evaluamos viabilidad, retorno y nivel de madurez para escoger los movimientos correctos.",
      },
      {
        title: "Implantación progresiva",
        description:
          "Diseñamos pilotos y sistemas que puedan escalar sin romper la operación diaria.",
      },
    ],
    closing:
      "No vendemos una tendencia. Construimos una capacidad real dentro de la empresa.",
  },
  consultoria: {
    slug: "consultoria",
    eyebrow: "Visión estratégica",
    title: "Consultoría para decidir mejor y ejecutar con foco.",
    intro:
      "Antes de implantar, conviene leer el negocio con precisión. Auditamos, ordenamos prioridades y trazamos una hoja de ruta accionable.",
    lead:
      "La consultoría conecta dirección, operativa y crecimiento para que cada decisión tecnológica o estratégica tenga sentido dentro del momento real de la empresa.",
    impact: [
      "Más claridad ejecutiva sobre dónde invertir energía y presupuesto.",
      "Priorización objetiva entre quick wins y apuestas estructurales.",
      "Mejor alineación entre negocio, equipo y transformación digital.",
    ],
    capabilities: [
      "Auditoría estratégica de procesos, operativa y madurez digital.",
      "Diagnóstico de oportunidades de IA y nuevas tendencias.",
      "Roadmap por fases con impacto, riesgo y dependencia.",
      "Acompañamiento a dirección en implantación y toma de decisiones.",
    ],
    process: [
      {
        title: "Lectura ejecutiva",
        description:
          "Entendemos la empresa, su contexto competitivo y sus objetivos reales antes de proponer.",
      },
      {
        title: "Mapa de oportunidades",
        description:
          "Detectamos mejoras viables en procesos, equipos, marketing y crecimiento.",
      },
      {
        title: "Hoja de ruta",
        description:
          "Traducimos el diagnóstico en próximos pasos concretos, priorizados y medibles.",
      },
    ],
    closing:
      "La buena consultoría reduce ruido, alinea decisiones y acelera lo que de verdad importa.",
  },
};
