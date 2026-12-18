export type Lang = 'ca' | 'es' | 'en';
export type Page = 'home' | 'tarifas' | 'equipo' | 'tecnologia';

export const locales: Lang[] = ['ca', 'es', 'en'];
export const defaultLang: Lang = 'ca';

// Dirección de cada página en cada idioma. El catalán va sin prefijo.
export const slugs: Record<Page, Record<Lang, string>> = {
  home: { ca: '', es: 'es', en: 'en' },
  tarifas: { ca: 'tarifes', es: 'es/tarifas', en: 'en/pricing' },
  equipo: { ca: 'equip', es: 'es/equipo', en: 'en/team' },
  tecnologia: { ca: 'tecnologia', es: 'es/tecnologia', en: 'en/technology' },
};

export function url(lang: Lang, page: Page): string {
  const s = slugs[page][lang];
  return s ? `/${s}/` : '/';
}

export const t = {
  ca: {
    nav: { servicios: 'Serveis', tarifas: 'Tarifes', equipo: 'Equip', tecnologia: 'Tecnologia', visita: 'Primera visita', contacto: 'Contacte' },
    titulos: { home: 'Origen Fisio', tarifas: 'Tarifes | Origen Fisio', equipo: 'Equip | Origen Fisio', tecnologia: 'Tecnologia | Origen Fisio' },
    descripcion: 'Clínica de fisioteràpia, podologia i nutrició esportiva.',
    heroTitulo: "Tractem l'origen del teu dolor, no només el símptoma.",
    heroTexto: "Fisioteràpia personalitzada perquè tornis a moure't sense dolor. Comença amb una valoració completa.",
    pedirCita: 'Demanar cita',
    whatsapp: 'Escriu-nos per WhatsApp',
    serviciosTitulo: 'Serveis',
    servicios: [
      { nombre: 'Fisioteràpia', texto: 'Combinem tècniques i tecnologia segons el que necessiti la teva lesió.', items: ['Teràpia manual', 'Ecografia', 'Tecarteràpia', 'Ones de xoc', 'Magnetoteràpia inductiva'] },
      { nombre: 'Podologia', texto: 'Analitzem la teva petjada i et donem solucions a mida.', items: ['Estudis biomecànics', 'Plantilles personalitzades', 'Quiropòdies'] },
      { nombre: 'Nutrició esportiva i pèrdua de pes', texto: 'Assessorament nutricional per rendir millor o perdre pes.', items: ['Nutrició esportiva', 'Pèrdua de pes'] },
    ],
    verTarifas: 'Consulta les tarifes',
    visitaTitulo: 'Com és la teva primera visita',
    pasos: [
      { nombre: 'Valoració', texto: "Escoltem la teva història i explorem el teu moviment per trobar l'origen del problema." },
      { nombre: 'Pla a mida', texto: "T'expliquem el diagnòstic i dissenyem un tractament adaptat al teu dia a dia." },
      { nombre: 'Seguiment', texto: "Revisem la teva evolució i ajustem el pla fins que assoleixis el teu objectiu." },
    ],
    opinion: "[Aquí hi anirà l'opinió real d'un pacient.]",
    opinionNombre: '[Nom del pacient]',
    contactoTitulo: 'Demana cita',
    telefono: 'Telèfon i WhatsApp',
    direccion: 'Adreça',
    horario: 'Horari',
    tarifasTitulo: 'Tarifes',
    equipoTitulo: 'Equip',
    tecnologiaTitulo: 'Tecnologia',
    tecnologias: [
      { nombre: 'Ecografia', texto: '[Descriu aquí com la utilitzeu a la clínica.]' },
      { nombre: 'Tecarteràpia', texto: '[Descriu aquí com la utilitzeu a la clínica.]' },
      { nombre: 'Ones de xoc', texto: '[Descriu aquí com les utilitzeu a la clínica.]' },
      { nombre: 'Magnetoteràpia inductiva', texto: '[Descriu aquí com la utilitzeu a la clínica.]' },
    ],
    fotoPendiente: 'Foto',
    legal: 'Avís legal, privacitat i cookies (pendent d’afegir)',
    idiomas: 'Idioma',
  },
  es: {
    nav: { servicios: 'Servicios', tarifas: 'Tarifas', equipo: 'Equipo', tecnologia: 'Tecnología', visita: 'Primera visita', contacto: 'Contacto' },
    titulos: { home: 'Origen Fisio', tarifas: 'Tarifas | Origen Fisio', equipo: 'Equipo | Origen Fisio', tecnologia: 'Tecnología | Origen Fisio' },
    descripcion: 'Clínica de fisioterapia, podología y nutrición deportiva.',
    heroTitulo: 'Tratamos el origen de tu dolor, no solo el síntoma.',
    heroTexto: 'Fisioterapia personalizada para que vuelvas a moverte sin dolor. Empieza con una valoración completa.',
    pedirCita: 'Pedir cita',
    whatsapp: 'Escríbenos por WhatsApp',
    serviciosTitulo: 'Servicios',
    servicios: [
      { nombre: 'Fisioterapia', texto: 'Combinamos técnicas y tecnología según lo que necesite tu lesión.', items: ['Terapia manual', 'Ecografía', 'Tecarterapia', 'Ondas de choque', 'Magnetoterapia inductiva'] },
      { nombre: 'Podología', texto: 'Analizamos tu pisada y te damos soluciones a medida.', items: ['Estudios biomecánicos', 'Plantillas personalizadas', 'Quiropodias'] },
      { nombre: 'Nutrición deportiva y pérdida de peso', texto: 'Asesoramiento nutricional para rendir mejor o perder peso.', items: ['Nutrición deportiva', 'Pérdida de peso'] },
    ],
    verTarifas: 'Consulta las tarifas',
    visitaTitulo: 'Cómo es tu primera visita',
    pasos: [
      { nombre: 'Valoración', texto: 'Escuchamos tu historia y exploramos tu movimiento para encontrar el origen del problema.' },
      { nombre: 'Plan a tu medida', texto: 'Te explicamos el diagnóstico y diseñamos un tratamiento adaptado a tu día a día.' },
      { nombre: 'Seguimiento', texto: 'Revisamos tu evolución y ajustamos el plan hasta que alcances tu objetivo.' },
    ],
    opinion: '[Aquí irá la opinión real de un paciente.]',
    opinionNombre: '[Nombre del paciente]',
    contactoTitulo: 'Pide tu cita',
    telefono: 'Teléfono y WhatsApp',
    direccion: 'Dirección',
    horario: 'Horario',
    tarifasTitulo: 'Tarifas',
    equipoTitulo: 'Equipo',
    tecnologiaTitulo: 'Tecnología',
    tecnologias: [
      { nombre: 'Ecografía', texto: '[Describe aquí cómo la usáis en la clínica.]' },
      { nombre: 'Tecarterapia', texto: '[Describe aquí cómo la usáis en la clínica.]' },
      { nombre: 'Ondas de choque', texto: '[Describe aquí cómo las usáis en la clínica.]' },
      { nombre: 'Magnetoterapia inductiva', texto: '[Describe aquí cómo la usáis en la clínica.]' },
    ],
    fotoPendiente: 'Foto',
    legal: 'Aviso legal, privacidad y cookies (pendiente de añadir)',
    idiomas: 'Idioma',
  },
  en: {
    nav: { servicios: 'Services', tarifas: 'Pricing', equipo: 'Team', tecnologia: 'Technology', visita: 'First visit', contacto: 'Contact' },
    titulos: { home: 'Origen Fisio', tarifas: 'Pricing | Origen Fisio', equipo: 'Team | Origen Fisio', tecnologia: 'Technology | Origen Fisio' },
    descripcion: 'Physiotherapy, podiatry and sports nutrition clinic.',
    heroTitulo: 'We treat the origin of your pain, not just the symptom.',
    heroTexto: 'Personalised physiotherapy to get you moving without pain again. Start with a full assessment.',
    pedirCita: 'Book an appointment',
    whatsapp: 'Message us on WhatsApp',
    serviciosTitulo: 'Services',
    servicios: [
      { nombre: 'Physiotherapy', texto: 'We combine techniques and technology according to what your injury needs.', items: ['Manual therapy', 'Ultrasound', 'Tecar therapy', 'Shockwave therapy', 'Inductive magnetotherapy'] },
      { nombre: 'Podiatry', texto: 'We analyse how you walk and give you tailored solutions.', items: ['Biomechanical studies', 'Custom insoles', 'Chiropody'] },
      { nombre: 'Sports nutrition and weight loss', texto: 'Nutrition advice to perform better or lose weight.', items: ['Sports nutrition', 'Weight loss'] },
    ],
    verTarifas: 'See our pricing',
    visitaTitulo: 'What your first visit is like',
    pasos: [
      { nombre: 'Assessment', texto: 'We listen to your story and examine how you move to find the origin of the problem.' },
      { nombre: 'A plan made for you', texto: 'We explain the diagnosis and design a treatment that fits your daily life.' },
      { nombre: 'Follow-up', texto: 'We review your progress and adjust the plan until you reach your goal.' },
    ],
    opinion: '[A real patient review will go here.]',
    opinionNombre: '[Patient name]',
    contactoTitulo: 'Book your appointment',
    telefono: 'Phone and WhatsApp',
    direccion: 'Address',
    horario: 'Opening hours',
    tarifasTitulo: 'Pricing',
    equipoTitulo: 'Team',
    tecnologiaTitulo: 'Technology',
    tecnologias: [
      { nombre: 'Ultrasound', texto: '[Describe here how you use it at the clinic.]' },
      { nombre: 'Tecar therapy', texto: '[Describe here how you use it at the clinic.]' },
      { nombre: 'Shockwave therapy', texto: '[Describe here how you use it at the clinic.]' },
      { nombre: 'Inductive magnetotherapy', texto: '[Describe here how you use it at the clinic.]' },
    ],
    fotoPendiente: 'Photo',
    legal: 'Legal notice, privacy and cookies (to be added)',
    idiomas: 'Language',
  },
};
