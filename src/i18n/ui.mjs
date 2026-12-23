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
      deep: 'From fire',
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
    // ── Lo que se añadió al partir la portada en páginas ──────────────────
    recordLead:
      'Every entry, newest first: what happened, how solid the evidence is, and where to check it yourself.',
    recordAll: (n) => `All ${n} entries`,
    weekly: 'This week’s entry',
    latestLead:
      'The strongest entry of the last seven days, and the three after it. It is worked out from the entries themselves, not chosen by hand.',
    waitLabel: (since, avg) => `${since} days of the ${avg} this record usually waits`,
    shareHome: 'Share the clock',
    shareText: (n) =>
      `${n} days since the last confirmed milestone in AI, science and technology.`,
    deepTitle: 'From fire to today',
    deepLead:
      'Twelve milestones that came long before this record. The count on the front page starts in 2012, which is a very short ruler to measure progress with.',
    deepTease: (left) =>
      `If the million years since fire were a single day, everything we call history would fit in the last ${left}.`,
    dayTitle: 'The day of humanity',
    dayLead: (left) =>
      `A million years, from the first fire somebody kept alive to this morning, laid out as twenty-four hours. Farming starts at 23:43. Everything we call history is the last ${left}.`,
    dayWhole: 'The whole day, starting at the fire',
    dayBarLabel: (left) =>
      `A bar for the whole day. Everything after farming is the last ${left}, at the right-hand end.`,
    dayZoom: (left) => `The last ${left}, from farming onwards`,
    dayZoomLabel: 'The same day, zoomed into its end: eleven marks, from writing to the web.',
    dayRegister: (n, label, year) =>
      `The ${n} confirmed milestones in this record, from ${year} until today, all happen inside the last ${label} of that day.`,
    lifeTitle: 'Your life in milestones',
    lifeLead: (n) =>
      `This record counts ${n} confirmed milestones. Put in the year you were born and see how many of them you have lived through.`,
    lifeLabel: 'Year of birth',
    lifeGo: 'Count them',
    lifeSince: 'confirmed milestones since you were born, in {year}',
    lifeNone: 'No confirmed milestone has happened since {year}. The clock on the front page is still counting.',
    lifeAlready: 'When you were born, {n} of the long milestones were already in place, the last of them {last}.',
    lifeMore: 'See the long record',
    lifeShare:
      'I was born in {year}. Since then: {n} confirmed milestones in AI, science and technology, from {first} ({firstYear}) to {last} ({lastYear}). {url}',
    lifeCopy: 'Share this',
    lifeBad: 'Put in a year between 1900 and {max}.',
    lifeNoScript:
      'This one needs JavaScript. The whole list of milestones is above, under “The wait is getting shorter”.',
    embedTitle: 'Put this clock on your own site',
    embedLead:
      'It is a single frame, it loads nothing from anywhere else, and it counts the days by itself.',
    embedCopy: 'Copy the code',
    leapsFeed: 'Milestones only',
    leapsFeedTitle: 'The Progress Register — milestones only',
    leapsFeedLead:
      'One item per confirmed milestone. At the current rate that is a handful a year, which is the point of it.',
    verifiedTitle: 'Checked by',
    verifiedNone:
      'No outside reviewer has put their name to this one yet. The clock still counts it.',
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
      deep: 'Del fuego',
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
    // ── Lo que se añadió al partir la portada en páginas ──────────────────
    recordLead:
      'Todas las fichas, de la más nueva a la más antigua: qué ha pasado, cómo de firme es la prueba y dónde comprobarlo uno mismo.',
    recordAll: (n) => `Las ${n} fichas`,
    weekly: 'La ficha de la semana',
    latestLead:
      'La ficha más fuerte de los últimos siete días, y las tres siguientes. Sale de las propias fichas, no se elige a mano.',
    waitLabel: (since, avg) => `${since} días de los ${avg} que este registro suele esperar`,
    shareHome: 'Compartir el reloj',
    shareText: (n) =>
      `${n} días desde el último gran salto confirmado en IA, ciencia y tecnología.`,
    deepTitle: 'Del fuego a hoy',
    deepLead:
      'Doce hitos muy anteriores a este registro. La cuenta de la portada empieza en 2012, que es una vara muy corta para medir el progreso.',
    deepTease: (left) =>
      `Si el millón de años desde el fuego fuera un solo día, todo lo que llamamos historia cabría en los últimos ${left}.`,
    dayTitle: 'El día de la humanidad',
    dayLead: (left) =>
      `Un millón de años, desde el primer fuego que alguien mantuvo encendido hasta esta mañana, puestos como veinticuatro horas. La agricultura empieza a las 23:43. Todo lo que llamamos historia son los últimos ${left}.`,
    dayWhole: 'El día entero, empezando en el fuego',
    dayBarLabel: (left) =>
      `Una barra con el día entero. Todo lo posterior a la agricultura son los últimos ${left}, en el extremo derecho.`,
    dayZoom: (left) => `Los últimos ${left}, desde la agricultura`,
    dayZoomLabel: 'El mismo día, ampliado por el final: once marcas, de la escritura a la web.',
    dayRegister: (n, label, year) =>
      `Los ${n} grandes saltos confirmados de este registro, de ${year} hasta hoy, caben todos en los últimos ${label} de ese día.`,
    lifeTitle: 'Tu vida en saltos',
    lifeLead: (n) =>
      `Este registro cuenta ${n} grandes saltos confirmados. Pon el año en que naciste y mira cuántos has vivido.`,
    lifeLabel: 'Año de nacimiento',
    lifeGo: 'Contar',
    lifeSince: 'grandes saltos desde que naciste, en {year}',
    lifeNone: 'No ha habido ningún gran salto confirmado desde {year}. El reloj de la portada sigue contando.',
    lifeAlready: 'Cuando naciste ya estaban ahí {n} de los hitos largos, el último {last}.',
    lifeMore: 'Ver el registro largo',
    lifeShare:
      'Nací en {year}. Desde entonces: {n} grandes saltos confirmados en IA, ciencia y tecnología, de {first} ({firstYear}) a {last} ({lastYear}). {url}',
    lifeCopy: 'Compartir esto',
    lifeBad: 'Pon un año entre 1900 y {max}.',
    lifeNoScript:
      'Esto necesita JavaScript. La lista entera de grandes saltos está más arriba, en «La espera se acorta».',
    embedTitle: 'Pon este reloj en tu web',
    embedLead:
      'Es un solo marco, no carga nada de ningún otro sitio y cuenta los días él solo.',
    embedCopy: 'Copiar el código',
    leapsFeed: 'Solo grandes saltos',
    leapsFeedTitle: 'The Progress Register — solo grandes saltos',
    leapsFeedLead:
      'Una entrada por cada gran salto confirmado. Al ritmo de ahora son unos pocos al año, que es justo la gracia.',
    verifiedTitle: 'Lo ha comprobado',
    verifiedNone:
      'Todavía no hay ningún revisor de fuera que ponga su nombre en esta ficha. El reloj la cuenta igual.',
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
