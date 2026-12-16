import type { Locale } from '../lib/locale-paths';

export type FaqItem = {
  question: { es: string; en: string };
  answer: { es: string; en: string };
};

export function localizeFaq(items: readonly FaqItem[], locale: Locale): { question: string; answer: string }[] {
  return items.map((item) => ({ question: item.question[locale], answer: item.answer[locale] }));
}

/** Collector guides with visible FAQ markup (homepage featured + grading/Mylar pair). */
export const guideFaqs: Record<string, FaqItem[]> = {
  'grados-deterioro-billete-colombiano': [
    {
      question: {
        es: '¿Qué es el grado de conservación de un billete?',
        en: 'What is a banknote’s conservation grade?',
      },
      answer: {
        es: 'Es la descripción estandarizada del estado físico del papel: dobleces, esquinas, limpieza, tintas y reparaciones. Las casas como PMG y PCGS lo expresan en una escala de 70 puntos; los catálogos usan siglas como UNC, EF, VF, F, VG y Poor.',
        en: 'It is the standardized description of the paper’s physical state: folds, corners, cleanliness, inks, and repairs. Services such as PMG and PCGS express it on a 70-point scale; catalogues use abbreviations such as UNC, EF, VF, F, VG, and Poor.',
      },
    },
    {
      question: {
        es: '¿Por qué un billete UNC vale más que uno usado?',
        en: 'Why is an UNC note worth more than a used one?',
      },
      answer: {
        es: 'Porque casi todos los billetes modernos circulan y se desgastan; los que se conservan sin dobleces son pocos. Esa rareza de condición, y el hecho de que el deterioro es irreversible, concentra la demanda en los grados altos.',
        en: 'Because almost all modern notes circulate and wear; those kept without folds are few. That condition rarity, and the fact that wear is irreversible, concentrates demand at the high grades.',
      },
    },
    {
      question: {
        es: '¿Los precios de la tabla son una tasación?',
        en: 'Are the table prices an appraisal?',
      },
      answer: {
        es: 'No. Son estimaciones de orientación a partir de anuncios y referencias públicas. El valor real lo fija lo que un comprador pague el día de la venta; Notofilia no vende billetes ni publica listas oficiales de precios.',
        en: 'No. They are orientation estimates from listings and public references. Real value is what a buyer pays on the day of the sale; Notofilia does not sell notes or publish official price lists.',
      },
    },
  ],
  'errores-impresion-billete-50000-precio': [
    {
      question: {
        es: '¿Un billete con error de impresión vale siempre más?',
        en: 'Is a note with a printing error always worth more?',
      },
      answer: {
        es: 'No. Solo suma valor un error auténtico, identificable y buscado por los coleccionistas. Un doblez de uso, un desteñido o una mancha son daños y restan valor.',
        en: 'No. Only a genuine, identifiable error that collectors chase adds value. A circulation fold, fading, or a stain is damage and subtracts value.',
      },
    },
    {
      question: {
        es: '¿Puedo cambiar un billete con error en el Banco de la República?',
        en: 'Can I exchange an error note at Banco de la República?',
      },
      answer: {
        es: 'El Banco evalúa autenticidad y cambiabilidad con criterios escritos para billetes deteriorados o fraccionados, y la página consultada no habla de errores de fabricación. Cambiarlo por uno nuevo, además, le quita su valor como pieza de colección.',
        en: 'The bank reviews authenticity and exchangeability under written rules for worn or fragmented notes, and the page consulted does not discuss manufacturing errors. Exchanging it for a new note, moreover, removes its value as a collectible.',
      },
    },
    {
      question: {
        es: '¿Un serial bajo es un error de impresión?',
        en: 'Is a low serial a printing error?',
      },
      answer: {
        es: 'No. Es una numeración especial: el billete está bien impreso y su valor viene de la demanda por ese número, no de una falla.',
        en: 'No. It is special numbering: the note is correctly printed and its value comes from demand for that number, not from a fault.',
      },
    },
  ],
  'mejores-empresas-certificacion-monedas-billetes': [
    {
      question: {
        es: '¿Por qué certificar un billete o una moneda?',
        en: 'Why grade a banknote or a coin?',
      },
      answer: {
        es: 'Una casa de primer nivel autentica la pieza, asigna un grado en la escala Sheldon del 1 al 70 y la sella en una cápsula inerte. Eso fija un criterio compartido de estado y hace más fácil vender, heredar o asegurar el ejemplar.',
        en: 'A top-tier service authenticates the piece, assigns a Sheldon 1-to-70 grade, and seals it in an inert holder. That creates a shared condition language and makes the example easier to sell, inherit, or insure.',
      },
    },
    {
      question: {
        es: '¿Qué es la escala Sheldon del 1 al 70?',
        en: 'What is the Sheldon 1-to-70 scale?',
      },
      answer: {
        es: 'Es la escala que usan PMG, PCGS, NGC y las demás casas respetadas: 1 es apenas identificable y 70 es perfección bajo el microscopio. En papel, a los grados altos se añaden a menudo EPQ o PPQ cuando el billete no ha sido lavado ni planchado.',
        en: 'It is the scale used by PMG, PCGS, NGC, and the other respected houses: 1 is barely identifiable and 70 is perfection under a microscope. On paper, high grades often add EPQ or PPQ when the note has not been washed or pressed.',
      },
    },
    {
      question: {
        es: '¿PMG, PCGS o NGC: cuál elegir?',
        en: 'PMG, PCGS, or NGC: which should I choose?',
      },
      answer: {
        es: 'Para un billete raro de alto valor, PMG o PCGS Banknote son el estándar de mercado; para moneda, PCGS y NGC mandan. ANACS e ICG sirven cuando el valor medio no justifica la tarifa de las dos grandes, sobre todo en variedades y errores.',
        en: 'For a rare high-value note, PMG or PCGS Banknote are the market standard; for coins, PCGS and NGC lead. ANACS and ICG make sense when mid-value pieces cannot justify top-tier fees, especially for varieties and errors.',
      },
    },
  ],
  'mylar-si-plastico-no-como-guardar-billetes': [
    {
      question: {
        es: '¿Por qué el PVC daña los billetes?',
        en: 'Why does PVC damage banknotes?',
      },
      answer: {
        es: 'El cloruro de polivinilo es el plástico barato de muchos álbumes: con el tiempo amarillea el papel, corre las tintas y deja un residuo graso. El daño se confunde con el cuidado porque el álbum se compró precisamente para proteger.',
        en: 'Polyvinyl chloride is the cheap plastic in many albums: over time it yellows paper, lifts inks, and leaves a greasy film. The damage is easy to mistake for care, because the album was bought to protect the notes.',
      },
    },
    {
      question: {
        es: '¿Qué es Mylar y por qué es el material seguro?',
        en: 'What is Mylar, and why is it the safe sleeve?',
      },
      answer: {
        es: 'Mylar es un poliéster de calidad de archivo que museos, bibliotecas y casas de certificación usan desde hace más de medio siglo. No plastifica el papel ni cede plastificantes, así que el billete puede guardarse años sin pegarse a la funda.',
        en: 'Mylar is archival-quality polyester that museums, libraries, and grading services have used for more than half a century. It does not plasticize the paper or leach plasticizers, so a note can sit for years without sticking to the sleeve.',
      },
    },
    {
      question: {
        es: '¿Cómo guardar billetes si no están encapsulados?',
        en: 'How should I store banknotes that are not slabbed?',
      },
      answer: {
        es: 'Use fundas de poliéster inerte, no álbumes de PVC, y manipule el papel con las manos limpias o con guantes de algodón. La cápsula de PMG o PCGS es otra capa de protección; no sustituye un almacenamiento seco y estable.',
        en: 'Use inert polyester sleeves, not PVC albums, and handle paper with clean hands or cotton gloves. A PMG or PCGS holder is another layer of protection; it does not replace dry, stable storage.',
      },
    },
  ],
  'tres-imprentas-misterio-pie-imprenta-billetes-colombianos': [
    {
      question: {
        es: '¿IBB e IBSFB son dos imprentas distintas?',
        en: 'Are IBB and IBSFB two different printers?',
      },
      answer: {
        es: 'No. Son el mismo taller interno del Banco de la República. El pie cambió de «Imprenta de Billetes – Bogotá» a «Imprenta de Billetes – Santa Fe de Bogotá» y luego a «Banco de la República» cuando cambió el nombre oficial de la ciudad y, más tarde, el diseño del billete.',
        en: 'No. They are the same in-house Banco de la República works. The imprint moved from “Imprenta de Billetes – Bogotá” to “Imprenta de Billetes – Santa Fe de Bogotá” and later to “Banco de la República” when the city’s official name, and later the note design, changed.',
      },
    },
    {
      question: {
        es: '¿Cuándo empezó a imprimir billetes el Banco de la República?',
        en: 'When did the Banco de la República start printing banknotes?',
      },
      answer: {
        es: 'La Imprenta de Billetes abrió en Bogotá el 23 de octubre de 1959; su primera emisión fue el 1 peso azul (Pick 404). Antes, el banco encargó el papel sobre todo a la American Bank Note Company y a Thomas De La Rue.',
        en: 'The Imprenta de Billetes opened in Bogotá on 23 October 1959; its first issue was the blue 1-peso (Pick 404). Before that the bank ordered paper mainly from the American Bank Note Company and Thomas De La Rue.',
      },
    },
    {
      question: {
        es: '¿El catálogo Pick trata IBB e IBSFB como firmas distintas?',
        en: 'Does the Pick catalog treat IBB and IBSFB as different firms?',
      },
      answer: {
        es: 'El Standard Catalog of World Paper Money registra las abreviaturas IBB e IBSFB en filas distintas porque el pie impreso cambia. Eso no implica dos empresas: en esta colección se documentan como un solo taller del banco emisor.',
        en: 'The Standard Catalog of World Paper Money records the IBB and IBSFB abbreviations on different rows because the printed imprint changes. That does not mean two firms: this collection documents them as one works of the issuing bank.',
      },
    },
  ],
  'como-empezar-coleccion-billetes': [
    {
      question: {
        es: '¿Cómo empezar una colección de billetes?',
        en: 'How do I start a banknote collection?',
      },
      answer: {
        es: 'Elija un eje —un país, un periodo o un tema— y compre piezas que pueda documentar: emisor, fecha, Pick o catálogo local, y estado. Un glosario y un catálogo de tipos evitan pagar de más por un ejemplar común o por un grado inflado.',
        en: 'Pick a focus — a country, a period, or a theme — and buy pieces you can document: issuer, date, Pick or a local catalog, and condition. A glossary and a type catalog keep you from overpaying for a common note or an inflated grade.',
      },
    },
    {
      question: {
        es: '¿Hace falta certificar las primeras piezas?',
        en: 'Do I need to grade the first pieces?',
      },
      answer: {
        es: 'No. La certificación tiene sentido en piezas de alto valor o cuando necesite un árbitro de autenticidad. Para empezar, una funda de poliéster y fotos claras del anverso y el reverso bastan para llevar el inventario.',
        en: 'No. Grading matters for high-value pieces or when you need an authenticity referee. To start, a polyester sleeve and clear face and back photos are enough to keep an inventory.',
      },
    },
    {
      question: {
        es: '¿Notofilia vende billetes para empezar?',
        en: 'Does Notofilia sell banknotes for beginners?',
      },
      answer: {
        es: 'No. Notofilia es una colección privada y un catálogo bilingüe; nada de lo que se muestra está a la venta. Las fichas y las guías sirven para identificar tipos, no como escaparate comercial.',
        en: 'No. Notofilia is a private collection and a bilingual catalogue; nothing shown is for sale. The records and guides are for identifying types, not a shop window.',
      },
    },
  ],
};

