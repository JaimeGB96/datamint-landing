// Contenido editable del sitio. Cambia aquí textos, contacto y servicios
// sin tocar los componentes.

const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export const site = {
  name: 'Datamint',
  title: 'Datamint — Tecnología que impulsa tu negocio',
  description:
    'Datamint ayuda a las empresas a optimizar sus operaciones mediante tecnología y asesoría.',
  logo: base + 'assets/817fb303ddb7997d326ff15ac62db3bf.png',
  heroImage: base + 'assets/6f72a7eef29a4719585ce08157e3cfb3.jpg',
};

export const contact = {
  whatsapp: 'https://wa.me/523411226634',
  phoneHref: 'tel:+523411226634',
  phoneLabel: '341 122 6634',
  email: 'contacto@datamint.com.mx',
  address: 'Zapotlán el Grande, Jal.',
};

export const socials = [
  { label: 'Facebook', href: '#' },
  { label: 'Instagram', href: '#' },
  { label: 'LinkedIn', href: '#' },
];

export const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Contacto', href: '#contacto' },
];

// Íconos: contenido interno de un <svg viewBox="0 0 24 24">
export const services = [
  {
    title: 'Sistemas ERP y Punto de Venta',
    text: 'Implementación, configuración y capacitación en Microsip para controlar inventarios, ventas, compras y contabilidad en un solo lugar.',
    tag: 'Microsip',
    icon: '<rect x="3" y="4" width="18" height="12" rx="2"></rect><path d="M7 20h10M12 16v4M7 9h4M7 12h7"></path>',
  },
  {
    title: 'Desarrollo de software a medida',
    text: 'Aplicaciones web y de escritorio, integraciones y automatización de procesos diseñadas alrededor de la forma en que trabaja tu equipo.',
    icon: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"></path>',
  },
  {
    title: 'Venta de equipo de cómputo',
    text: 'Computadoras, laptops, impresoras y periféricos para oficina y punto de venta, con asesoría para elegir el equipo adecuado.',
    icon: '<rect x="4" y="5" width="16" height="11" rx="1.5"></rect><path d="M2 19h20"></path>',
  },
  {
    title: 'Consultoría y soporte técnico',
    text: 'Diagnóstico de procesos, mantenimiento preventivo y correctivo, y acompañamiento técnico para que tu operación no se detenga.',
    icon: '<path d="M4 14v-2a8 8 0 0116 0v2"></path><rect x="3" y="14" width="4" height="6" rx="1.5"></rect><rect x="17" y="14" width="4" height="6" rx="1.5"></rect><path d="M19 20a3 3 0 01-3 2h-3"></path>',
  },
];

export const values = [
  {
    title: 'Innovación',
    text: 'Herramientas actuales y prácticas modernas aplicadas a las necesidades de tu empresa.',
    icon: '<path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0012 3z"></path>',
  },
  {
    title: 'Eficiencia',
    text: 'Procesos más ágiles, menos tareas manuales y mejor control de la información.',
    icon: '<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"></path>',
  },
  {
    title: 'Soluciones empresariales',
    text: 'Propuestas integrales, pensadas para crecer contigo y no solo para resolver el momento.',
    icon: '<rect x="3" y="7" width="18" height="13" rx="2"></rect><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M3 13h18"></path>',
  },
];

// ===== Planes (sección de precios) =====
// ⚠️ PRECIOS Y BENEFICIOS DE EJEMPLO: reemplázalos por los reales de Datamint.
// Precios en MXN por mes; annualPrice = precio mensual pagando el año completo.

export interface PricingPlan {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  annualPrice: number;
  badge?: string;
  featured?: boolean;
  ctaLabel: string;
  ctaHref: string;
  features: string[];
}

const ctaWhatsApp = (plan: string) =>
  `${contact.whatsapp}?text=${encodeURIComponent(`Hola, me interesa el plan ${plan} de Datamint.`)}`;

export const plans: PricingPlan[] = [
  {
    id: 'esencial',
    name: 'Esencial',
    description: 'Para negocios pequeños que necesitan soporte técnico confiable sin complicaciones.',
    monthlyPrice: 1490,
    annualPrice: 1190,
    ctaLabel: 'Solicitar información',
    ctaHref: ctaWhatsApp('Esencial'),
    features: [
      'Soporte remoto en horario laboral',
      'Hasta 5 equipos de cómputo',
      'Mantenimiento preventivo trimestral',
      'Atención por WhatsApp y correo',
    ],
  },
  {
    id: 'empresarial',
    name: 'Empresarial',
    description: 'Para empresas que operan con Microsip y necesitan acompañamiento continuo.',
    monthlyPrice: 3490,
    annualPrice: 2790,
    badge: 'Más elegido',
    featured: true,
    ctaLabel: 'Quiero este plan',
    ctaHref: ctaWhatsApp('Empresarial'),
    features: [
      'Todo lo del plan Esencial',
      'Hasta 15 equipos de cómputo',
      'Soporte y capacitación en Microsip',
      'Visitas en sitio programadas',
      'Respuesta prioritaria en menos de 4 horas',
    ],
  },
  {
    id: 'corporativo',
    name: 'Corporativo',
    description: 'Para operaciones con varias sucursales, desarrollos a medida y alto volumen.',
    monthlyPrice: 6990,
    annualPrice: 5590,
    ctaLabel: 'Hablar con un asesor',
    ctaHref: '#contacto',
    features: [
      'Todo lo del plan Empresarial',
      'Equipos y sucursales ilimitados',
      'Horas de desarrollo y automatización incluidas',
      'Consultor dedicado y reportes mensuales',
    ],
  },
];
