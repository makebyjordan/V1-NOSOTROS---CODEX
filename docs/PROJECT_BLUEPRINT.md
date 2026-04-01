# InteligenciaSevilla.com

## Arquitectura general del proyecto

- Framework: Next.js App Router con TypeScript.
- Estilos: Tailwind CSS con tokens visuales propios en `app/globals.css`.
- Animación: Framer Motion para reveal on scroll, text reveal y transiciones suaves.
- Estructura: Layout global compartido, secciones reutilizables y plantillas para páginas de servicio.
- Escalabilidad: Cada pilar de negocio vive en su propia ruta, con contenido desacoplado desde `lib/site-data.ts`.

## Estructura de páginas

- `/`: Home cinematográfica y narrativa.
- `/desarrollo`: Soluciones digitales, producto y automatización técnica.
- `/marketing`: Performance, posicionamiento y sistemas de captación.
- `/ia`: Casos de uso, automatización, agentes y adopción de IA.
- `/consultoria`: Diagnóstico estratégico, hoja de ruta y acompañamiento ejecutivo.
- `/contacto`: Entrada comercial y CTA hacia la auditoría gratuita de 3 horas.

## Mapa de componentes

- `components/layout/navbar.tsx`: navegación premium con CTA fija.
- `components/layout/footer.tsx`: cierre corporativo sólido con sitemap corto.
- `components/ui/section-shell.tsx`: contenedor reutilizable para bloques grandes.
- `components/ui/reveal.tsx`: reveal on scroll reutilizable.
- `components/home/*`: bloques especializados de la Home.
- `components/sections/service-page-template.tsx`: plantilla visual para las subpáginas.
- `components/contact/contact-form.tsx`: formulario ligero basado en `mailto`.

## Propuesta visual del Home

- Hero inmersivo con capas de gradiente, grid técnico y mensaje fuerte de valor.
- Manifiesto de marca como bloque editorial con mucho aire visual.
- Sección sticky narrativa para explicar cómo se detectan oportunidades reales.
- Presentación de los 4 pilares como arquitectura de negocio, no como simple lista.
- Spotlight específico de la auditoría gratuita de 3 horas.
- Beneficios aterrizados en operativa, RRHH, marketing y crecimiento.
- CTA final con tono ejecutivo y sensación de siguiente paso claro.

## Propuesta visual de subpáginas

- Hero propio por vertical con mensaje estratégico y objetivo concreto.
- Bloques de enfoque, capacidades, señales de impacto y proceso de trabajo.
- Mismo sistema visual global para mantener coherencia de marca.
- Variaciones sutiles de copy y acentos para diferenciar cada servicio.

## Sistema visual

- Paleta principal: negro profundo, blanco cálido, rojo y naranja incandescente.
- Tipografía: `Syne` para grandes titulares y `Space Grotesk` para texto y UI.
- Estética: empresarial futurista, con sensación premium y aplicada a negocio real.
- Recursos: fondos radiales, líneas finas, bordes translúcidos, cards con vidrio oscuro y brillos controlados.

## Guía para seguir desarrollando

- Añadir CMS o capa de datos si más adelante se requiere contenido editable.
- Conectar el formulario de contacto a un backend o CRM real.
- Incorporar casos de éxito, equipo y recursos si la marca evoluciona.
- Añadir motion avanzado con GSAP únicamente en secciones donde aporte valor real.
- Revisar SEO técnico, schema y analítica antes de publicar.