export const seriesFaqs: Record<string, FaqItem[]> = {
  colombia: [
    {
      question: {
        es: '¿Qué billetes colombianos documenta Notofilia?',
        en: 'Which Colombian banknotes does Notofilia document?',
      },
      answer: {
        es: 'La vitrina cubre independencia, banca libre, Banco Nacional, Junta de Conversión, el Banco de la República, tiquetes de transporte, bonos políticos de recaudo y errores de impresión, con fichas publicadas a medida que se fotografían las piezas. No es un catálogo completo de todos los Pick colombianos.',
        en: 'The case covers independence issues, free banking, the Banco Nacional, the Conversion Board, the Banco de la República, transport tickets, political fundraising bonds, and printing errors, with note pages published as pieces are photographed. It is not a complete catalog of every Colombian Pick number.',
      },
    },
    {
      question: {
        es: '¿Notofilia vende billetes del Banco de la República?',
        en: 'Does Notofilia sell Banco de la República banknotes?',
      },
      answer: {
        es: 'No. Todas las piezas pertenecen a una colección privada y ninguna está a la venta. El sitio cita Pick, TBB, González White (BG#) y Hernández (Cód.) cuando esas referencias existen en la ficha.',
        en: 'No. Every piece belongs to a private collection and none is for sale. The site cites Pick, TBB, González White (BG#), and Hernández (Cód.) when those references exist on the record.',
      },
    },
    {
      question: {
        es: '¿En qué se diferencia este catálogo del de Pick o del museo del BanRep?',
        en: 'How is this catalog different from Pick or the BanRep museum?',
      },
      answer: {
        es: 'Pick enumera tipos; la Colección Numismática del Banco de la República es un museo institucional. Notofilia documenta ejemplares concretos de una colección privada, con fotos, serial cuando se lee y fuentes, sin republicar precios.',
        en: 'Pick lists types; the Banco de la República Numismatic Collection is an institutional museum. Notofilia documents specific examples from a private collection, with photos, a serial when it can be read, and sources, without republishing prices.',
      },
    },
  ],
  'united-states': [
    {
      question: {
        es: '¿Qué papel moneda de Estados Unidos hay en Notofilia?',
        en: 'What United States paper money is in Notofilia?',
      },
      answer: {
        es: 'La vitrina reúne colonial, obsoletos, confederados, Demand Notes, United States Notes, Fractional Currency, National Bank Notes, Treasury Notes, certificados de oro y plata, el recorte de 1928–1929, Reserva Federal, certificados de pago militar, pop art y misceláneos. Varias de esas clases aún no tienen ficha: no se inventa un serial. No es un catálogo completo de Friedberg: es el inventario de los ejemplares documentados aquí.',
        en: 'The case brings together colonial issues, obsolete notes, Confederates, Demand Notes, United States Notes, Fractional Currency, National Bank Notes, Treasury Notes, gold and silver certificates, the 1928–1929 size change, Federal Reserve notes, military payment certificates, pop art, and miscellaneous issues. Several of those classes still have no note page: a serial is not invented. It is not a complete Friedberg catalog: it is the inventory of the examples documented here.',
      },
    },
    {
      question: {
        es: '¿Cuál fue el primer papel federal de circulación general?',
        en: 'What was the first federal paper of general circulation?',
      },
      answer: {
        es: 'Los Demand Notes de 1861 (5, 10 y 20 dólares), pagaderos a la vista en metálico. El U.S. Currency Education Program y el BEP los sitúan como la primera circulación general del Tesoro y el origen del apodo «greenback». Los United States Notes de 1862 los sustituyeron como curso legal. En esta colección aún no hay un Demand Note con foto y serial.',
        en: 'The Demand Notes of 1861 ($5, $10, and $20), payable on demand in coin. The U.S. Currency Education Program and the BEP place them as the Treasury’s first general circulation and the origin of the nickname “greenback.” United States Notes of 1862 replaced them as legal tender. This collection does not yet hold a Demand Note with a photograph and serial.',
      },
    },
    {
      question: {
        es: '¿Qué es el 1 dólar Educational Series de 1896?',
        en: 'What is the 1896 Educational Series $1?',
      },
      answer: {
        es: 'Es un certificado de plata de tamaño grande, Fr. 224 (P#335(1)), firmas Tillman–Morgan, sello rojo y seriales azules. El anverso es History Instructing Youth; el reverso, Martha y George Washington. Esta pieza es el serial B3207078. No es el Fr. 225 de Bruce–Roberts ni un Coin Note.',
        en: 'It is a large-size Silver Certificate, Fr. 224 (P#335(1)), Tillman–Morgan signatures, a red seal, and blue serials. The face is History Instructing Youth; the back, Martha and George Washington. This piece is serial B3207078. It is not the Bruce–Roberts Fr. 225 or a Coin Note.',
      },
    },
    {
      question: {
        es: '¿Qué es el 2 dólares Educational Series de 1896?',
        en: 'What is the 1896 Educational Series $2?',
      },
      answer: {
        es: 'Es un certificado de plata de tamaño grande, Fr. 247 (P#336(1)), firmas Tillman–Morgan, sello rojo, seriales azules y plancha C. El anverso es la Ciencia presentando el Vapor y la Electricidad al Comercio y la Manufactura; el reverso, Robert Fulton y Samuel F. B. Morse. Esta pieza es el serial 1712091. No es el Fr. 248 de Bruce–Roberts ni el United States Note de 1917.',
        en: 'It is a large-size Silver Certificate, Fr. 247 (P#336(1)), Tillman–Morgan signatures, a red seal, blue serials, and plate C. The face is Science presenting Steam and Electricity to Commerce and Manufacture; the back, Robert Fulton and Samuel F. B. Morse. This piece is serial 1712091. It is not the Bruce–Roberts Fr. 248 or the 1917 United States Note.',
      },
    },
    {
      question: {
        es: '¿Qué es el 5 dólares Educational Series de 1896?',
        en: 'What is the 1896 Educational Series $5?',
      },
      answer: {
        es: 'Es un certificado de plata de tamaño grande, Fr. 270 (P#337(3)), firmas Lyons–Roberts, sello rojo, seriales azules y plancha C. El anverso es la Electricidad presentando la luz al mundo; el reverso, Ulysses S. Grant y Philip H. Sheridan. Esta pieza es el serial 31528195. No es el Fr. 268 de Tillman–Morgan ni el Fr. 269 de Bruce–Roberts.',
        en: 'It is a large-size Silver Certificate, Fr. 270 (P#337(3)), Lyons–Roberts signatures, a red seal, blue serials, and plate C. The face is Electricity presenting light to the world; the back, Ulysses S. Grant and Philip H. Sheridan. This piece is serial 31528195. It is not the Tillman–Morgan Fr. 268 or the Bruce–Roberts Fr. 269.',
      },
    },
    {
      question: {
        es: '¿Qué es el 1 dólar certificado de plata serie 1928 (Funnyback)?',
        en: 'What is the Series 1928 $1 Silver Certificate (Funnyback)?',
      },
      answer: {
        es: 'Es un certificado de plata de tamaño pequeño, Fr. 1600 (P#412), firmas Tate–Mellon, sello y seriales azules, serie impresa SERIES OF 1928 sin letra. El apodo Funnyback describe el reverso verde con un ONE ornamental, no un error. Esta pieza es el serial H86110669A, bloque H–A, posición G, plancha de anverso 948, emisión ordinaria. No es el Fr. 1601 serie 1928 A, serial D00508932B.',
        en: 'It is a small-size Silver Certificate, Fr. 1600 (P#412), Tate–Mellon signatures, blue seal and serials, printed SERIES OF 1928 with no letter. The nickname Funnyback describes the green reverse with an ornamental ONE, not an error. This piece is serial H86110669A, H–A block, position G, face plate 948, a regular issue. It is not the Series 1928A Fr. 1601, serial D00508932B.',
      },
    },
    {
      question: {
        es: '¿Qué es el 1 dólar certificado de plata serie 1928 A (Funnyback)?',
        en: 'What is the Series 1928A $1 Silver Certificate (Funnyback)?',
      },
      answer: {
        es: 'Es un certificado de plata de tamaño pequeño, Fr. 1601 (P#412a), firmas Woods–Mellon, sello y seriales azules. El apodo Funnyback describe el reverso verde con un ONE ornamental, no un error. Esta pieza es el serial D00508932B, bloque D–B, emisión ordinaria. No es el Fr. 1600 serie 1928, serial H86110669A.',
        en: 'It is a small-size Silver Certificate, Fr. 1601 (P#412a), Woods–Mellon signatures, blue seal and serials. The nickname Funnyback describes the green reverse with an ornamental ONE, not an error. This piece is serial D00508932B, D–B block, a regular issue. It is not the Series 1928 Fr. 1600, serial H86110669A.',
      },
    },
    {
      question: {
        es: '¿Qué es el 1 dólar certificado de plata serie 1935 A de sello azul?',
        en: 'What is the blue-seal Series 1935A $1 Silver Certificate?',
      },
      answer: {
        es: 'Es un certificado de plata ordinario, P#416a (Fr. 1608), firmas Julian–Morgenthau, sello y seriales azules, reverso del Gran Sello sin IN GOD WE TRUST. La serie 1935 A nombra el tipo, no el año de numeración: este ejemplar, serial V94411136B, bloque V–B, se numeró entre el 27 de enero y el 3 de marzo de 1942. Circulada, sin encapsular. No es el HAWAII Fr. 2300, serial S40499058C, ni el sello amarillo Fr. 2306, serial B52497547C, ni el experimental S Fr. 1610, serial S74796042C, ni el experimental R Fr. 1609, serial S71208111C, ni el sello amarillo Fr. 2306, serial C78095129C, ni la estrella serie 1935 C, Fr. 1612★, serial ★25885207B.',
        en: 'It is an ordinary Silver Certificate, P#416a (Fr. 1608), Julian–Morgenthau signatures, blue seal and serials, and a Great Seal back with no IN GOD WE TRUST. Series 1935A names the type, not the numbering year: this piece, serial V94411136B, V–B block, was numbered between 27 January and 3 March 1942. Circulated, unslabbed. It is not the HAWAII Fr. 2300, serial S40499058C, the yellow seal Fr. 2306, serial B52497547C, the S experimental Fr. 1610, serial S74796042C, the R experimental Fr. 1609, serial S71208111C, the yellow seal Fr. 2306, serial C78095129C, or the Series 1935C star, Fr. 1612★, serial ★25885207B.',
      },
    },
    {
      question: {
        es: '¿Qué es el 1 dólar HAWAII serie 1935 A?',
        en: 'What is the Series 1935A HAWAII $1?',
      },
      answer: {
        es: 'Es un certificado de plata de emergencia, Hawaii P#36 (Fr. 2300), firmas Julian–Morgenthau, sello y seriales marrones y la sobreimpresión HAWAII. La serie 1935 A nombra el tipo, no el año de numeración: este ejemplar, serial S40499058C, bloque S–C, se numeró en 1944. El encapsulado registra PMG 58 EPQ — Choice About Uncirculated, certificado 1505944-014. No es el P#416a de sello azul, ni un Funnyback. El P#416a de esta colección es el Fr. 1608, serial V94411136B. El sello amarillo es el Fr. 2306, serial B52497547C, y el Fr. 2306, serial C78095129C. El experimental S es el Fr. 1610, serial S74796042C. El experimental R es el Fr. 1609, serial S71208111C.',
        en: 'It is an emergency Silver Certificate, Hawaii P#36 (Fr. 2300), Julian–Morgenthau signatures, brown seal and serials, and the HAWAII overprint. Series 1935A names the type, not the numbering year: this piece, serial S40499058C, S–C block, was numbered in 1944. The holder records PMG 58 EPQ — Choice About Uncirculated, certificate 1505944-014. It is not the blue-seal P#416a or a Funnyback. This collection’s P#416a is Fr. 1608, serial V94411136B. The yellow seal is Fr. 2306, serial B52497547C, and Fr. 2306, serial C78095129C. The S experimental is Fr. 1610, serial S74796042C. The R experimental is Fr. 1609, serial S71208111C.',
      },
    },
    {
      question: {
        es: '¿Qué es el 1 dólar experimental R serie 1935 A?',
        en: 'What is the Series 1935A R-experimental $1?',
      },
      answer: {
        es: 'Es un certificado de plata, P#416AR (Fr. 1609), firmas Julian–Morgenthau, sello y seriales azules y una R roja abajo a la derecha. La R nombra el papel corriente del ensayo de 1944; la S, Fr. 1610, el papel especial. El prefijo S del serial es la letra de bloque. La serie 1935 A nombra el tipo. Este ejemplar es el serial S71208111C, bloque S–C, en la corrida S70884001C–S72068000C, puesto 324.111, plancha de anverso I5840 y reverso 3358. Circulada, sin encapsular. No es el P#416a sin letra roja, Fr. 1608, serial V94411136B, ni el experimental S Fr. 1610, serial S74796042C, ni el HAWAII serial S40499058C, ni el sello amarillo Fr. 2306, ni la estrella serie 1935 C, Fr. 1612★, serial ★25885207B.',
        en: 'It is a Silver Certificate, P#416AR (Fr. 1609), Julian–Morgenthau signatures, a blue seal and blue serials, and a red R at lower right. R names the regular paper of the 1944 test; S, Fr. 1610, the special paper. The S prefix of the serial is the block letter. Series 1935A names the type. This piece is serial S71208111C, S–C block, in the run S70884001C–S72068000C, position 324,111, face plate I5840 and back plate 3358. Circulated, unslabbed. It is not the P#416a with no red letter, Fr. 1608, serial V94411136B, the S experimental Fr. 1610, serial S74796042C, the HAWAII note serial S40499058C, the yellow seal Fr. 2306, or the Series 1935C star, Fr. 1612★, serial ★25885207B.',
      },
    },
    {
      question: {
        es: '¿Qué es el 1 dólar certificado de plata serie 1935 C con estrella?',
        en: 'What is the Series 1935C $1 Silver Certificate star note?',
      },
      answer: {
        es: 'Es un certificado de plata de reposición, P#416c (Fr. 1612★), firmas Julian–Snyder, sello y seriales azules, reverso del Gran Sello sin IN GOD WE TRUST. La estrella abre el serial; la B final es la letra de bloque, no un distrito de la Reserva. La serie 1935 C nombra el tipo, no el año de este ejemplar: serial ★25885207B, bloque ★–B, posición G, plancha de anverso G5965 y reverso 4088. Circulada, sin encapsular. No es el Fr. 1608, serial V94411136B, ni el experimental S Fr. 1610, serial S74796042C, ni el experimental R Fr. 1609, serial S71208111C, ni el HAWAII Fr. 2300, serial S40499058C.',
        en: 'It is a replacement Silver Certificate, P#416c (Fr. 1612★), Julian–Snyder signatures, blue seal and serials, and a Great Seal back with no IN GOD WE TRUST. The star opens the serial; the final B is the block letter, not a Reserve district. Series 1935C names the type, not the year of this example: serial ★25885207B, ★–B block, position G, face plate G5965 and back plate 4088. Circulated, unslabbed. It is not Fr. 1608, serial V94411136B, the S experimental Fr. 1610, serial S74796042C, the R experimental Fr. 1609, serial S71208111C, or the HAWAII Fr. 2300, serial S40499058C.',
      },
    },
    {
      question: {
        es: '¿Qué es el 1 dólar experimental S serie 1935 A?',
        en: 'What is the Series 1935A S-experimental $1?',
      },
      answer: {
        es: 'Es un certificado de plata, P#416AS (Fr. 1610), firmas Julian–Morgenthau, sello y seriales azules y una S roja abajo a la derecha. La S nombra el papel especial del ensayo de 1944; la R, Fr. 1609, el papel corriente. Esta colección ficha la R, serial S71208111C. La serie 1935 A nombra el tipo. Este ejemplar es el serial S74796042C, bloque S–C, en la corrida S73884001C–S75068000C, plancha de anverso L 5566 y reverso 3837. Circulada, sin encapsular. No es el P#416a sin letra roja, Fr. 1608, serial V94411136B, ni el HAWAII serial S40499058C, ni el sello amarillo Fr. 2306, serial B52497547C, ni el Fr. 2306, serial C78095129C, ni la estrella serie 1935 C, Fr. 1612★, serial ★25885207B.',
        en: 'It is a Silver Certificate, P#416AS (Fr. 1610), Julian–Morgenthau signatures, a blue seal and blue serials, and a red S at lower right. S names the special paper of the 1944 test; R, Fr. 1609, the regular paper. This collection records the R, serial S71208111C. Series 1935A names the type. This piece is serial S74796042C, S–C block, in the run S73884001C–S75068000C, face plate L 5566 and back plate 3837. Circulated, unslabbed. It is not the P#416a with no red letter, Fr. 1608, serial V94411136B, the HAWAII note serial S40499058C, the yellow seal Fr. 2306, serial B52497547C or serial C78095129C, or the Series 1935C star, Fr. 1612★, serial ★25885207B.',
      },
    },
    {
      question: {
        es: '¿Qué es el 20 dólares HAWAII serie 1934 A?',
        en: 'What is the Series 1934A HAWAII $20?',
      },
      answer: {
        es: 'Es un Federal Reserve Note de emergencia, Fr. 2305, distrito L / 12 de San Francisco, firmas Julian–Morgenthau, sello y seriales marrones y la sobreimpresión HAWAII. La serie 1934 A nombra el tipo, no el año de numeración. Esta ficha reúne dos ejemplares del bloque L–A, numerados en 1944: L85934593A, el más limpio, plancha de anverso 42 y reverso 380, y L86654132A, más circulado, plancha de anverso 47 y reverso 382. Sin encapsular. No es el Fr. 2304 de 1934 sin letra, ni el 1 dólar HAWAII serial S40499058C, ni el 5 dólares HAWAII seriales L68013147A y L69086875A, ni el 10 dólares HAWAII serial L45104670B.',
        en: 'It is an emergency Federal Reserve Note, Fr. 2305, San Francisco district L / 12, Julian–Morgenthau signatures, brown seal and serials, and the HAWAII overprint. Series 1934A names the type, not the numbering year. This page gathers two L–A block examples, numbered in 1944: L85934593A, the cleaner one, face plate 42 and back plate 380, and L86654132A, more circulated, face plate 47 and back plate 382. Unslabbed. It is not Fr. 2304 (1934 without a letter), the HAWAII $1, serial S40499058C, the HAWAII $5, serials L68013147A and L69086875A, or the HAWAII $10, serial L45104670B.',
      },
    },
    {
      question: {
        es: '¿Qué es el 10 dólares HAWAII serie 1934 A?',
        en: 'What is the Series 1934A HAWAII $10?',
      },
      answer: {
        es: 'Es un Federal Reserve Note de emergencia, P#40 (Fr. 2303), distrito L / 12 de San Francisco, firmas Julian–Morgenthau, sello y seriales marrones y la sobreimpresión HAWAII. La serie 1934 A nombra el tipo, no el año de numeración. Este ejemplar es el serial L45104670B, bloque L–B, plancha de anverso L164 y reverso 903. Circulada, sin encapsular. No es el 5 dólares Fr. 2302, seriales L68013147A y L69086875A, ni el 20 dólares Fr. 2305, serial L86654132A, ni el 1 dólar HAWAII serial S40499058C.',
        en: 'It is an emergency Federal Reserve Note, P#40 (Fr. 2303), San Francisco district L / 12, Julian–Morgenthau signatures, brown seal and serials, and the HAWAII overprint. Series 1934A names the type, not the numbering year. This piece is serial L45104670B, L–B block, face plate L164 and back plate 903. Circulated, unslabbed. It is not the $5 Fr. 2302, serials L68013147A and L69086875A, the $20 Fr. 2305, serial L86654132A, or the HAWAII $1, serial S40499058C.',
      },
    },
    {
      question: {
        es: '¿Qué es el 5 dólares HAWAII serie 1934 A?',
        en: 'What is the Series 1934A HAWAII $5?',
      },
      answer: {
        es: 'Es un Federal Reserve Note de emergencia, P#38 (Fr. 2302), distrito L / 12 de San Francisco, firmas Julian–Morgenthau, sello y seriales marrones y la sobreimpresión HAWAII. La serie 1934 A nombra el tipo, no el año de numeración. Esta ficha reúne dos ejemplares del bloque L–A, en el tramo L66132001A–L69132000A: L68013147A, plancha de anverso C79 y reverso 1467, y L69086875A, más circulado, plancha de anverso 91 y reverso 1519. Sin encapsular. No es el Fr. 2301 de 1934 sin letra, ni la mula Fr. 2301m, ni el 10 dólares serial L45104670B, ni el 20 dólares serial L86654132A.',
        en: 'It is an emergency Federal Reserve Note, P#38 (Fr. 2302), San Francisco district L / 12, Julian–Morgenthau signatures, brown seal and serials, and the HAWAII overprint. Series 1934A names the type, not the numbering year. This page gathers two L–A block examples in the run L66132001A–L69132000A: L68013147A, face plate C79 and back plate 1467, and L69086875A, more circulated, face plate 91 and back plate 1519. Unslabbed. It is not Fr. 2301 (1934 without a letter), the Fr. 2301m mule, the $10 serial L45104670B, or the $20 serial L86654132A.',
      },
    },
    {
      question: {
        es: '¿Qué es el 10 dólares de sello amarillo serie 1934 A con estrella?',
        en: 'What is the Series 1934A yellow-seal $10 star note?',
      },
      answer: {
        es: 'Es un certificado de plata de emergencia, P#415Y (Fr. 2309★), firmas Julian–Morgenthau, sello amarillo del Tesoro y seriales azules de reposición. La serie 1934 A nombra el tipo, no el año de numeración: este ejemplar, serial ★01160539A, bloque ★–A, cae en el tramo ★01008001A–★01284000A, plancha de anverso 164 y reverso 807. Circulada, sin encapsular. No es el Fr. 2308 de 1934, ni el 1 dólar Fr. 2306, ni el 10 dólares HAWAII Fr. 2303.',
        en: 'It is an emergency Silver Certificate, P#415Y (Fr. 2309★), Julian–Morgenthau signatures, a yellow Treasury seal, and blue replacement serials. Series 1934A names the type, not the numbering year: this piece, serial ★01160539A, ★–A block, falls in the run ★01008001A–★01284000A, face plate 164 and back plate 807. Circulated, unslabbed. It is not the 1934 Fr. 2308, the $1 Fr. 2306, or the HAWAII $10 Fr. 2303.',
      },
    },
    {
      question: {
        es: '¿Qué es el 2 dólares United States Note de 1917?',
        en: 'What is the Series 1917 United States Note $2?',
      },
      answer: {
        es: 'Es un Legal Tender Note de tamaño grande —horse blanket— con Jefferson, el Capitolio y reverso Bracelet. Esta pieza es Fr. 60 (P#188(4)), firmas Speelman–White, serial B50400302A.',
        en: 'It is a large-size Legal Tender Note — a horse blanket — with Jefferson, the Capitol, and the Bracelet reverse. This piece is Fr. 60 (P#188(4)), Speelman–White signatures, serial B50400302A.',
      },
    },
    {
      question: {
        es: '¿Qué es el 1 dólar United States Note de 1917?',
        en: 'What is the Series 1917 United States Note $1?',
      },
      answer: {
        es: 'Es un Legal Tender Note de tamaño grande —horse blanket— con Washington, Colón avistando tierra y reverso Sawhorse. Esta pieza es Fr. 39 (P#187(5)), firmas Speelman–White, serial T55297699A, plancha G.',
        en: 'It is a large-size Legal Tender Note — a horse blanket — with Washington, Columbus sighting land, and the Sawhorse reverse. This piece is Fr. 39 (P#187(5)), Speelman–White signatures, serial T55297699A, plate G.',
      },
    },
    {
      question: {
        es: '¿Qué es el 1 dólar United States Note de 1928?',
        en: 'What is the Series 1928 United States Note $1?',
      },
      answer: {
        es: 'Es el único Legal Tender Note de 1 dólar en tamaño pequeño, Fr. 1500 (P#377), firmas Woods–Woodin, sello y seriales rojos y reverso Funnyback. La serie 1928 nombra el tipo: el BEP lo imprimió en 1933. Esta pieza es el serial A01772521A, bloque A–A, plancha de anverso 21 y reverso 2467. Circulada, sin encapsular. El certificado de plata serie 1928 A de esta colección es otro billete: sello azul, Fr. 1601, serial D00508932B.',
        en: 'It is the only small-size Legal Tender $1, Fr. 1500 (P#377), Woods–Woodin signatures, red seal and serials, and a Funnyback reverse. Series 1928 names the type: the BEP printed it in 1933. This piece is serial A01772521A, A–A block, face plate 21 and back plate 2467. Circulated, unslabbed. This collection’s Series 1928A Silver Certificate is a different note: blue seal, Fr. 1601, serial D00508932B.',
      },
    },
    {
      question: {
        es: '¿Qué es el 5 dólares United States Note de 1963?',
        en: 'What is the Series 1963 United States Note $5?',
      },
      answer: {
        es: 'Es el último Legal Tender Note de 5 dólares, Fr. 1536 (P#383), firmas Granahan–Dillon, sello y seriales rojos, y la primera serie de esa denominación con In God We Trust en el reverso. Esta pieza es el serial A26583630A, bloque A–A ordinario, posición B3, plancha de anverso B5 y reverso 1. Circulada, sin encapsular. Se distingue de la serie 1953C, mismas firmas pero sin el lema y en pliegos de 18 sujetos. No es la estrella Fr. 1536★, serial ★02955091A.',
        en: 'It is the last Legal Tender $5, Fr. 1536 (P#383), Granahan–Dillon signatures, red seal and serials, and the first series of that denomination with In God We Trust on the reverse. This piece is serial A26583630A, ordinary A–A block, position B3, face plate B5 and back plate 1. Circulated, unslabbed. It is distinct from Series 1953C, same signatures but without the motto and on 18-subject sheets. It is not the Series 1963 star, Fr. 1536★, serial ★02955091A.',
      },
    },
    {
      question: {
        es: '¿Qué es el 5 dólares United States Note de 1963 con estrella?',
        en: 'What is the Series 1963 United States Note $5 star note?',
      },
      answer: {
        es: 'Es un Legal Tender Note de tamaño pequeño, Fr. 1536★ (P#383), firmas Granahan–Dillon, sello y seriales rojos, reverso del Lincoln Memorial con IN GOD WE TRUST. Fue la última serie de 5 dólares de esa clase. Esta pieza es el serial de reposición ★02955091A, bloque ★–A, posición D3, plancha de anverso D8 y reverso 2. Sin encapsular. No es el ejemplar ordinario A26583630A ni el 5 dólares serie 1907, Fr. 91, serial M12980830.',
        en: 'It is a small-size Legal Tender Note, Fr. 1536★ (P#383), Granahan–Dillon signatures, red seal and serials, and a Lincoln Memorial reverse with IN GOD WE TRUST. It was the last $5 series of that class. This piece is replacement serial ★02955091A, ★–A block, position D3, face plate D8 and back plate 2. Unslabbed. It is not the ordinary serial A26583630A or the Series 1907 $5, Fr. 91, serial M12980830.',
      },
    },
    {
      question: {
        es: '¿Qué son los National Bank Notes, la Fractional Currency y los Coin Notes?',
        en: 'What are National Bank Notes, Fractional Currency, and Coin Notes?',
      },
      answer: {
        es: 'Tres clases federales. Los National Bank Notes (1863–1935) los emitieron bancos con carta, respaldados por bonos del Tesoro, con el nombre de la plaza y el número de charter; en esta colección aún no hay uno documentado. La Fractional Currency (1862–1876) fue papel de 3 a 50 centavos cuando desapareció la moneda; ya tienen ficha el 15 centavos de la Cuarta Emisión, Fr. 1269 provisional, el 10 centavos de la Quinta Emisión, serie de 1874, P#122, y el 50 centavos, Fr. 1381. Los Treasury Notes o Coin Notes (1890–1891) vienen de la Sherman Silver Purchase Act y aún no tienen ficha; la Educational Series de 1896 es un certificado de plata, no esa clase.',
        en: 'Three federal classes. National Bank Notes (1863–1935) were issued by chartered banks, secured by Treasury bonds, with the town name and charter number; this collection does not yet hold a documented example. Fractional Currency (1862–1876) was 3¢-to-50¢ paper when coin disappeared; the Fourth Issue 15¢, Fr. 1269 provisional, the Fifth Issue 10¢, Series of 1874, P#122, and the Fifth Issue 50¢, Fr. 1381, already have note pages. Treasury or Coin Notes (1890–1891) come from the Sherman Silver Purchase Act and still have no note page; the 1896 Educational Series is a Silver Certificate issue, not that class.',
      },
    },
    {
      question: {
        es: '¿Qué es el 15 centavos Fractional Currency Fr. 1269?',
        en: 'What is the Fractional Currency 15¢ Fr. 1269?',
      },
      answer: {
        es: 'Es un billete fraccionario de la Cuarta Emisión (1869–1875), P#116c · N#213520 · Fr. 1269 provisional, con busto alegórico de Columbia, sello rojo grande del Tesoro, fibras violetas y extremo derecho teñido de azul, y firmas Allison–Spinner. El anverso lleva el pie National Bank Note Co., New York; el reverso, American Bank Note Co., New York. No lleva serial impreso. Las fibras violetas y el extremo azul descartan Fr. 1267/1268 (fibras rosadas); el diámetro exacto del sello frente al Fr. 1271 no se midió en esta fotografía. Sin encapsular.',
        en: 'It is a Fourth Issue fractional note (1869–1875), P#116c · N#213520 · Fr. 1269 provisional, with an allegorical bust of Columbia, a large red Treasury seal, violet fibers and a blue-tinted right end, and Allison–Spinner signatures. The face imprint is National Bank Note Co., New York; the reverse, American Bank Note Co., New York. No serial was printed. Violet fibers and the blue end rule out Fr. 1267/1268 (pink fibers); the exact seal diameter versus Fr. 1271 was not measured from this photograph. Unslabbed.',
      },
    },
    {
      question: {
        es: '¿Qué es el 10 centavos Fractional Currency de 1874?',
        en: 'What is the 1874 Fractional Currency 10-cent note?',
      },
      answer: {
        es: 'Es un billete fraccionario de la Quinta Emisión (serie de 1874), P#122 · N#203351, con retrato de William M. Meredith, sello rojo del Tesoro y firmas Allison–Spinner. El anverso lo grabó e imprimió el Bureau of Engraving and Printing; el reverso lleva la imprenta Columbian Bank Note Co., Washington, D.C. No lleva serial impreso. El sello rojo descarta el Fr. 1264 de sello verde; entre Fr. 1265 (llave larga y delgada) y Fr. 1266 (llave corta y gruesa) esta fotografía no confirma la variedad. Circuló entre el 26 de febrero de 1874 y el 15 de febrero de 1876.',
        en: 'It is a Fifth Issue fractional note (Series of 1874), P#122 · N#203351, with a portrait of William M. Meredith, a red Treasury seal, and Allison–Spinner signatures. The Bureau of Engraving and Printing engraved and printed the face; the back carries the Columbian Bank Note Co., Washington, D.C. imprint. No serial was printed. The red seal rules out green-seal Fr. 1264; between Fr. 1265 (long, thin key) and Fr. 1266 (short, thick key) this photograph does not confirm the variety. It circulated from 26 February 1874 through 15 February 1876.',
      },
    },
    {
      question: {
        es: '¿Qué es el 50 centavos Fractional Currency Fr. 1381?',
        en: 'What is the Fractional Currency 50¢ Fr. 1381?',
      },
      answer: {
        es: 'Es un billete fraccionario de la Quinta Emisión, serie de 1875, Fr. 1381 · P#124 · N#228866, con retrato de William H. Crawford, sello rojo del Tesoro y firmas Allison–New. El anverso lo imprimió el BEP; el reverso lleva el pie Jos. R. Carpenter, Filadelfia. El extremo derecho del anverso —y el izquierdo del reverso— lleva el tinte azul y las fibras de seda que distinguen Fr. 1381 de Fr. 1380 (papel rosado claro). El tipo lleva serial impreso; en estas fotografías no se lee y no se inventa. Sin encapsular.',
        en: 'It is a Fifth Issue fractional note, Series of 1875, Fr. 1381 · P#124 · N#228866, with a portrait of William H. Crawford, a red Treasury seal, and Allison–New signatures. The BEP printed the face; the back carries the Jos. R. Carpenter, Philadelphia imprint. The right end of the face — and the left end of the back — shows the blue tint and silk fibers that distinguish Fr. 1381 from Fr. 1380 (light pink paper). The type carries a printed serial; it is not readable on these photographs and is not invented. Unslabbed.',
      },
    },
    {
      question: {
        es: '¿Cuándo pasó el papel de Estados Unidos al tamaño pequeño?',
        en: 'When did United States paper change to small size?',
      },
      answer: {
        es: 'En 1929. El BEP recortó el formato cerca de un 30 % —de unos 7,375 × 3,125 pulgadas a 6,14 × 2,61— y pasó de ocho a doce billetes por pliego. La serie impresa es 1928. Esa línea divide el tamaño grande del pequeño; los Federal Reserve Notes de 1934 de esta vitrina ya son de formato moderno.',
        en: 'In 1929. The BEP cut the format by about 30 percent — from about 7.375 × 3.125 inches to 6.14 × 2.61 — and went from eight notes per sheet to twelve. The printed series is 1928. That line divides large size from small size; the Series 1934 Federal Reserve Notes in this case are already the modern format.',
      },
    },
    {
      question: {
        es: '¿Qué son los MPC de Vietnam?',
        en: 'What are Vietnam MPCs?',
      },
      answer: {
        es: 'Los Military Payment Certificates fueron el papel de las bases estadounidenses en el extranjero. Esta colección ficha el 5 centavos de la serie 481 (1951–1954), serial D02536728D, fuera de Vietnam, y las series usadas en Vietnam (641, 661, 681 y 692) cuando hay foto y serial.',
        en: 'Military Payment Certificates were the paper used on United States bases abroad. This collection records the Series 481 5-cent note (1951–1954), serial D02536728D, outside Vietnam, and the series used in Vietnam (641, 661, 681, and 692) when a photo and serial exist.',
      },
    },
    {
      question: {
        es: '¿Qué es el 5 centavos MPC de la serie 481?',
        en: 'What is the Series 481 5-cent MPC?',
      },
      answer: {
        es: 'Es un certificado de pago militar de 5 centavos, Pick M22a y Friedberg M831, emitido sin año de calendario en 1951 y circulado del 20 de junio de 1951 al 25 de mayo de 1954. No es una serie de Vietnam. Esta pieza es el serial D02536728D, bloque D–D, número de pliego 66, sin encapsular.',
        en: 'It is a 5-cent military payment certificate, Pick M22a and Friedberg M831, issued without a calendar year in 1951 and circulated from 20 June 1951 to 25 May 1954. It is not a Vietnam series. This piece is serial D02536728D, D–D block, sheet position 66, unslabbed.',
      },
    },
    {
      question: {
        es: '¿Los billetes de Estados Unidos de esta colección se venden?',
        en: 'Are the United States notes in this collection for sale?',
      },
      answer: {
        es: 'No. El catálogo cita a Friedberg, Haxby, Schwan, Criswell o Pick cuando existen, y deja claro que nada está a la venta. Las fichas pendientes se publican a medida que se fotografían.',
        en: 'No. The catalog cites Friedberg, Haxby, Schwan, Criswell, or Pick when those numbers exist, and states that nothing is for sale. Remaining note pages are published as pieces are photographed.',
      },
    },
    {
      question: {
        es: '¿Hay monedas de Estados Unidos en Notofilia?',
        en: 'Are there United States coins in Notofilia?',
      },
      answer: {
        es: 'Sí. La vitrina de numismática documenta el dólar de oro de 1856, tipo 3 de James Barton Longacre, y dos quarter eagle de oro .900 de Filadelfia, sin encapsular: el Liberty Head de 1878, de Christian Gobrecht, y el Indian Head de 1912, de Bela Lyon Pratt. También los dólares Morgan de 1878-CC, de 1883, de 1884-S, de 1883-CC, de 1885-CC, de 1887-S, de 1891-CC, de 1893-CC, de 1893-S y de 1893, plata .900; el de 1878 está en una cápsula rotulada PCGS MS60, 7495.60/72833930 —esa certificación no se verificó de forma independiente— y los otros nueve están sueltos; el de 1885 no tiene procedencia GSA documentada, el de 1887-S es una fecha mejor de San Francisco, el de 1893-CC es el último año de acuñación de Carson City, el de 1893-S, de San Francisco, se registra por fecha y marca —las fotos no confirman autenticidad— y el de 1883 y el de 1893, de Filadelfia, no llevan marca de ceca. Y el 1 $ del Semiquincentenario 1776–2026, con retrato de Trump, latón-manganeso —no oro— y sin encapsular. La medalla de la primera acuñación a vapor, fecha 1836, Julian MT-21, no tiene valor facial ni cápsula; la reacuñación en bronce amarillo (PCGS 783671) queda como atribución provisional. El papel de este país sigue en la vitrina de notafilia, incluido el collage pop Trump / Never Surrender de Rency, que es otro objeto.',
        en: 'Yes. The numismatics case records the 1856 gold dollar, James Barton Longacre’s Type 3, and two unslabbed Philadelphia .900 gold quarter eagles: the 1878 Liberty Head, by Christian Gobrecht, and the 1912 Indian Head, by Bela Lyon Pratt. Also the 1878-CC, 1883, 1884-S, 1883-CC, 1885-CC, 1887-S, 1891-CC, 1893-CC, 1893-S, and 1893 Morgan dollars, .900 silver; the 1878 piece is in a holder labeled PCGS MS60, 7495.60/72833930 — that certification was not independently verified — and the other nine are raw; the 1885 piece has no documented GSA provenance, the 1887-S is a better San Francisco date, the 1893-CC is Carson City’s final year of coinage, the 1893-S, from San Francisco, is recorded by date and mint mark — the photographs do not confirm authenticity — and the 1883 and 1893 pieces, from Philadelphia, carry no mint mark. And the Semiquincentennial 1776–2026 $1, with Trump’s portrait, manganese brass — not gold — and unslabbed. The First Steam Coinage medal, dated 1836, Julian MT-21, has no face value and no holder; the yellow-bronze restrike (PCGS 783671) remains a provisional attribution. This country’s paper remains in the notaphily case, including Rency’s Trump / Never Surrender pop collage, a different object.',
      },
    },
    {
      question: {
        es: '¿Quién fue Tim Prusmack?',
        en: 'Who was Tim Prusmack?',
      },
      answer: {
        es: 'Tim Prusmack (1962–2004, según DesignObserver) dibujaba a tinta reproducciones de papel antiguo y dinero artístico de diseño propio, y las publicaba en estampas de edición de 250. Murió el 26 de enero de 2004. Fue presidente del Treasure Coast Coin Club durante seis años. Numismatic News, citado por The E-Sylum en 2002, lo llama «artmatist», el nombre que él mismo usaba. No es J. S. G. Boggs. Esta colección guarda la estampa número 12 de 250 del anverso del 1 dólar Educational de 1896; no es el certificado de plata Fr. 224, serial B3207078.',
        en: 'Tim Prusmack (1962–2004, according to DesignObserver) drew ink reproductions of old paper money and money of his own design, and issued them as prints in editions of 250. He died on 26 January 2004. He was president of the Treasure Coast Coin Club for six years. Numismatic News, quoted by The E-Sylum in 2002, calls him an “artmatist,” the name he used for himself. He is not J. S. G. Boggs. This collection holds print number 12 of 250 of the 1896 Educational $1 face; it is not the Fr. 224 silver certificate, serial B3207078.',
      },
    },
  ],
  philippines: [
    {
      question: {
        es: '¿Qué es el 5 pesos del Banco Nacional de Filipinas de 1916?',
        en: 'What is the 1916 Philippine National Bank 5-peso?',
      },
      answer: {
        es: 'Es un billete de circulación del Philippine National Bank, grabado por el BEP bajo la Ley n.º 2612. Esta pieza, P#46b, lleva el serial A2179586A y las firmas de Mercado y Concepción. Ese serial cae en un tramo que la Ley de la República n.º 211 enumeró como reemitido por las autoridades militares japonesas.',
        en: 'It is a Philippine National Bank circulating note, engraved by the BEP under Act No. 2612. This piece, P#46b, is serial A2179586A with Mercado and Concepción signatures. That serial falls in a band Republic Act No. 211 listed as reissued by the Japanese military authorities.',
      },
    },
    {
      question: {
        es: '¿Qué es la Serie Victory n.º 66?',
        en: 'What is Victory Series No. 66?',
      },
      answer: {
        es: 'Fueron los últimos certificados del Tesoro impresos bajo la administración de Estados Unidos en Filipinas, grabados por el BEP y puestos en circulación el 20 de octubre de 1944 en Leyte, para reemplazar el papel de ocupación japonesa conocido como «dinero Mickey Mouse». El «n.º 66» conmemora la edad atribuida a Manuel L. Quezon al morir. La emisión oficial tuvo ocho denominaciones, de 1 a 500 pesos (Pick 94–101).',
        en: 'They were the last Treasury Certificates printed under United States administration in the Philippines, engraved by the BEP and issued on 20 October 1944 at Leyte, to replace Japanese occupation paper known as “Mickey Mouse” money. “No. 66” commemorates the age attributed to Manuel L. Quezon at death. The official issue ran to eight denominations, from 1 to 500 pesos (Pick 94–101).',
      },
    },
    {
      question: {
        es: '¿Qué denominaciones de la Serie Victory no están en esta vitrina?',
        en: 'Which Victory Series denominations are missing from this case?',
      },
      answer: {
        es: 'El 10 (Washington, P#97), el 50 (general Lawton, P#99), el 100 (Magallanes, P#100) y el 500 (Legazpi, P#101) no tienen ejemplar aquí. La emisión oficial del Tesoro tuvo ocho denominaciones, Pick 94 a 101; Notofilia exhibe el 1, el 2, el 5 y el 20. El 500 pesos se retiró el 25 de agosto de 1954 (Ley de la República n.º 1191); la Ley n.º 1516 prorrogó el canje hasta el 31 de diciembre de 1957.',
        en: 'The 10-peso (Washington, P#97), the 50 (General Lawton, P#99), the 100 (Magellan, P#100), and the 500 (Legazpi, P#101) have no example here. The official Treasury issue ran to eight denominations, Pick 94 to 101; Notofilia shows the 1, 2, 5, and 20. The 500-peso was withdrawn on 25 August 1954 (Republic Act No. 1191); Republic Act No. 1516 extended exchange through 31 December 1957.',
      },
    },
    {
      question: {
        es: '¿Qué combinaciones de firmas tiene la Serie Victory n.º 66?',
        en: 'What signature combinations does Victory Series No. 66 have?',
      },
      answer: {
        es: 'Tres pares. Osmeña–Hernandez (presidente y auditor general) es el más frecuente en casi todas las denominaciones —y el de las cuatro piezas de esta vitrina—; en el 500 pesos, al contrario, es la de menor tirada. Osmeña–Guevara (presidente y tesorero) se documenta sobre todo en 100 y 500 pesos. Roxas–Guevara, tras 1946, no se registra en 1, 5 ni 10 pesos; sí en el 2 y el 20 (P#95b, P#98b) y en los valores altos.',
        en: 'Three pairings. Osmeña–Hernandez (President and Auditor General) is the most frequent on nearly every denomination — and the pairing on all four notes here; on the 500-peso it is instead the smallest printing. Osmeña–Guevara (President and Treasurer) is recorded mainly on the 100- and 500-peso notes. Roxas–Guevara, after 1946, is not recorded on the 1-, 5-, or 10-peso; it does appear on the 2 and 20 (P#95b, P#98b) and on the high values.',
      },
    },
    {
      question: {
        es: '¿Qué es el dinero «Mickey Mouse» frente a los Victory Pesos?',
        en: 'What is “Mickey Mouse” money next to the Victory Pesos?',
      },
      answer: {
        es: 'Así se llamaba al papel fiduciario de la ocupación militar japonesa, devaluado por la hiperinflación. Los certificados Victory, puestos en Leyte el 20 de octubre de 1944 y reconocidos por la Orden Ejecutiva n.º 25, volvían a un peso del Tesoro pagadero en plata o en moneda estadounidense de valor equivalente.',
        en: 'That was the popular name for Japanese military-occupation fiat paper, wrecked by hyperinflation. Victory certificates, issued at Leyte on 20 October 1944 and recognized by Executive Order No. 25, restored a Treasury peso payable in silver or in United States currency of equivalent value.',
      },
    },
    {
      question: {
        es: '¿Qué papel filipino documenta esta colección?',
        en: 'Which Philippine paper does this collection document?',
      },
      answer: {
        es: 'Un 5 pesos del Banco Nacional de 1916 (serie A2179586A) y cuatro certificados Victory únicos, alineados por denominación: 1, 2, 5 y 20 pesos de la Commonwealth. Una segunda fotografía del 5 pesos Victory con la misma serie no se cataloga dos veces.',
        en: 'One 1916 National Bank 5-peso (serial A2179586A) and four unique Victory certificates, lined up by denomination: 1, 2, 5, and 20 pesos of the Commonwealth. A second photograph of the Victory 5-peso with the same serial is not catalogued twice.',
      },
    },
    {
      question: {
        es: '¿Los billetes de Filipinas de Notofilia están a la venta?',
        en: 'Are Notofilia’s Philippine notes for sale?',
      },
      answer: {
        es: 'No. Son piezas de una colección privada, con referencia Pick y, cuando se conoce, grado, y ninguna está a la venta. Parte de la Serie Victory recibió en 1949 la sobrecarga del Central Bank of the Philippines (Pick 117 y siguientes).',
        en: 'No. They are pieces from a private collection, with Pick references and a grade when known, and none is for sale. Part of the Victory series received the 1949 Central Bank of the Philippines overprint (Pick 117 and later).',
      },
    },
  ],
  china: [
    {
      question: {
        es: '¿Qué billetes chinos documenta Notofilia?',
        en: 'Which Chinese banknotes does Notofilia document?',
      },
      answer: {
        es: 'La vitrina cuenta la historia del papel moneda —jiaozi, Ming, Qing, República y renminbi— y exhibe conmemorativos de polímero del Banco Popular. Las fichas de cada pieza se publican a medida que se documentan, como en Filipinas.',
        en: 'The case tells the history of paper money — jiaozi, Ming, Qing, the Republic, and the renminbi — and shows People’s Bank polymer commemoratives. Individual note pages are published as they are documented, as in the Philippines case.',
      },
    },
    {
      question: {
        es: '¿El Banco Popular de China usa polímero en circulación ordinaria?',
        en: 'Does the People’s Bank of China use polymer for ordinary circulation?',
      },
      answer: {
        es: 'No. El sustrato ordinario sigue siendo el papel. El banco ha emitido plásticos conmemorativos, entre ellos el 100 yuan del milenio (Pick 902) y el 20 yuan de deportes de hielo de los Juegos de Invierno.',
        en: 'No. Ordinary circulating stock remains paper. The bank has issued commemorative plastics, including the millennium 100-yuan (Pick 902) and the Winter Olympics ice-sports 20-yuan.',
      },
    },
    {
      question: {
        es: '¿Se pueden comprar en Notofilia los polímeros chinos?',
        en: 'Can I buy the Chinese polymer notes from Notofilia?',
      },
      answer: {
        es: 'No. Notofilia no vende. Las fichas identifican el tipo Pick y el ejemplar de la colección; no son anuncios ni tasaciones de mercado.',
        en: 'No. Notofilia does not sell. The records identify the Pick type and the collection example; they are not listings or market appraisals.',
      },
    },
  ],
  'wwii-emergency': [
    {
      question: {
        es: '¿Qué eran los billetes con sobreimpresión HAWAII?',
        en: 'What were the HAWAII overprint notes?',
      },
      answer: {
        es: 'Certificados de plata y Federal Reserve Notes con sello y seriales marrones y la palabra HAWAII, emitidos desde junio de 1942. Si Japón tomaba el archipiélago, Washington podía declararlos sin valor de inmediato. El 1 dólar 1935 A (Hawaii P#36; Fr. 2300) es el tipo más común; 1935 A es la serie, no el año de numeración. Esta colección ficha el serial S40499058C y el 20 dólares 1934 A (Fr. 2305), seriales L85934593A y L86654132A, numerados en 1944, el 5 dólares 1934 A (Fr. 2302), seriales L68013147A y L69086875A, bloque L–A, y el 10 dólares 1934 A (Fr. 2303), serial L45104670B, bloque L–B.',
        en: 'Silver certificates and Federal Reserve Notes with brown seals and serials and the word HAWAII, issued from June 1942. If Japan took the islands, Washington could declare them worthless at once. The 1935A $1 (Hawaii P#36; Fr. 2300) is the common type; 1935A is the series, not the numbering year. This collection records serial S40499058C and the 1934A $20 (Fr. 2305), serials L85934593A and L86654132A, numbered in 1944, the 1934A $5 (Fr. 2302), serials L68013147A and L69086875A, L–A block, and the 1934A $10 (Fr. 2303), serial L45104670B, L–B block.',
      },
    },
    {
      question: {
        es: '¿Qué fue la Moneda Militar Aliada (AMC)?',
        en: 'What was Allied Military Currency (AMC)?',
      },
      answer: {
        es: 'Fiat temporal del AMGOT, impreso sobre todo por el BEP y Forbes, en liras, francos, marcos, chelines y yenes. Se pagaba a la tropa a un tipo fijo frente al dólar. En Italia desató inflación; en Francia chocó con de Gaulle; en Alemania las planchas soviéticas sin la marca «F» adelantaron la partición económica.',
        en: 'Temporary AMGOT fiat, printed mainly by the BEP and Forbes, in lire, francs, marks, schillings, and yen. Troops were paid at a fixed dollar rate. In Italy it fed inflation; in France it collided with de Gaulle; in Germany Soviet plates without the “F” mark brought economic partition forward.',
      },
    },
    {
      question: {
        es: '¿Qué fue la Operación Bernhard?',
        en: 'What was Operation Bernhard?',
      },
      answer: {
        es: 'El mayor esquema de falsificación respaldado por un Estado: las SS, en Sachsenhausen, forjaron libras del Banco de Inglaterra. Se documentan al menos 8,9 millones de billetes por 134,6 millones de libras. El Banco de Inglaterra detectó el papel en 1943 —un serial reutilizado, llegado por Marruecos— y retiró las denominaciones altas; tras la guerra rediseñó el circulante.',
        en: 'The largest state-backed counterfeiting scheme on record: the SS at Sachsenhausen forged Bank of England notes. At least 8.9 million pieces worth £134.6 million are documented. The Bank of England detected the paper in 1943 — a reused serial that arrived via Morocco — and withdrew the high denominations; after the war it redesigned the circulating notes.',
      },
    },
    {
      question: {
        es: '¿Cuánto vale un billete HAWAII?',
        en: 'What is a HAWAII overprint note worth?',
      },
      answer: {
        es: 'Notofilia no publica precios. El valor de un HAWAII depende del tipo Friedberg, de la denominación, del estado del papel —incluida la designación EPQ—, de la nitidez de la sobreimpresión y de si es un reemplazo con estrella. El 1 dólar 1935 A (Hawaii P#36; Fr. 2300) es el tipo más visto; los de 5, 10 y 20 dólares, y los star notes, son más escasos. Esta vitrina ficha el serial S40499058C, el 5 dólares Fr. 2302, seriales L68013147A y L69086875A, el 10 dólares Fr. 2303, serial L45104670B, y el 20 dólares Fr. 2305, seriales L85934593A y L86654132A; no se cotiza el mercado.',
        en: 'Notofilia does not publish prices. The value of a HAWAII note depends on the Friedberg type, the denomination, the paper — including an EPQ designation — the sharpness of the overprint, and whether it is a star replacement. The 1935A $1 (Hawaii P#36; Fr. 2300) is the type most often seen; the $5, $10, and $20 notes, and the star notes, are scarcer. This case records serial S40499058C, the $5 Fr. 2302, serials L68013147A and L69086875A, the $10 Fr. 2303, serial L45104670B, and the $20 Fr. 2305, serials L85934593A and L86654132A; the market is not quoted.',
      },
    },
    {
      question: {
        es: '¿Qué eran los certificados de sello amarillo?',
        en: 'What were the yellow-seal silver certificates?',
      },
      answer: {
        es: 'Certificados de plata de 1, 5 y 10 dólares (Fr. 2306 a 2309) con sello del Tesoro amarillo, usados en el norte de África y en las primeras semanas de Italia. Si el Eje capturaba un depósito, Washington podía desmonetizar solo ese sello. El 10 dólares 1934 (Fr. 2308) es el tipo más escaso. Esta vitrina ficha el 1 dólar Fr. 2306, serial B52497547C, bloque B–C; el serial C78095129C, bloque C–C; y el 10 dólares Fr. 2309★, serial ★01160539A, bloque ★–A, todos circulados y sin encapsular.',
        en: 'Silver certificates of $1, $5, and $10 (Fr. 2306–2309) with a yellow Treasury seal, used in North Africa and in the first weeks in Italy. If the Axis captured a depot, Washington could demonetize that seal alone. The 1934 $10 (Fr. 2308) is the scarcest type. This case records the $1 Fr. 2306, serial B52497547C, B–C block; serial C78095129C, C–C block; and the $10 Fr. 2309★, serial ★01160539A, ★–A block, all circulated and unslabbed.',
      },
    },
    {
      question: {
        es: '¿Qué es el 10 dólares de sello amarillo serie 1934 A con estrella?',
        en: 'What is the Series 1934A yellow-seal $10 star note?',
      },
      answer: {
        es: 'Es un certificado de plata de emergencia, P#415Y (Fr. 2309★), firmas Julian–Morgenthau, sello amarillo del Tesoro y seriales azules de reposición. La serie 1934 A nombra el tipo, no el año de numeración: este ejemplar, serial ★01160539A, bloque ★–A, cae en el tramo ★01008001A–★01284000A, plancha de anverso 164 y reverso 807. Circulada, sin encapsular. No es el Fr. 2308 de 1934, ni el 1 dólar Fr. 2306, ni el 10 dólares HAWAII Fr. 2303.',
        en: 'It is an emergency Silver Certificate, P#415Y (Fr. 2309★), Julian–Morgenthau signatures, a yellow Treasury seal, and blue replacement serials. Series 1934A names the type, not the numbering year: this piece, serial ★01160539A, ★–A block, falls in the run ★01008001A–★01284000A, face plate 164 and back plate 807. Circulated, unslabbed. It is not the 1934 Fr. 2308, the $1 Fr. 2306, or the HAWAII $10 Fr. 2303.',
      },
    },
    {
      question: {
        es: '¿Qué fueron los experimentales R y S?',
        en: 'What were the R and S experimentals?',
      },
      answer: {
        es: 'Dos corridas de 1.184.000 certificados de plata de 1 dólar, serie 1935 A, firmas Julian–Morgenthau, salidas el 20 de junio de 1944 por el Banco de la Reserva Federal de Chicago. La R roja (Fr. 1609) marca el papel corriente; la S roja (Fr. 1610), el papel especial. Esta vitrina ficha el Fr. 1609, serial S71208111C, bloque S–C, en la corrida S70884001C–S72068000C, y el Fr. 1610, serial S74796042C, bloque S–C, en la corrida S73884001C–S75068000C. Circuladas, sin encapsular. No se cotiza el mercado.',
        en: 'Two runs of 1,184,000 Series 1935A $1 silver certificates, Julian–Morgenthau signatures, released on 20 June 1944 through the Federal Reserve Bank of Chicago. The red R (Fr. 1609) marks regular paper; the red S (Fr. 1610), the special paper. This case records Fr. 1609, serial S71208111C, S–C block, in the run S70884001C–S72068000C, and Fr. 1610, serial S74796042C, S–C block, in the run S73884001C–S75068000C. Circulated, unslabbed. The market is not quoted.',
      },
    },
    {
      question: {
        es: '¿Qué eran los Ghetto-Kronen de Theresienstadt?',
        en: 'What were the Theresienstadt Ghetto-Kronen?',
      },
      answer: {
        es: 'Siete denominaciones (1 a 100 coronas) fechadas el 1 de enero de 1943, impresas en Praga, con Moisés y las tablas en el anverso y la firma de Jakob Edelstein. No compraban: servían para presentar Theresienstadt como un campo modelo. Peter Kien diseñó el tipo; Heydrich rechazó el primer dibujo. No es moneda militar aliada.',
        en: 'Seven denominations (1 to 100 crowns) dated 1 January 1943, printed in Prague, with Moses and the tablets on the face and Jakob Edelstein’s signature. They bought nothing: they were meant to present Theresienstadt as a model camp. Peter Kien designed the type; Heydrich rejected the first drawing. This is not Allied military currency.',
      },
    },
    {
      question: {
        es: '¿Qué es el dinero de invasión japonés?',
        en: 'What is Japanese invasion money?',
      },
      answer: {
        es: 'Papel fiduciario que el Imperio japonés impuso en Malaya (letra M), Birmania (B), las Indias Orientales (S), Filipinas (P) y Oceanía (O). No es el yen militar (gunpyō) ni el yen A o B de la AMC. En Filipinas la guerrilla emitió vales propios, distintos de la Serie Victory.',
        en: 'Fiduciary paper the Japanese Empire imposed in Malaya (letter M), Burma (B), the Netherlands Indies (S), the Philippines (P), and Oceania (O). It is not military yen (gunpyō) and not AMC A-yen or B-yen. In the Philippines the guerrillas issued their own vouchers, distinct from the Victory Series.',
      },
    },
    {
      question: {
        es: '¿Para qué servían los BAFSV?',
        en: 'What were BAFSV for?',
      },
      answer: {
        es: 'Vales de las Fuerzas Armadas británicas, válidos solo en cantinas del NAAFI, para cortar el mercado negro de posguerra. La 1.ª serie (1946) incluye 3 d, 6 d, 1/-, 2/6, 5/-, 10/- y 1 £. La 5.ª se diseñó y no se imprimió. El programa duró, con huecos, hasta 1982. La serie 461 de los certificados de pago militar, de septiembre de 1946, es el primo estadounidense de ese perímetro.',
        en: 'British Armed Forces vouchers, valid only in NAAFI canteens, meant to cut the postwar black market. The 1st series (1946) includes 3d, 6d, 1/-, 2/6, 5/-, 10/-, and £1. The 5th series was designed and never printed. The program lasted, with gaps, until 1982. Military payment certificate Series 461, of September 1946, is the American cousin of that perimeter.',
      },
    },
    {
      question: {
        es: '¿Cómo se reconoce una libra de la Operación Bernhard?',
        en: 'How do you recognize an Operation Bernhard note?',
      },
      answer: {
        es: 'Un prefijo publicado es un aviso, no un veredicto. En el billete genuino Britania lleva un pendiente redondo y blanco, el gancho del medallón entra en el dibujo, los círculos de TEN en la libra de 10 son completos y la filigrana suele ser menos nítida. El cifrado de la numeración no se reprodujo del todo: el taller reutilizó seriales genuinos. Notofilia no publica precios.',
        en: 'A published prefix is a warning, not a verdict. On a genuine note Britannia wears a round white earring, the medallion hook runs into the design, the circles around TEN on the £10 are complete, and the watermark is usually less sharp. The numbering cipher was never fully reproduced: the shop reused genuine serials. Notofilia does not publish prices.',
      },
    },
    {
      question: {
        es: '¿Qué es el papel de guerrilla filipino?',
        en: 'What is Philippine guerrilla paper?',
      },
      answer: {
        es: 'Vales de juntas provinciales y municipales, anteriores o posteriores a la rendición, que Shafer y los números S de Pick catalogan aparte del dinero de invasión. La Ley de la República 369 redimió el papel registrado: al par lo anterior a la rendición, y con una escala (100 %, 50 %, 30 %, 15 %) lo posterior. La Serie Victory n.º 66 es la contraparte de la liberación, no el mismo objeto. Las fantasías y las reimpresiones son habituales.',
        en: 'Vouchers of provincial and municipal boards, pre-surrender or post-surrender, which Shafer and Pick S-numbers catalogue apart from invasion money. Republic Act No. 369 redeemed registered paper: at par for pre-surrender issues, and on a scale (100%, 50%, 30%, 15%) for post-surrender issues. Victory Series No. 66 is the liberation counterpart, not the same object. Fantasies and reprints are common.',
      },
    },
  ],
};
