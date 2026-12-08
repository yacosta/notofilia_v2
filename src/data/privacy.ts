import { localizePath, type Locale } from '../lib/locale-paths.ts';

export const PRIVACY_PATH = '/politica-privacidad-cookies/';
export const PRIVACY_UPDATED = '2026-12-01';

export const privacyDedicatedSlugs = [PRIVACY_PATH.replace(/^\/|\/$/g, '')] as const;

export function privacyPath(locale: Locale): string {
  return localizePath(PRIVACY_PATH, locale);
}

export type PrivacyPart = { text: string; href?: string };

export type PrivacyTable = {
  caption: string;
  headers: string[];
  rows: string[][];
};

export type PrivacySection = {
  id: string;
  title: string;
  paragraphs: PrivacyPart[][];
  table?: PrivacyTable;
};

const esSections: PrivacySection[] = [
  {
    id: 'controller',
    title: 'Quién responde y cómo escribir',
    paragraphs: [
      [
        {
          text: 'Notofilia es la colección privada y el catálogo bilingüe de notofilia.com, fundado por Yezid Acosta. Quien decide sobre los datos de esta página es Yezid Acosta.',
        },
      ],
      [
        {
          text: 'El pie nombra a Cybercon Solutions (cybercon-solutions.com) como quien diseñó la página. El código no muestra que Cybercon reciba los formularios. TODO(yezid): confirme si Cybercon Solutions trata datos personales o solo diseñó el sitio.',
        },
      ],
      [
        {
          text: 'En el repositorio no hay dirección postal ni un correo solo para privacidad. Para un derecho o una pregunta use el',
        },
        { text: 'formulario de contacto', href: '/contacto/' },
        { text: '.' },
      ],
      [
        {
          text: 'TODO(yezid): dirección postal, país donde está establecido el responsable y un correo vigilado para privacidad.',
        },
      ],
    ],
  },
  {
    id: 'data',
    title: 'Qué se recoge',
    paragraphs: [
      [
        {
          text: 'Formulario de contacto. Nombre, correo, país (si lo escribe) y mensaje. El navegador los envía a https://api.web3forms.com/submit con la clave de acceso que va en la página. En esa página también se carga Cloudflare Turnstile, acción contact, desde https://challenges.cloudflare.com/turnstile/v0/api.js.',
        },
      ],
      [
        {
          text: 'Boletín, en el inicio. El formulario no apunta a una lista de correo. Es un GET a la página de contacto y pone el correo en la consulta. La casilla nace sin marcar. El código no envía un boletín ni un enlace de baja, porque no hay proveedor. TODO(yezid): si va a usar un proveedor, nómbrelo y confirme que cada correo lleva baja.',
        },
      ],
      [
        {
          text: 'Comentarios en las noticias. Nombre (de 2 a 60 caracteres) y comentario (de 3 a 1.500). Se guardan en la base D1 comments_db, tabla comments, con estado pending hasta que se aprueben. No se pide correo. Turnstile, acción comment, comprueba el envío. La IP de la cabecera CF-Connecting-IP se manda a Cloudflare solo para esa comprobación y no se escribe en la tabla.',
        },
      ],
      [
        {
          text: 'Analítica, solo si usted la acepta. Google Analytics 4, identificador G-M5T95FWH2Z, desde https://www.googletagmanager.com/gtag/js. Métricas Web Vitals (CLS, INP, LCP y TTFB) a https://rum-collector.leaderint.workers.dev, con site_id 19828, la ruta, el agente de usuario y un id de página de 20 caracteres. La biblioteca sale de https://web-vitals-script.leaderint.workers.dev. Ese archivo dice que las métricas no usan cookies. TODO(yezid): razón social de quien opera esos dos workers.',
        },
      ],
      [
        {
          text: 'Publicidad. El código no carga un píxel de anuncios. La categoría cubre el botón de fuente preferida de Google, que pide https://news.google.com/swg/js/v1/publisher.js y un iframe, solo si usted la acepta. Si no, queda el enlace a https://www.google.com/preferences/source?q=notofilia.com.',
        },
      ],
      [
        {
          text: 'Registro de consentimiento. Al elegir, o al honrar Global Privacy Control, el navegador llama a /api/consent con un id aleatorio, la versión de la configuración, el idioma, el origen (banner o gpc) y la decisión de cada categoría. El servidor guarda el id solo como hash SHA-256, la hora del servidor y esas decisiones, en la tabla consent_events de la misma base D1 comments_db. No guarda IP, nombre ni correo. Si esa misma decisión ya es la última fila de ese id, no guarda otra. Si en un minuto llegan demasiadas escrituras, si ese id ya tiene muchas filas, o si la tabla llega a su tope, no escribe. TODO(yezid): defina el secreto CONSENT_HASH_SALT en el Worker. Si no está, el hash se calcula sin ese secreto. TODO(yezid): diga si quiere una base distinta de comments_db.',
        },
      ],
      [
        {
          text: 'Identificar un billete. /api/identify responde 410 y no guarda el envío.',
        },
      ],
      [
        {
          text: 'Lo que este código no pide: cuenta, contraseña, pago ni la ubicación del navegador. Las tipografías son archivos propios en /fonts/ (Montenegrin Gothic One y Source Sans 3). No hay petición a fonts.googleapis.com. Facebook y X son enlaces del pie, sin un programa embebido. cf-image-fallback.js es un script propio: si una imagen del recorte de Cloudflare falla, carga el archivo original. No guarda nada ni llama a un tercero.',
        },
      ],
      [
        {
          text: 'En notofilia.com la zona de Cloudflare inserta el beacon de Web Analytics desde static.cloudflareinsights.com en cada página HTML. Ese archivo no está en el repositorio, y en el hostname workers.dev no aparece. TODO(yezid): confirme si Zaraz o Bot Fight Mode añaden cookies, y el nombre y la duración de cualquier cookie de la zona.',
        },
      ],
    ],
  },
  {
    id: 'purposes',
    title: 'Fines y base legal',
    paragraphs: [
      [
        {
          text: 'Contacto: responder el mensaje que usted envía. La base que encaja con ese formulario es el artículo 6.1.b del RGPD (una solicitud de la persona). TODO(yezid): confirme si quiere publicar otra base.',
        },
      ],
      [
        {
          text: 'Boletín: la casilla es consentimiento, artículo 6.1.a. Hoy el sitio no manda ese correo.',
        },
      ],
      [
        {
          text: 'Comentarios: revisarlos y, si se aprueban, mostrarlos en esa noticia, porque quien escribe lo pidió. TODO(yezid): fije la base (consentimiento o interés legítimo) y el plazo.',
        },
      ],
      [
        {
          text: 'Analítica y el botón de Google: consentimiento, artículo 6.1.a, y la norma de cookies. Las dos nacen denegadas. Cerrar el aviso, desplazar la página o ir a otra no es aceptar.',
        },
      ],
      [
        {
          text: 'Turnstile: seguridad del formulario. Interés legítimo, artículo 6.1.f, y medio estrictamente necesario.',
        },
      ],
      [
        {
          text: 'Registro de consentimiento: poder demostrar la elección (artículo 7.1) e interés legítimo (artículo 6.1.f).',
        },
      ],
    ],
  },
  {
    id: 'cookies',
    title: 'Cookies y almacenamiento',
    paragraphs: [
      [
        {
          text: 'Antes de una elección no se pide Google Analytics, ni el colector de métricas, ni el script de news.google.com, ni se escriben cookies _ga. El aviso inline solo deja el consentimiento de Google en denegado: analytics_storage, ad_storage, ad_user_data y ad_personalization. La analítica, si usted la acepta, actualiza solo analytics_storage. La publicidad actualiza ad_storage, ad_user_data y ad_personalization. Un rechazo guardado deja esos scripts fuera en las visitas siguientes. Al quitar la analítica se borran _ga y _ga_*, y también _gid o _gat si el navegador las tiene.',
        },
      ],
      [
        {
          text: 'La categoría de publicidad no escribe una cookie propia. Este sitio no fija cookie_expires: si Google escribe _ga, el plazo es el de Google, dos años, no un valor de este repositorio.',
        },
      ],
    ],
    table: {
      caption: 'Almacenamiento que este repositorio puede crear',
      headers: ['Nombre', 'Proveedor', 'Finalidad', 'Categoría', 'Duración'],
      rows: [
        [
          'notofilia-consent (localStorage)',
          'Notofilia',
          'Versión de la configuración, hora, analítica sí o no, publicidad sí o no, origen de la elección e id aleatorio',
          'Estrictamente necesaria',
          '12 meses (365 días); si cambia la versión, el aviso vuelve',
        ],
        [
          'notofilia-gpc-ack (sessionStorage)',
          'Notofilia',
          'Oculta el aviso de la señal de privacidad en esta pestaña. No concede el resto',
          'Estrictamente necesaria',
          'Hasta cerrar la pestaña',
        ],
        [
          '_ga',
          'Google',
          'Distinguir navegadores para Analytics 4, solo con la analítica aceptada',
          'Analítica',
          '2 años, valor por defecto de Google. Este sitio no lo cambia',
        ],
        [
          '_ga_* (en esta propiedad, _ga_M5T95FWH2Z)',
          'Google',
          'Estado de la propiedad GA4, solo con la analítica aceptada',
          'Analítica',
          '2 años, valor por defecto de Google. Este sitio no lo cambia',
        ],
        [
          '_gid, _gat',
          'Google',
          'Cookies antiguas de Analytics. Este código no las pide; las borra si aparecen al rechazar la analítica',
          'Analítica',
          'TODO(yezid): no hay un plazo propio en el repositorio',
        ],
        [
          'Cookies de Turnstile o de la zona Cloudflare',
          'Cloudflare',
          'Comprobar que el contacto o el comentario no es automático. El widget sale de challenges.cloudflare.com. El nombre no está en el repositorio. TODO(yezid): confirme nombres y duraciones, incluida cualquier cookie de la zona',
          'Estrictamente necesaria',
          'TODO(yezid): duración no está en el repositorio',
        ],
      ],
    },
  },
  {
    id: 'processors',
    title: 'Encargados y terceros',
    paragraphs: [
      [
        {
          text: 'Google. Analytics 4 (G-M5T95FWH2Z) y el botón de fuente preferida (news.google.com). TODO(yezid): razón social del contrato, acuerdo de tratamiento y cláusulas tipo, si los hay.',
        },
      ],
      [
        {
          text: 'Web3Forms. El navegador envía el contacto a api.web3forms.com. El repositorio no dice la razón social, el país, la bandeja que recibe el mensaje ni cuánto lo guardan. TODO(yezid): esos cuatro datos.',
        },
      ],
      [
        {
          text: 'Cloudflare. El sitio corre en el Worker notofilia-v2. Turnstile comprueba los formularios. Los comentarios y el registro de consentimiento están en la base D1 comments_db. TODO(yezid): entidad de la cuenta y acuerdo de tratamiento.',
        },
      ],
      [
        {
          text: 'Colector de métricas. rum-collector.leaderint.workers.dev y web-vitals-script.leaderint.workers.dev, site_id 19828, solo con la analítica aceptada. TODO(yezid): quién lo opera.',
        },
      ],
      [
        {
          text: 'Cybercon Solutions. Crédito de diseño en el pie. TODO(yezid): confirme que no trata estos datos.',
        },
      ],
    ],
  },
  {
    id: 'transfers',
    title: 'Transferencias internacionales',
    paragraphs: [
      [
        {
          text: 'Google, Web3Forms, Cloudflare y el colector de métricas pueden estar fuera del país de quien visita. El código no nombra un mecanismo (cláusulas tipo, decisión de adecuación u otro). TODO(yezid): el mecanismo que quiere publicar para cada uno.',
        },
      ],
    ],
  },
  {
    id: 'retention',
    title: 'Conservación',
    paragraphs: [
      [
        {
          text: 'La elección en el navegador dura 12 meses (365 días) o hasta que cambie la versión de la configuración. Hoy esa versión es 1.',
        },
      ],
      [
        {
          text: 'El registro en consent_events no tiene un borrado en el código. TODO(yezid): plazo del registro.',
        },
      ],
      [
        {
          text: 'Los comentarios no tienen fecha de borrado en la tabla. TODO(yezid): cuánto siguen en pending y approved.',
        },
      ],
      [
        {
          text: 'El contacto no se guarda en este repositorio. TODO(yezid): plazo en Web3Forms y en su bandeja.',
        },
      ],
      [
        {
          text: 'La retención de la propiedad de Google Analytics no está en el código. TODO(yezid): el ajuste de conservación de datos de G-M5T95FWH2Z.',
        },
      ],
      [
        {
          text: 'El colector de métricas no tiene un plazo en el código. TODO(yezid): ese plazo.',
        },
      ],
    ],
  },
  {
    id: 'rights',
    title: 'Derechos',
    paragraphs: [
      [
        {
          text: 'Si el RGPD o el UK GDPR aplica, usted puede pedir acceso, rectificación, supresión, limitación y portabilidad, oponerse y retirar el consentimiento. También puede reclamar ante la autoridad de su país. TODO(yezid): la autoridad que quiere nombrar (SIC, un DPA de la UE o el ICO) según donde esté establecido.',
        },
      ],
      [
        {
          text: 'Si la Ley 1581 de 2012 de Colombia aplica a este tratamiento, usted puede conocer, actualizar y rectificar sus datos; pedir prueba de la autorización; saber para qué se usan; revocar la autorización y pedir la supresión; y acceder en forma gratuita. La queja va a la Superintendencia de Industria y Comercio. TODO(yezid): si Notofilia está sujeta a esa ley y si el banco de datos está en el RNBD. El código no trae ese número.',
        },
      ],
      [
        {
          text: 'Si la CCPA/CPRA de California aplica, usted puede saber, corregir, borrar y pedir que no se vendan ni se compartan sus datos. Este código no vende datos personales ni los comparte para publicidad comportamental entre sitios. Global Privacy Control se trata como ese rechazo. TODO(yezid): si el sitio cumple los umbrales de la ley de California.',
        },
      ],
      [
        { text: 'Para pedir algo, use el' },
        { text: 'formulario de contacto', href: '/contacto/' },
        { text: '. TODO(yezid): un correo de privacidad. No hay un formulario distinto para derechos.' },
      ],
    ],
  },
  {
    id: 'withdraw',
    title: 'Cambiar o retirar el consentimiento',
    paragraphs: [
      [
        {
          text: 'En el pie de cada página está «Configuración de cookies». En inglés, «Cookie settings». Abre las mismas preferencias. Rechazar las no esenciales está en la primera capa, al mismo tamaño, peso y contraste que aceptar. No hace falta más pasos para retirar que para aceptar.',
        },
      ],
      [
        {
          text: 'Quitar la analítica borra las cookies _ga y _ga_* y, en las visitas siguientes, no vuelve a cargar Google Analytics ni las métricas. Quitar la publicidad deja ad_storage, ad_user_data y ad_personalization en denied y no carga el script de news.google.com.',
        },
      ],
    ],
  },
  {
    id: 'gpc',
    title: 'Global Privacy Control',
    paragraphs: [
      [
        {
          text: 'Si el navegador envía Global Privacy Control (navigator.globalPrivacyControl o la cabecera Sec-GPC: 1), las categorías no esenciales quedan rechazadas sin un clic y verá un aviso corto de que la señal se respetó. Una elección expresa en este sitio, de esta versión y dentro de los 12 meses, prevalece. /.well-known/gpc.json declara que el sitio honra la señal.',
        },
      ],
    ],
  },
  {
    id: 'children',
    title: 'Menores',
    paragraphs: [
      [
        {
          text: 'El catálogo no pide la edad y no está escrito como un servicio para niños. TODO(yezid): la edad mínima que quiere publicar. Si un padre o una madre cree que un niño envió un formulario, puede pedir el borrado por el contacto.',
        },
      ],
    ],
  },
  {
    id: 'updated',
    title: 'Actualización',
    paragraphs: [
      [
        {
          text: 'Última actualización: 1 de diciembre de 2026. Versión de la configuración de cookies: 1.',
        },
      ],
    ],
  },
];

