export type ContactLocale = 'es' | 'en';

export const CONTACT_PATH = '/contacto/';
export const CONTACT_PATH_EN = '/contact/';
export const CONTACT_TURNSTILE_SITE_KEY = '0x4AAAAAADvt7AgpnTMnMZh6';
export const WEB3FORMS_ACCESS_KEY = 'ca9bc7d8-b852-43ba-829b-db452413852d';

export const CONTACT_IMAGE = '/uploads/doblones-coloniales-oro.png';

export const contactCopy = {
  es: {
    nav: 'Contacto',
    home: 'Inicio',
    breadcrumb: 'Migas de pan',
    metaTitle: 'Contacto · Identificación de billetes y consultas | Notofilia',
    metaDescription:
      'Escríbanos a Notofilia sobre el catálogo, el glosario o cualquier consulta sobre numismática y notafilia. Respondemos por correo.',
    title: 'Contacto',
    intro: '¿Tiene preguntas sobre el catálogo, el glosario o alguna pieza? Escríbanos y le responderemos con mucho gusto por correo.',
    name: 'Nombre',
    email: 'Correo electrónico',
    country: 'País de donde me escribe',
    message: 'Mensaje',
    submit: 'Enviar mensaje',
    subject: 'Nuevo mensaje de contacto — Notofilia.com',
    imageAlt: 'Doblones de oro coloniales españoles, moneda macuquina de 8 y 4 escudos',
    required: 'obligatorio',
    sending: 'Enviando…',
    success: '¡Gracias! Recibimos su mensaje. Le responderemos con mucho gusto.',
    error: 'Hubo un error al enviar el formulario. Inténtelo de nuevo, por favor.',
    turnstile: 'Por favor complete la verificación de seguridad.',
    privacyNotice: 'Usamos su nombre, correo, país y mensaje solo para responderle. El envío lo recibe Web3Forms.',
    privacyPolicy: 'Política de privacidad y cookies',
    reportLead: 'Quiero reportar un error o aportar información.',
    recordLabel: 'Ficha: ',
    describePrompt: 'Describa el error o la información adicional:',
  },
  en: {
    nav: 'Contact',
    home: 'Home',
    breadcrumb: 'Breadcrumb',
    metaTitle: 'Contact · Banknote identification and enquiries | Notofilia',
    metaDescription:
      'Write to Notofilia about the catalogue, the glossary, or any question about numismatics and notaphily. We reply by email.',
    title: 'Contact',
    intro: 'Questions about the catalogue, the glossary, or a piece? Write to us and we will reply by email.',
    name: 'Name',
    email: 'Email',
    country: 'Country you are writing from',
    message: 'Message',
    submit: 'Send message',
    subject: 'New contact message — Notofilia.com',
    imageAlt: 'Spanish colonial gold doubloons, cob coins of 8 and 4 escudos',
    required: 'required',
    sending: 'Sending…',
    success: 'Thank you! Your message was sent.',
    error: 'There was an error sending the form. Please try again.',
    turnstile: 'Please complete the security check.',
    privacyNotice: 'We use your name, email, country, and message only to reply. Web3Forms receives the submission.',
    privacyPolicy: 'Privacy and cookie policy',
    reportLead: 'I want to report an error or add information.',
    recordLabel: 'Record: ',
    describePrompt: 'Describe the error or the additional information:',
  },
} as const;

export function contactPath(locale: ContactLocale): string {
  return locale === 'en' ? `/en${CONTACT_PATH_EN}` : CONTACT_PATH;
}

/** First-project Dreamweaver / .dc URLs. */
export const CONTACT_LEGACY_REDIRECTS: Record<string, string> = {
  '/contacto.dc': CONTACT_PATH,
  '/contacto.dc.html': CONTACT_PATH,
  '/en/contact.dc': `/en${CONTACT_PATH_EN}`,
  '/en/contact.dc.html': `/en${CONTACT_PATH_EN}`,
};

export function contactLegacyRedirect(pathname: string): string | undefined {
  return CONTACT_LEGACY_REDIRECTS[pathname] ?? CONTACT_LEGACY_REDIRECTS[pathname.replace(/\/$/, '') || '/'];
}

export const contactDedicatedSlugs = [
  CONTACT_PATH.replace(/^\/|\/$/g, ''),
  CONTACT_PATH_EN.replace(/^\/|\/$/g, ''),
] as const;
