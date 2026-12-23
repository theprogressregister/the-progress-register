// Todos los textos de la interfaz, en los dos idiomas.
// El contenido de las noticias vive en src/content/events; aquí solo va la web.

export const UI = {
  en: {
    locale: 'en-GB',
    htmlLang: 'en',
    other: { code: 'es', name: 'Español' },
    siteName: 'The Progress Register',
    tagline: 'The living record of human progress',
    description:
      'A daily record of advances in AI, science and technology, with the evidence. Each entry says what happened, why it matters and what is not known yet.',
    area: {
      ai: 'AI',
      math: 'Mathematics',
      bio: 'Biology and health',
      tech: 'Technology',
      space: 'Space',
      sec: 'Security',
    },
    status: { ok: 'Confirmed', by: 'Per its authors', rev: 'Under review' },
    kind: { leap: 'Milestone', candidate: 'Milestone candidate' },
    kindAwaiting: 'Milestone, awaiting confirmation',
    awaitingTitle: 'Awaiting confirmation',
    awaitingLead: 'The count above does not include it yet.',
    awaitingNote:
      'This entry is published as a milestone, but the clock has not moved yet. A confirmed milestone resets the count on the front page, and a person reviews that before it takes effect.',
    colophon: 'Written by Claude, a model made by Anthropic, and checked before publishing.',
    archive: 'From the archive',
    follow: 'Follow it on',
    nav: {
      latest: 'Latest',
      record: 'Record',
      timeline: 'Milestones',
      measures: 'Index',
      method: 'Method',
    },
    all: 'All',
    big: 'Milestones',
    search: 'Search',
    read: 'Read the record',
    prev: 'Previous milestone',
    next: 'Next milestone',
    after: (n) => `${n} days after the previous one`,
    first: 'The count starts here',
    now: 'Today',
    what: 'What happened',
    why: 'Why it matters',
    unknown: 'What is not known yet',
    sources: 'Sources',
    share: 'How it will look when shared',
    copy: 'Copy text for X',
    copied: 'Copied',
    copyFailed: 'Could not copy',
    older: 'Previous',
    newer: 'Next',
    none: 'No entries match that filter.',
    onlyMilestone: ', only the month’s milestone',
    ringsLabel: (n) =>
      `${n} circles, one for each milestone since 2012. They close in on the centre, which is today. The buttons below step through them.`,
    avgBetween: (a, b) => `days on average between ${a} and ${b}`,
    avgSince: (a) => `days on average since ${a}`,
    sinceHeadline: 'days since the last confirmed milestone',
    sinceLead: (recent, recentAvg, oldAvg) =>
      `The last ${recent} came every ${recentAvg} days on average. At the start of the count the wait was ${oldAvg}.`,
    homeLead:
      'What changed, when and why it matters: a record of AI, science and technology, with the evidence.',
    latestTitle: 'What matters this week',
    recordTitle: 'One advance every day',
    timelineTitle: 'The wait is getting shorter',
    timelineIntro: (firstId, firstTitle, firstDate) =>
      `Days that passed before each milestone, counted from the one before. The count starts with [${firstTitle}](/events/${firstId}), in ${firstDate}.`,
    measuresTitle: 'Five fronts, no overall score',
    methodTitle: 'What gets in and what moves the clock',
    correctionsTitle: 'Corrections',
    noCorrections: 'No corrections yet.',
    backHome: 'The Progress Register',
    rssTitle: 'The Progress Register — daily record',
    feeds: 'Feeds',
    clockEmbedTitle: 'Days since the last confirmed milestone',
  },
  es: {
    locale: 'es-ES',
    htmlLang: 'es',
    other: { code: 'en', name: 'English' },
    siteName: 'The Progress Register',
    tagline: 'El registro vivo del progreso humano',
    description:
      'Un registro diario de avances en IA, ciencia y tecnología, con sus pruebas. Cada ficha dice qué ha pasado, por qué importa y qué no se sabe todavía.',
    area: {
      ai: 'IA',
      math: 'Matemáticas',
      bio: 'Biología y salud',
      tech: 'Tecnología',
      space: 'Espacio',
      sec: 'Seguridad',
    },
    status: { ok: 'Confirmado', by: 'Según sus autores', rev: 'En revisión' },
    kind: { leap: 'Gran salto', candidate: 'Candidato a gran salto' },
    kindAwaiting: 'Gran salto, pendiente de confirmar',
    awaitingTitle: 'Pendiente de confirmar',
    awaitingLead: 'La cuenta de arriba todavía no lo incluye.',
    awaitingNote:
      'Esta ficha se publica como gran salto, pero el reloj todavía no se ha movido. Un gran salto confirmado pone a cero la cuenta de la portada, y eso lo revisa una persona antes de que surta efecto.',
    colophon: 'Lo escribe Claude, un modelo de Anthropic, y se comprueba antes de publicar.',
    archive: 'Del archivo',
    follow: 'Dónde seguirlo',
    nav: {
      latest: 'Hoy',
      record: 'Diario',
      timeline: 'Saltos',
      measures: 'Medidas',
      method: 'Método',
    },
    all: 'Todo',
    big: 'Grandes saltos',
    search: 'Buscar',
    read: 'Leer la ficha',
    prev: 'Salto anterior',
    next: 'Salto siguiente',
    after: (n) => `${n} días después del anterior`,
    first: 'Aquí empieza la cuenta',
    now: 'Hoy',
    what: 'Qué ha pasado',
    why: 'Por qué importa',
    unknown: 'Qué no se sabe todavía',
    sources: 'Fuentes',
    share: 'Así se verá al compartirla',
    copy: 'Copiar texto para X',
    copied: 'Copiado',
    copyFailed: 'No se pudo copiar',
    older: 'Anterior',
    newer: 'Siguiente',
    none: 'No hay entradas con ese filtro.',
    onlyMilestone: ', solo el gran salto del mes',
    ringsLabel: (n) =>
      `${n} círculos, uno por gran salto desde 2012. Se juntan hacia el centro, que es hoy. Los botones de debajo los recorren.`,
    avgBetween: (a, b) => `días de media entre ${a} y ${b}`,
    avgSince: (a) => `días de media desde ${a}`,
    sinceHeadline: 'días desde el último gran salto confirmado',
    sinceLead: (recent, recentAvg, oldAvg) =>
      `Los ${recent} últimos llegaron cada ${recentAvg} días de media. Al empezar la cuenta la espera era de ${oldAvg}.`,
    homeLead:
      'Qué ha cambiado, cuándo y por qué importa: un registro de la IA, la ciencia y la tecnología, con sus pruebas.',
    latestTitle: 'Lo que importa esta semana',
    recordTitle: 'Un avance cada día',
    timelineTitle: 'La espera se acorta',
    timelineIntro: (firstId, firstTitle, firstDate) =>
      `Días que pasaron antes de cada gran salto, contados desde el anterior. La cuenta empieza con [${firstTitle}](/es/events/${firstId}), en ${firstDate}.`,
    measuresTitle: 'Cinco frentes, sin nota global',
    methodTitle: 'Qué entra y qué mueve el reloj',
    correctionsTitle: 'Correcciones',
    noCorrections: 'Todavía no hay correcciones.',
    backHome: 'The Progress Register',
    rssTitle: 'The Progress Register — registro diario',
    feeds: 'Fuentes de datos',
    clockEmbedTitle: 'Días desde el último gran salto confirmado',
  },
};

/** @param {'en'|'es'} lang */
export const t = (lang) => UI[lang];

/** Prefijo de rutas: '' para inglés, '/es' para español. */
export const base = (lang) => (lang === 'en' ? '' : '/es');

/** Dirección permanente de una ficha. */
export const eventPath = (lang, id) => `${base(lang)}/events/${id}`;

/** Dirección de la portada. */
export const homePath = (lang) => `${base(lang)}/`;
