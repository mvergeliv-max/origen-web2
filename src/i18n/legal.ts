import type { Lang } from './ui';

export type Doc = 'aviso' | 'privacidad' | 'cookies';
type Seccion = { h: string; p: string[] };
type Texto = { titulo: string; actualizado: string; secciones: Seccion[] };

export function legal(lang: Lang, doc: Doc, c: any): Texto {
  const n = c.nombreComercial;
  const dir = `${c.direccion}, ${c.codigoPostal} ${c.ciudad}`;
  const email = c.email;

  const textos: Record<Lang, Record<Doc, Texto>> = {
    es: {
      aviso: {
        titulo: 'Aviso legal',
        actualizado: 'Última actualización: diciembre de 2026',
        secciones: [
          { h: '1. Datos identificativos', p: [
            'En cumplimiento del artículo 10 de la Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico, se informa de que este sitio web pertenece a:',
            `Titular: ${c.titular} (nombre comercial: ${n})`,
            `NIF: ${c.nif}`,
            `Domicilio: ${dir}`,
            `Correo electrónico: ${email}`,
            `Teléfono: ${c.telefono}`,
            `Colegio profesional: ${c.colegio}`,
          ]},
          { h: '2. Objeto', p: [`Este sitio web ofrece información sobre los servicios de fisioterapia, podología y nutrición deportiva de ${n}.`] },
          { h: '3. Carácter informativo', p: ['Los contenidos de esta web son informativos y no sustituyen la valoración de un profesional sanitario. No constituyen un diagnóstico ni un tratamiento. Ante un dolor persistente o una urgencia, acude a un profesional o llama al 112.'] },
          { h: '4. Propiedad intelectual', p: [`El logotipo, los textos, las imágenes y el diseño de este sitio pertenecen a ${c.titular} o se utilizan con la autorización correspondiente. Queda prohibida su reproducción, distribución o transformación sin permiso previo y por escrito.`] },
          { h: '5. Responsabilidad', p: ['Nos esforzamos por mantener la información actualizada, pero no garantizamos que esté libre de errores ni que el sitio funcione sin interrupciones. Esta web enlaza con servicios de terceros (como WhatsApp o Instagram), de cuyos contenidos y políticas no somos responsables.', 'La sección «Recomendados» contiene enlaces de afiliación de Amazon. En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables. El precio para ti no cambia.'] },
          { h: '6. Legislación y jurisdicción', p: ['Este aviso se rige por la legislación española. Para cualquier controversia, las partes se someten a los juzgados y tribunales del domicilio del titular, sin perjuicio de los derechos que la ley reconoce a los consumidores.'] },
        ],
      },
      privacidad: {
        titulo: 'Política de privacidad',
        actualizado: 'Última actualización: diciembre de 2026',
        secciones: [
          { h: '1. Responsable del tratamiento', p: [
            `Responsable: ${c.titular} (${n}), NIF ${c.nif}.`,
            `Domicilio: ${dir}. Correo electrónico: ${email}. Teléfono: ${c.telefono}.`,
          ]},
          { h: '2. Qué datos tratamos y para qué', p: [
            'Contacto: si nos escribes o llamas por teléfono, correo electrónico o WhatsApp, tratamos tus datos de contacto y el contenido de tu mensaje para atender tu consulta y gestionar tu cita.',
            'Asistencia sanitaria: cuando eres paciente, tratamos tus datos identificativos y de salud para prestarte el servicio y elaborar y custodiar tu historia clínica.',
            'Esta web no dispone de formularios, cuentas de usuario ni herramientas de analítica o publicidad. Te recomendamos no incluir datos de salud en mensajes por correo o WhatsApp: los trataremos en consulta.',
          ]},
          { h: '3. Base legal', p: [
            'La atención a tus consultas se basa en tu consentimiento y en la aplicación de medidas precontractuales a petición tuya. La asistencia sanitaria se basa en la ejecución del contrato de prestación de servicios, en el artículo 9.2.h del Reglamento (UE) 2016/679 (RGPD) y en las obligaciones legales aplicables, como la Ley 41/2002 de autonomía del paciente.',
          ]},
          { h: '4. Conservación', p: ['Conservamos los datos de contacto mientras sean necesarios para atender tu solicitud y durante los plazos de prescripción legal. La historia clínica se conserva durante los plazos que establezca la normativa sanitaria aplicable.'] },
          { h: '5. Destinatarios', p: [
            'No cedemos tus datos a terceros salvo obligación legal. Contamos con proveedores que actúan como encargados del tratamiento: alojamiento web (Cloudflare), servicios de correo electrónico (Cloudflare, Google y Resend) y, en su caso, el software de gestión de la clínica.',
            'Algunos de estos proveedores pueden tratar datos fuera del Espacio Económico Europeo, con las garantías previstas en el RGPD, como las cláusulas contractuales tipo o el Marco de Privacidad de Datos UE-EE. UU.',
          ]},
          { h: '6. Tus derechos', p: [
            `Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad escribiendo a ${email} e indicando tu identidad. También puedes retirar tu consentimiento en cualquier momento.`,
            'Si consideras que tus datos no se tratan correctamente, puedes presentar una reclamación ante la Agencia Española de Protección de Datos (www.aepd.es).',
          ]},
          { h: '7. Seguridad y menores', p: ['Aplicamos medidas técnicas y organizativas adecuadas para proteger tus datos. Los servicios para menores de edad requieren la intervención de sus representantes legales.'] },
        ],
      },
      cookies: {
        titulo: 'Política de cookies',
        actualizado: 'Última actualización: diciembre de 2026',
        secciones: [
          { h: '1. Qué son las cookies', p: ['Las cookies son pequeños archivos que un sitio web guarda en tu dispositivo para recordar información sobre tu visita.'] },
          { h: '2. Qué utiliza esta web', p: [
            'Esta web no utiliza cookies propias ni de terceros con fines de analítica, publicidad o personalización, y no guarda información en tu dispositivo. Las tipografías se sirven desde la propia web, sin conexiones a Google Fonts.',
            'Nuestro proveedor de infraestructura (Cloudflare) puede utilizar de forma excepcional cookies estrictamente técnicas de seguridad, que no requieren consentimiento.',
          ]},
          { h: '3. Enlaces a terceros', p: ['Si accedes a WhatsApp, Instagram u otros servicios desde esta web, se aplican las políticas de cookies y privacidad de esos servicios. Lo mismo ocurre con los enlaces de la sección «Recomendados»: al pulsarlos pasas a Amazon, que puede usar sus propias cookies para atribuir la compra.'] },
          { h: '4. Cambios', p: ['Si en el futuro añadimos herramientas de analítica u otros servicios de terceros, actualizaremos esta política y te pediremos tu consentimiento cuando sea necesario.'] },
          { h: '5. Cómo gestionarlas', p: ['Puedes bloquear o eliminar las cookies desde los ajustes de tu navegador en cualquier momento.'] },
        ],
      },
    },
    ca: {
      aviso: {
        titulo: 'Avís legal',
        actualizado: 'Darrera actualització: desembre de 2026',
        secciones: [
          { h: '1. Dades identificatives', p: [
            "En compliment de l'article 10 de la Llei 34/2002, de serveis de la societat de la informació i de comerç electrònic, s'informa que aquest lloc web pertany a:",
            `Titular: ${c.titular} (nom comercial: ${n})`,
            `NIF: ${c.nif}`,
            `Domicili: ${dir}`,
            `Correu electrònic: ${email}`,
            `Telèfon: ${c.telefono}`,
            `Col·legi professional: ${c.colegio}`,
          ]},
          { h: '2. Objecte', p: [`Aquest lloc web ofereix informació sobre els serveis de fisioteràpia, podologia i nutrició esportiva de ${n}.`] },
          { h: '3. Caràcter informatiu', p: ["Els continguts d'aquest web són informatius i no substitueixen la valoració d'un professional sanitari. No constitueixen un diagnòstic ni un tractament. Davant d'un dolor persistent o una urgència, adreça't a un professional o truca al 112."] },
          { h: '4. Propietat intel·lectual', p: [`El logotip, els textos, les imatges i el disseny d'aquest lloc pertanyen a ${c.titular} o s'utilitzen amb l'autorització corresponent. Queda prohibida la seva reproducció, distribució o transformació sense permís previ i per escrit.`] },
          { h: '5. Responsabilitat', p: ["Ens esforcem per mantenir la informació actualitzada, però no garantim que estigui lliure d'errors ni que el lloc funcioni sense interrupcions. Aquest web enllaça amb serveis de tercers (com WhatsApp o Instagram), dels continguts i polítiques dels quals no som responsables.", "La secció «Recomanats» conté enllaços d'afiliació d'Amazon. En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables (com a afiliats d'Amazon, obtenim ingressos per les compres adscrites que compleixen els requisits aplicables). El preu per a tu no canvia."] },
          { h: '6. Legislació i jurisdicció', p: ["Aquest avís es regeix per la legislació espanyola. Per a qualsevol controvèrsia, les parts se sotmeten als jutjats i tribunals del domicili del titular, sens perjudici dels drets que la llei reconeix als consumidors."] },
        ],
      },
      privacidad: {
        titulo: 'Política de privacitat',
        actualizado: 'Darrera actualització: desembre de 2026',
        secciones: [
          { h: '1. Responsable del tractament', p: [
            `Responsable: ${c.titular} (${n}), NIF ${c.nif}.`,
            `Domicili: ${dir}. Correu electrònic: ${email}. Telèfon: ${c.telefono}.`,
          ]},
          { h: '2. Quines dades tractem i per a què', p: [
            "Contacte: si ens escrius o ens truques per telèfon, correu electrònic o WhatsApp, tractem les teves dades de contacte i el contingut del missatge per atendre la teva consulta i gestionar la teva cita.",
            "Assistència sanitària: quan ets pacient, tractem les teves dades identificatives i de salut per prestar-te el servei i elaborar i custodiar la teva història clínica.",
            "Aquest web no disposa de formularis, comptes d'usuari ni eines d'analítica o publicitat. Et recomanem no incloure dades de salut en missatges per correu o WhatsApp: les tractarem a la consulta.",
          ]},
          { h: '3. Base legal', p: [
            "L'atenció a les teves consultes es basa en el teu consentiment i en l'aplicació de mesures precontractuals a petició teva. L'assistència sanitària es basa en l'execució del contracte de prestació de serveis, en l'article 9.2.h del Reglament (UE) 2016/679 (RGPD) i en les obligacions legals aplicables, com la Llei 41/2002 d'autonomia del pacient.",
          ]},
          { h: '4. Conservació', p: ["Conservem les dades de contacte mentre siguin necessàries per atendre la teva sol·licitud i durant els terminis de prescripció legal. La història clínica es conserva durant els terminis que estableixi la normativa sanitària aplicable."] },
          { h: '5. Destinataris', p: [
            "No cedim les teves dades a tercers tret d'obligació legal. Comptem amb proveïdors que actuen com a encarregats del tractament: allotjament web (Cloudflare), serveis de correu electrònic (Cloudflare, Google i Resend) i, si escau, el programari de gestió de la clínica.",
            "Alguns d'aquests proveïdors poden tractar dades fora de l'Espai Econòmic Europeu, amb les garanties previstes al RGPD, com les clàusules contractuals tipus o el Marc de Privacitat de Dades UE-EUA.",
          ]},
          { h: '6. Els teus drets', p: [
            `Pots exercir els teus drets d'accés, rectificació, supressió, oposició, limitació del tractament i portabilitat escrivint a ${email} i indicant la teva identitat. També pots retirar el teu consentiment en qualsevol moment.`,
            "Si consideres que les teves dades no es tracten correctament, pots presentar una reclamació davant l'Agència Espanyola de Protecció de Dades (www.aepd.es).",
          ]},
          { h: '7. Seguretat i menors', p: ["Apliquem mesures tècniques i organitzatives adequades per protegir les teves dades. Els serveis per a menors d'edat requereixen la intervenció dels seus representants legals."] },
        ],
      },
      cookies: {
        titulo: 'Política de cookies',
        actualizado: 'Darrera actualització: desembre de 2026',
        secciones: [
          { h: '1. Què són les cookies', p: ["Les cookies són petits fitxers que un lloc web desa al teu dispositiu per recordar informació sobre la teva visita."] },
          { h: '2. Què utilitza aquest web', p: [
            "Aquest web no utilitza cookies pròpies ni de tercers amb finalitats d'analítica, publicitat o personalització, i no desa informació al teu dispositiu. Les tipografies se serveixen des del mateix web, sense connexions a Google Fonts.",
            "El nostre proveïdor d'infraestructura (Cloudflare) pot utilitzar de manera excepcional cookies estrictament tècniques de seguretat, que no requereixen consentiment.",
          ]},
          { h: '3. Enllaços a tercers', p: ["Si accedeixes a WhatsApp, Instagram o altres serveis des d'aquest web, s'apliquen les polítiques de cookies i privacitat d'aquests serveis. El mateix passa amb els enllaços de la secció «Recomanats»: en prémer-los passes a Amazon, que pot fer servir les seves pròpies cookies per atribuir la compra."] },
          { h: '4. Canvis', p: ["Si en el futur afegim eines d'analítica o altres serveis de tercers, actualitzarem aquesta política i et demanarem el consentiment quan calgui."] },
          { h: '5. Com gestionar-les', p: ["Pots bloquejar o eliminar les cookies des de la configuració del teu navegador en qualsevol moment."] },
        ],
      },
    },
    en: {
      aviso: {
        titulo: 'Legal notice',
        actualizado: 'Last updated: December 2026',
        secciones: [
          { h: '1. Identification', p: [
            'In compliance with Article 10 of Spanish Law 34/2002 on information society services and electronic commerce, we inform you that this website belongs to:',
            `Owner: ${c.titular} (trade name: ${n})`,
            `Tax ID: ${c.nif}`,
            `Address: ${dir}`,
            `Email: ${email}`,
            `Phone: ${c.telefono}`,
            `Professional association: ${c.colegio}`,
          ]},
          { h: '2. Purpose', p: [`This website provides information about the physiotherapy, podiatry and sports nutrition services of ${n}.`] },
          { h: '3. Informative nature', p: ['The content of this website is for information only and does not replace an assessment by a healthcare professional. It is not a diagnosis or a treatment. If you have persistent pain or an emergency, see a professional or call 112.'] },
          { h: '4. Intellectual property', p: [`The logo, texts, images and design of this site belong to ${c.titular} or are used with the corresponding permission. Reproduction, distribution or modification without prior written consent is prohibited.`] },
          { h: '5. Liability', p: ['We work to keep the information up to date, but we do not guarantee that it is free of errors or that the site will run without interruption. This website links to third-party services (such as WhatsApp or Instagram), whose content and policies we are not responsible for.', 'The “Recommended” section contains Amazon affiliate links. En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables (as an Amazon Associate, we earn from qualifying purchases). The price you pay does not change.'] },
          { h: '6. Governing law and jurisdiction', p: ['This notice is governed by Spanish law. For any dispute, the parties submit to the courts of the owner’s address, without prejudice to the rights that the law grants to consumers.'] },
        ],
      },
      privacidad: {
        titulo: 'Privacy policy',
        actualizado: 'Last updated: December 2026',
        secciones: [
          { h: '1. Data controller', p: [
            `Controller: ${c.titular} (${n}), Tax ID ${c.nif}.`,
            `Address: ${dir}. Email: ${email}. Phone: ${c.telefono}.`,
          ]},
          { h: '2. What data we process and why', p: [
            'Contact: if you write or call us by phone, email or WhatsApp, we process your contact details and the content of your message to answer your enquiry and manage your appointment.',
            'Healthcare: when you are a patient, we process your identification and health data to provide the service and to create and keep your medical record.',
            'This website has no forms, user accounts, analytics or advertising tools. We recommend that you do not include health data in emails or WhatsApp messages: we will handle it during your appointment.',
          ]},
          { h: '3. Legal basis', p: [
            'Answering your enquiries is based on your consent and on pre-contractual measures taken at your request. Healthcare is based on the performance of the service contract, on Article 9.2.h of Regulation (EU) 2016/679 (GDPR) and on applicable legal obligations, such as Spanish Law 41/2002 on patient autonomy.',
          ]},
          { h: '4. Retention', p: ['We keep contact data for as long as it is needed to handle your request and during the legal limitation periods. Medical records are kept for the periods set by the applicable healthcare regulations.'] },
          { h: '5. Recipients', p: [
            'We do not share your data with third parties unless legally required. We use providers that act as data processors: web hosting (Cloudflare), email services (Cloudflare, Google and Resend) and, where applicable, the clinic’s management software.',
            'Some of these providers may process data outside the European Economic Area, with the safeguards provided by the GDPR, such as standard contractual clauses or the EU-US Data Privacy Framework.',
          ]},
          { h: '6. Your rights', p: [
            `You can exercise your rights of access, rectification, erasure, objection, restriction of processing and portability by writing to ${email} and stating your identity. You can also withdraw your consent at any time.`,
            'If you believe your data is not being handled properly, you can lodge a complaint with the Spanish Data Protection Agency (www.aepd.es).',
          ]},
          { h: '7. Security and minors', p: ['We apply appropriate technical and organisational measures to protect your data. Services for minors require the involvement of their legal representatives.'] },
        ],
      },
      cookies: {
        titulo: 'Cookie policy',
        actualizado: 'Last updated: December 2026',
        secciones: [
          { h: '1. What cookies are', p: ['Cookies are small files that a website stores on your device to remember information about your visit.'] },
          { h: '2. What this website uses', p: [
            'This website does not use first-party or third-party cookies for analytics, advertising or personalisation, and does not store information on your device. Fonts are served from the website itself, with no connections to Google Fonts.',
            'Our infrastructure provider (Cloudflare) may occasionally use strictly technical security cookies, which do not require consent.',
          ]},
          { h: '3. Third-party links', p: ['If you open WhatsApp, Instagram or other services from this website, the cookie and privacy policies of those services apply. The same goes for the links in the “Recommended” section: when you click them you move to Amazon, which may use its own cookies to attribute the purchase.'] },
          { h: '4. Changes', p: ['If we add analytics tools or other third-party services in the future, we will update this policy and ask for your consent where required.'] },
          { h: '5. How to manage them', p: ['You can block or delete cookies at any time from your browser settings.'] },
        ],
      },
    },
  };
  return textos[lang][doc];
}