const enSections: PrivacySection[] = [
  {
    id: 'controller',
    title: 'Who is responsible, and how to reach us',
    paragraphs: [
      [
        {
          text: 'Notofilia is the private collection and bilingual catalogue at notofilia.com, founded by Yezid Acosta. Yezid Acosta decides what happens to personal data on this site.',
        },
      ],
      [
        {
          text: 'The footer names Cybercon Solutions (cybercon-solutions.com) as the designer of the page. The code does not show Cybercon receiving the forms. TODO(yezid): confirm whether Cybercon Solutions processes personal data or only designed the site.',
        },
      ],
      [
        {
          text: 'The repository has no postal address and no mailbox used only for privacy. For a right or a question, use the',
        },
        { text: 'contact form', href: '/contacto/' },
        { text: '.' },
      ],
      [
        {
          text: 'TODO(yezid): postal address, the country where the controller is established, and a monitored privacy email.',
        },
      ],
    ],
  },
  {
    id: 'data',
    title: 'What is collected',
    paragraphs: [
      [
        {
          text: 'Contact form. Name, email, country (if you type one), and message. The browser sends them to https://api.web3forms.com/submit with the access key that is in the page. That page also loads Cloudflare Turnstile, action contact, from https://challenges.cloudflare.com/turnstile/v0/api.js.',
        },
      ],
      [
        {
          text: 'Newsletter, on the homepage. The form does not point at a mailing list. It is a GET to the contact page and puts the address in the query string. The box starts unchecked. The code does not send a newsletter or an unsubscribe link, because there is no provider. TODO(yezid): if you will use a provider, name it and confirm that every email carries an unsubscribe link.',
        },
      ],
      [
        {
          text: 'Comments on news articles. A name (2 to 60 characters) and a comment (3 to 1,500). They are stored in the D1 database comments_db, table comments, with status pending until someone approves them. No email is asked. Turnstile, action comment, checks the submission. The IP in the CF-Connecting-IP header is sent to Cloudflare only for that check and is not written into the table.',
        },
      ],
      [
        {
          text: 'Analytics, only if you accept it. Google Analytics 4, measurement ID G-M5T95FWH2Z, from https://www.googletagmanager.com/gtag/js. Web Vitals (CLS, INP, LCP, and TTFB) go to https://rum-collector.leaderint.workers.dev with site_id 19828, the path, the user agent, and a 20-character page id. The library comes from https://web-vitals-script.leaderint.workers.dev. That file says the metrics do not use cookies. TODO(yezid): the legal name of whoever operates those two workers.',
        },
      ],
      [
        {
          text: 'Advertising. The code does not load an ad pixel. The category covers the Google preferred-source button, which requests https://news.google.com/swg/js/v1/publisher.js and an iframe, only if you accept it. Otherwise the link to https://www.google.com/preferences/source?q=notofilia.com stays.',
        },
      ],
      [
        {
          text: 'Consent log. When you choose, or when Global Privacy Control is honored, the browser calls /api/consent with a random id, the configuration version, the language, the source (banner or gpc), and the decision for each category. The server stores the id only as a SHA-256 hash, the server time, and those decisions, in the consent_events table of the same D1 database comments_db. It does not store an IP, a name, or an email. If that same decision is already the latest row for that id, it does not store another. If too many writes arrive in a minute, if that id already has many rows, or if the table reaches its cap, it does not write. TODO(yezid): set the CONSENT_HASH_SALT secret on the Worker. If it is missing, the hash is computed without that secret. TODO(yezid): say if you want a database other than comments_db.',
        },
      ],
      [
        {
          text: 'Banknote identification. /api/identify returns 410 and does not store the submission.',
        },
      ],
      [
        {
          text: 'What this code does not ask for: an account, a password, a payment, or the browser’s location. The typefaces are files on this site under /fonts/ (Montenegrin Gothic One and Source Sans 3). There is no request to fonts.googleapis.com. Facebook and X are footer links, with no embedded SDK. cf-image-fallback.js is a first-party script: if a Cloudflare resized image fails, it loads the original file. It stores nothing and calls no third party.',
        },
      ],
      [
        {
          text: 'On notofilia.com the Cloudflare zone inserts the Web Analytics beacon from static.cloudflareinsights.com into every HTML page. That file is not in the repository, and it does not appear on the workers.dev hostname. TODO(yezid): confirm whether Zaraz or Bot Fight Mode add cookies, and the name and duration of any zone cookie.',
        },
      ],
    ],
  },
  {
    id: 'purposes',
    title: 'Purposes and legal basis',
    paragraphs: [
      [
        {
          text: 'Contact: to reply to the message you send. The basis that matches that form is GDPR Article 6(1)(b) (a request from the person). TODO(yezid): confirm if you want a different basis published.',
        },
      ],
      [
        {
          text: 'Newsletter: the checkbox is consent, Article 6(1)(a). The site does not send that email today.',
        },
      ],
      [
        {
          text: 'Comments: to review them and, if approved, show them on that article, because the writer asked for that. TODO(yezid): set the basis (consent or legitimate interest) and the retention period.',
        },
      ],
      [
        {
          text: 'Analytics and the Google button: consent, Article 6(1)(a), and the cookie rule. Both start denied. Closing the notice, scrolling, or going to another page is not acceptance.',
        },
      ],
      [
        {
          text: 'Turnstile: form security. Legitimate interest, Article 6(1)(f), and a strictly necessary means.',
        },
      ],
      [
        {
          text: 'Consent log: to be able to demonstrate the choice (Article 7(1)) and legitimate interest (Article 6(1)(f)).',
        },
      ],
    ],
  },
  {
    id: 'cookies',
    title: 'Cookies and storage',
    paragraphs: [
      [
        {
          text: 'Before a choice, the site does not request Google Analytics, the metrics collector, or the news.google.com script, and it does not write _ga cookies. An inline notice only sets Google consent to denied: analytics_storage, ad_storage, ad_user_data, and ad_personalization. Analytics, if you accept it, updates analytics_storage only. Advertising updates ad_storage, ad_user_data, and ad_personalization. A saved rejection keeps those scripts off on later visits. Turning analytics off deletes _ga and _ga_*, and also _gid or _gat if the browser has them.',
        },
      ],
      [
        {
          text: 'The advertising category does not write a first-party cookie. This site does not set cookie_expires: if Google writes _ga, the lifetime is Google’s default, two years, not a value from this repository.',
        },
      ],
    ],
    table: {
      caption: 'Storage this repository can create',
      headers: ['Name', 'Vendor', 'Purpose', 'Category', 'Duration'],
      rows: [
        [
          'notofilia-consent (localStorage)',
          'Notofilia',
          'Configuration version, time, analytics on or off, advertising on or off, source of the choice, and a random id',
          'Strictly necessary',
          '12 months (365 days); if the version changes, the notice returns',
        ],
        [
          'notofilia-gpc-ack (sessionStorage)',
          'Notofilia',
          'Hides the privacy-signal note in this tab. It does not grant the rest',
          'Strictly necessary',
          'Until the tab closes',
        ],
        [
          '_ga',
          'Google',
          'Tells browsers apart for Analytics 4, only after analytics is accepted',
          'Analytics',
          '2 years, Google’s default. This site does not change it',
        ],
        [
          '_ga_* (for this property, _ga_M5T95FWH2Z)',
          'Google',
          'GA4 property state, only after analytics is accepted',
          'Analytics',
          '2 years, Google’s default. This site does not change it',
        ],
        [
          '_gid, _gat',
          'Google',
          'Older Analytics cookies. This code does not request them; it deletes them if they are present when analytics is rejected',
          'Analytics',
          'TODO(yezid): no lifetime of our own is in the repository',
        ],
        [
          'Turnstile or Cloudflare zone cookies',
          'Cloudflare',
          'Check that a contact message or a comment is not automatic. The widget comes from challenges.cloudflare.com. The name is not in the repository. TODO(yezid): confirm names and durations, including any zone cookie',
          'Strictly necessary',
          'TODO(yezid): duration is not in the repository',
        ],
      ],
    },
  },
  {
    id: 'processors',
    title: 'Processors and third parties',
    paragraphs: [
      [
        {
          text: 'Google. Analytics 4 (G-M5T95FWH2Z) and the preferred-source button (news.google.com). TODO(yezid): the contracting legal name, a data-processing agreement, and standard clauses, if any exist.',
        },
      ],
      [
        {
          text: 'Web3Forms. The browser sends the contact form to api.web3forms.com. The repository does not name the company, the country, the inbox that receives the message, or how long they keep it. TODO(yezid): those four facts.',
        },
      ],
      [
        {
          text: 'Cloudflare. The site runs on the notofilia-v2 Worker. Turnstile checks the forms. Comments and the consent log live in the D1 database comments_db. TODO(yezid): the account entity and a data-processing agreement.',
        },
      ],
      [
        {
          text: 'Metrics collector. rum-collector.leaderint.workers.dev and web-vitals-script.leaderint.workers.dev, site_id 19828, only after analytics is accepted. TODO(yezid): who operates it.',
        },
      ],
      [
        {
          text: 'Cybercon Solutions. Design credit in the footer. TODO(yezid): confirm that they do not process this data.',
        },
      ],
    ],
  },
  {
    id: 'transfers',
    title: 'International transfers',
    paragraphs: [
      [
        {
          text: 'Google, Web3Forms, Cloudflare, and the metrics collector may sit outside the visitor’s country. The code does not name a transfer tool (standard clauses, an adequacy decision, or another). TODO(yezid): the tool you want published for each of them.',
        },
      ],
    ],
  },
  {
    id: 'retention',
    title: 'Retention',
    paragraphs: [
      [
        {
          text: 'The choice in the browser lasts 12 months (365 days), or until the configuration version changes. That version is 1 today.',
        },
      ],
      [
        {
          text: 'The consent_events log has no deletion in the code. TODO(yezid): how long the log is kept.',
        },
      ],
      [
        {
          text: 'Comments have no deletion date in the table. TODO(yezid): how long pending and approved rows stay.',
        },
      ],
      [
        {
          text: 'The contact message is not stored in this repository. TODO(yezid): how long Web3Forms and your inbox keep it.',
        },
      ],
      [
        {
          text: 'Google Analytics property retention is not in the code. TODO(yezid): the data-retention setting on G-M5T95FWH2Z.',
        },
      ],
      [
        {
          text: 'The metrics collector has no period in the code. TODO(yezid): that period.',
        },
      ],
    ],
  },
  {
    id: 'rights',
    title: 'Rights',
    paragraphs: [
      [
        {
          text: 'If the GDPR or the UK GDPR applies, you can ask for access, rectification, erasure, restriction, and portability, object, and withdraw consent. You can also complain to the authority in your country. TODO(yezid): the authority you want named (SIC, an EU DPA, or the ICO), depending on where you are established.',
        },
      ],
      [
        {
          text: 'If Colombia’s Law 1581 of 2012 applies to this processing, you can know, update, and rectify your data; ask for proof of the authorization; be told what the data is used for; revoke the authorization and ask for erasure; and access the data free of charge. A complaint goes to the Superintendence of Industry and Commerce. TODO(yezid): whether Notofilia is subject to that law and whether the database is registered in the RNBD. The code does not contain that number.',
        },
      ],
      [
        {
          text: 'If the California CCPA/CPRA applies, you can know, correct, delete, and ask that your data not be sold or shared. This code does not sell personal data or share it for cross-context behavioral advertising. Global Privacy Control is treated as that opt-out. TODO(yezid): whether the site meets the California thresholds.',
        },
      ],
      [
        { text: 'To ask for something, use the' },
        { text: 'contact form', href: '/contacto/' },
        { text: '. TODO(yezid): a privacy email. There is no separate form for rights requests.' },
      ],
    ],
  },
  {
    id: 'withdraw',
    title: 'How to change or withdraw consent',
    paragraphs: [
      [
        {
          text: 'Every page footer has “Configuración de cookies”. In English, “Cookie settings”. It opens the same preferences. Reject non-essential sits on the first layer, at the same size, weight, and contrast as accept. Withdrawing takes no more steps than accepting.',
        },
      ],
      [
        {
          text: 'Turning analytics off deletes the _ga and _ga_* cookies and, on later visits, does not load Google Analytics or the metrics again. Turning advertising off leaves ad_storage, ad_user_data, and ad_personalization denied and does not load the news.google.com script.',
        },
      ],
    ],
  },
  {
    id: 'gpc',
    title: 'Global Privacy Control',
    paragraphs: [
      [
        {
          text: 'If the browser sends Global Privacy Control (navigator.globalPrivacyControl or the Sec-GPC: 1 header), non-essential categories are rejected with no click, and a short note says the signal was honored. An explicit choice on this site, of this version and inside 12 months, still wins. /.well-known/gpc.json says the site honors the signal.',
        },
      ],
    ],
  },
  {
    id: 'children',
    title: 'Children',
    paragraphs: [
      [
        {
          text: 'The catalogue does not ask for an age and is not written as a service for children. TODO(yezid): the minimum age you want published. If a parent thinks a child sent a form, they can ask for deletion through the contact form.',
        },
      ],
    ],
  },
  {
    id: 'updated',
    title: 'Last updated',
    paragraphs: [
      [
        {
          text: 'Last updated: 1 December 2026. Cookie configuration version: 1.',
        },
      ],
    ],
  },
];

export const privacyCopy = {
  es: {
    metaTitle: 'Política de privacidad y cookies | Notofilia',
    metaDescription:
      'Quién responde por Notofilia, qué recogen el contacto, los comentarios y la analítica, y cómo aceptar o retirar las cookies.',
    title: 'Política de privacidad y cookies',
    kicker: 'Privacidad',
    lead: 'Esta página describe solo lo que el código de Notofilia recoge, guarda o pide a otro servidor.',
    home: 'Inicio',
    nav: 'Política de privacidad y cookies',
    breadcrumb: 'Migas de pan',
    sections: esSections,
  },
  en: {
    metaTitle: 'Privacy and cookie policy | Notofilia',
    metaDescription:
      'Who is responsible for Notofilia, what the contact form, comments, and analytics collect, and how to accept or withdraw cookies.',
    title: 'Privacy and cookie policy',
    kicker: 'Privacy',
    lead: 'This page describes only what the Notofilia code collects, stores, or sends to another server.',
    home: 'Home',
    nav: 'Privacy and cookie policy',
    breadcrumb: 'Breadcrumb',
    sections: enSections,
  },
} as const;
