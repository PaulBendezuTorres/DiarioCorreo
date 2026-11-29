export interface ArticleItem {
  id: string;
  category: string;
  badgeRight?: string;
  title: string;
  summary: string;
  author: string;
  timeAgo: string;
  readTime: string;
  image: string;
  imageCaption?: string;
  section: string;
  region?: string;
  type: 'noticia' | 'video';
  videoDuration?: string;
  tags: string[];
  body: {
    lead: string;
    sections: { heading: string; paragraphs: string[] }[];
    closing: string;
  };
}

export interface PodcastEpisode {
  id: string;
  category: string;
  title: string;
  description: string;
  author: string;
  date: string;
  duration: string;
  durationSeconds: number;
  transcript: string[];
  chapters: { time: string; seconds: number; title: string }[];
}

export const SECTIONS = [
  'Portada',
  'Política',
  'Economía',
  'Mundo',
  'Espectáculos',
  'Gastronomía',
  'Podcasts',
] as const;

export type SectionName = (typeof SECTIONS)[number];

export const MACRO_REGIONS: { name: string; regions: string[] }[] = [
  {
    name: 'Macro Norte',
    regions: ['Tumbes', 'Piura', 'Lambayeque', 'La Libertad', 'Cajamarca'],
  },
  {
    name: 'Macro Centro',
    regions: ['Áncash', 'Junín', 'Pasco', 'Huánuco', 'Huancavelica', 'Lima Provincias'],
  },
  {
    name: 'Macro Sur',
    regions: ['Arequipa', 'Ica', 'Cusco', 'Puno', 'Moquegua', 'Tacna', 'Ayacucho', 'Apurímac'],
  },
  {
    name: 'Macro Oriente',
    regions: ['Loreto', 'San Martín', 'Ucayali', 'Madre de Dios', 'Amazonas'],
  },
];

export const SUGGESTED_SEARCHES = [
  'Elecciones Generales',
  'Ministro de Defensa',
  'Seguridad en La Libertad',
  'Economía Regional',
];

export const MAIN_HERO_ARTICLE: ArticleItem = {
  id: 'ejecutivo-autorizacion-legislativa',
  category: 'POLÍTICA',
  badgeRight: 'ACTUALIDAD',
  title: 'Ejecutivo pide autorización legislativa para viajes oficiales y debate de facultades',
  summary:
    'El Congreso de la República evaluará el pedido mientras se ajustan los consensos de las comisiones ordinarias de cara al cierre de semana.',
  author: 'Por Redacción Correo',
  timeAgo: 'Hace 20 minutos',
  readTime: '4 min de lectura',
  image: './assets/8ab84.png',
  imageCaption: 'Vista de un edificio y sus jardines; imagen ilustrativa de la cobertura.',
  section: 'Política',
  type: 'noticia',
  tags: ['Ejecutivo', 'Congreso', 'Agenda legislativa'],
  body: {
    lead: 'El pedido del Ejecutivo reúne dos asuntos que conviene leer por separado: la autorización para viajes oficiales y el debate sobre facultades. El Congreso de la República evaluará la solicitud mientras se ajustan los consensos de las comisiones ordinarias de cara al cierre de semana. Ese es el punto de partida para entender una discusión cuyo alcance no debe confundirse con una decisión ya adoptada.',
    sections: [
      {
        heading: 'Dos asuntos, una lectura cuidadosa',
        paragraphs: [
          'Los viajes oficiales y las facultades plantean preguntas distintas. En el primer caso, la lectura se centra en el objeto de la autorización. En el segundo, interesa comprender el alcance de lo que se discute. La claridad exige no trasladar automáticamente los argumentos de un asunto al otro ni atribuir al pedido consecuencias que su evaluación todavía debe precisar.',
        ],
      },
      {
        heading: 'El papel de los consensos',
        paragraphs: [
          'La referencia a los consensos de las comisiones ordinarias pone el foco en cómo se organiza la discusión. Para el lector, lo importante no es anticipar un resultado, sino identificar los puntos sobre los que deberá haber claridad. El contenido, los límites y la relación entre los distintos asuntos son claves para comprender el sentido de la evaluación.',
        ],
      },
      {
        heading: 'Qué conviene mirar en el debate',
        paragraphs: [
          'Conviene atender a la formulación del pedido, al alcance de las facultades que se discuten y a la manera en que ambos asuntos se presentan para su evaluación. Son preguntas de lectura, no conclusiones adelantadas. Ayudan a ordenar la información sin convertir posibilidades en hechos ni atribuir posiciones que no forman parte de lo conocido.',
        ],
      },
      {
        heading: 'Una agenda que necesita contexto',
        paragraphs: [
          'La discusión entre el Ejecutivo y el Congreso se comprende mejor cuando el seguimiento conserva el contexto del pedido. El interés público está en conocer qué se solicita y cómo se evalúa, no en presentar el debate como una conclusión cerrada. Los párrafos breves, las explicaciones claras y la separación de los asuntos permiten acompañar esa lectura.',
        ],
      },
    ],
    closing:
      'Por ahora, el foco permanece en la evaluación del pedido y en los consensos de las comisiones ordinarias. La información sobre su resultado deberá distinguirse de las expectativas que rodean la agenda. Hasta entonces, entender los términos de la discusión es el paso necesario para seguirla con atención y sin adelantar conclusiones.',
  },
};

export const VIDEO_FEATURE: ArticleItem = {
  id: 'onpe-balance-elecciones',
  category: 'VIDEO',
  title: 'ONPE presenta último balance del conteo en elecciones regionales',
  summary:
    'Una mirada al balance del conteo regional dentro de la cobertura electoral de Correo. Consulta el video para seguir el tema en su propio contexto.',
  author: 'Redacción Correo',
  timeAgo: 'Hace 1 hora',
  readTime: '02:45',
  image: './assets/06fa8.png',
  section: 'Actualidad',
  type: 'video',
  videoDuration: '02:45',
  tags: ['Elecciones Generales', 'ONPE', 'Actualidad'],
  body: {
    lead: 'La Oficina Nacional de Procesos Electorales (ONPE) presentó un nuevo reporte sobre el avance del procesamiento de actas en las distintas circunscripciones regionales del país.',
    sections: [
      {
        heading: 'Seguimiento por circunscripción',
        paragraphs: [
          'El organismo electoral detalló los criterios técnicos aplicados durante la verificación de actas observadas y la publicación progresiva de resultados oficiales.',
        ],
      },
    ],
    closing: 'La ciudadanía puede consultar el detalle actualizado en los canales oficiales.',
  },
};

export const SIDEBAR_REGIONAL: ArticleItem = {
  id: 'arequipa-operativos-seguridad',
  category: 'AREQUIPA',
  title: 'Arequipa: Operativos policiales y balance de seguridad ciudadana',
  summary: 'Coordinación entre comisarias y juntas vecinales en los principales distritos de la Ciudad Blanca.',
  author: 'Redacción Correo',
  timeAgo: 'Hace 45 minutos',
  readTime: '3 min de lectura',
  image: './assets/eebc3.png',
  section: 'Actualidad',
  region: 'Arequipa',
  type: 'noticia',
  tags: ['Arequipa', 'Seguridad ciudadana'],
  body: {
    lead: 'Las autoridades policiales y municipales de Arequipa presentaron el balance semanal de patrullaje preventivo en puntos estratégicos de la ciudad.',
    sections: [
      {
        heading: 'Trabajo conjunto con vecinos',
        paragraphs: [
          'Se reforzaron los corredores comerciales y zonas escolares mediante vigilancia integrada y canales directos de alerta vecinal.',
        ],
      },
    ],
    closing: 'Los reportes continuarán evaluándose junto a las gerencias de seguridad ciudadana.',
  },
};

export const REGIONAL_CARDS: ArticleItem[] = [
  {
    id: 'tacna-criadores-comercio',
    category: 'TACNA',
    title: 'Criadores y comercio local: las prioridades de la agenda tacneña',
    summary: 'El campo y los mercados, en el centro de la conversación regional.',
    author: 'Redacción Correo · Actualidad regional',
    timeAgo: 'Hace 2 horas',
    readTime: '3 min de lectura',
    image: './assets/996a8.png',
    section: 'Actualidad',
    region: 'Tacna',
    type: 'noticia',
    tags: ['Tacna', 'Economía Regional'],
    body: {
      lead: 'Productores agropecuarios y comerciantes de Tacna expusieron sus principales demandas vinculadas al abastecimiento hídrico y la dinamización de ferias locales.',
      sections: [
        {
          heading: 'Agenda productiva',
          paragraphs: [
            'Las asociaciones locales buscan fortalecer las cadenas de distribución hacia los mercados del sur del país.',
          ],
        },
      ],
      closing: 'Se esperan nuevas mesas técnicas durante las próximas semanas.',
    },
  },
  {
    id: 'piura-fiscalia-medidas',
    category: 'PIURA',
    title: 'Fiscalía: medidas y operativos en la agenda local',
    summary: 'Seguimiento a los asuntos de justicia y seguridad en el norte.',
    author: 'Redacción Correo · Actualidad regional',
    timeAgo: 'Hace 3 horas',
    readTime: '4 min de lectura',
    image: './assets/57cd2.png',
    section: 'Actualidad',
    region: 'Piura',
    type: 'noticia',
    tags: ['Piura', 'Justicia', 'Seguridad'],
    body: {
      lead: 'El Ministerio Público en Piura informó sobre las diligencias realizadas en coordinación con las unidades especializadas en prevención del delito.',
      sections: [
        {
          heading: 'Acciones preventivas',
          paragraphs: [
            'Las fiscalías de turno mantienen atención permanente en las provincias de mayor densidad poblacional.',
          ],
        },
      ],
      closing: 'El balance mensual será presentado ante el comité regional.',
    },
  },
  {
    id: 'puno-pronunciamientos-judiciales',
    category: 'PUNO',
    title: 'Pronunciamientos judiciales y su alcance en la vida regional',
    summary: 'Claves para comprender la actualidad de los procesos locales.',
    author: 'Redacción Correo · Actualidad regional',
    timeAgo: 'Hace 4 horas',
    readTime: '3 min de lectura',
    image: './assets/cf094.png',
    section: 'Actualidad',
    region: 'Puno',
    type: 'noticia',
    tags: ['Puno', 'Actualidad regional'],
    body: {
      lead: 'Especialistas analizan el impacto de las recientes resoluciones emitidas en el distrito judicial de Puno y su relevancia para la gestión pública.',
      sections: [
        {
          heading: 'Contexto institucional',
          paragraphs: [
            'Comprender las etapas procesales permite distinguir entre medidas cautelares y decisiones definitivas.',
          ],
        },
      ],
      closing: 'Seguiremos informando sobre el desarrollo de estas audiencias.',
    },
  },
];

export const LA_LIBERTAD_HERO: ArticleItem = {
  id: 'trujillo-desafios-seguridad',
  category: 'LA LIBERTAD',
  badgeRight: 'ACTUALIDAD',
  title: 'Trujillo: los desafíos de la ciudad entre seguridad y servicios públicos',
  summary:
    'Una mirada a las prioridades de la agenda local, el diálogo vecinal y las propuestas para la ciudad y sus distritos.',
  author: 'Por Redacción Correo',
  timeAgo: 'Hace 20 minutos',
  readTime: '4 min de lectura',
  image: './assets/167ae.png',
  section: 'Actualidad',
  region: 'La Libertad',
  type: 'noticia',
  tags: ['La Libertad', 'Trujillo', 'Seguridad en La Libertad'],
  body: {
    lead: 'Trujillo concentra buena parte de la atención regional debido al debate sobre el fortalecimiento de la seguridad ciudadana y la mejora en la prestación de servicios básicos.',
    sections: [
      {
        heading: 'Prioridades en los distritos',
        paragraphs: [
          'Vecinos y autoridades locales coinciden en la necesidad de articular acciones preventivas con inversiones en iluminación, limpieza pública y movilidad urbana.',
        ],
      },
    ],
    closing: 'La cobertura regional de Correo acompaña el seguimiento de estos compromisos.',
  },
};

export const LA_LIBERTAD_CARDS: ArticleItem[] = [
  {
    id: 'la-libertad-agroexportacion',
    category: 'AGROEXPORTACIÓN',
    title: 'El campo del norte y la agenda de la agroexportación',
    summary: 'Producción, comercio y desafíos de las comunidades agrícolas.',
    author: 'Redacción Correo · Actualidad regional',
    timeAgo: 'Hace 2 horas',
    readTime: '4 min de lectura',
    image: './assets/996a8.png',
    section: 'Economía',
    region: 'La Libertad',
    type: 'noticia',
    tags: ['La Libertad', 'Economía Regional'],
    body: {
      lead: 'Los valles de La Libertad mantienen un ritmo sostenido de exportación agrícola mientras enfrentan retos logísticos y climáticos.',
      sections: [
        {
          heading: 'Empleo y cadenas productivas',
          paragraphs: ['El sector representa uno de los principales motores económicos del norte peruano.'],
        },
      ],
      closing: 'Se proyecta una evaluación trimestral del desempeño exportador.',
    },
  },
  {
    id: 'trujillo-seguridad-vecinos',
    category: 'TRUJILLO',
    title: 'Seguridad local: una agenda compartida con los vecinos',
    summary: 'Prevención y espacios de diálogo para los distritos de la ciudad.',
    author: 'Redacción Correo · Actualidad regional',
    timeAgo: 'Hace 3 horas',
    readTime: '3 min de lectura',
    image: './assets/eebc3.png',
    section: 'Actualidad',
    region: 'La Libertad',
    type: 'noticia',
    tags: ['Trujillo', 'Seguridad en La Libertad'],
    body: {
      lead: 'Las juntas vecinales de Trujillo participan en jornadas de coordinación para reforzar la alerta temprana en zonas residenciales.',
      sections: [
        {
          heading: 'Diálogo abierto',
          paragraphs: ['El trabajo articulado permite priorizar los sectores con mayor demanda de patrullaje.'],
        },
      ],
      closing: 'Las reuniones continuarán de forma quincenal.',
    },
  },
  {
    id: 'la-libertad-costa-sierra',
    category: 'LA LIBERTAD',
    title: 'De la costa a la sierra: temas de la conversación regional',
    summary: 'Una mirada a los servicios y prioridades del territorio liberteño.',
    author: 'Redacción Correo · Actualidad regional',
    timeAgo: 'Hace 4 horas',
    readTime: '3 min de lectura',
    image: './assets/cf094.png',
    section: 'Actualidad',
    region: 'La Libertad',
    type: 'noticia',
    tags: ['La Libertad', 'Agenda regional'],
    body: {
      lead: 'La conectividad vial y el acceso a servicios de salud siguen siendo ejes centrales entre las provincias costeras y andinas de La Libertad.',
      sections: [
        {
          heading: 'Integración territorial',
          paragraphs: ['Autoridades provinciales plantean metas conjuntas para el cierre de brechas.'],
        },
      ],
      closing: 'Correo continuará recogiendo las voces de cada provincia.',
    },
  },
];

export const POLITICA_AGENDA_NOTES: ArticleItem[] = [
  {
    id: 'congreso-ejecutivo-claves',
    category: 'AGENDA LEGISLATIVA',
    title: 'Congreso y Ejecutivo: claves para seguir el debate de facultades',
    summary: 'Una lectura del alcance de los pedidos y de las preguntas que ayudan a ordenar la discusión pública.',
    author: 'Redacción Correo',
    timeAgo: 'Hace 1 hora',
    readTime: '4 min de lectura',
    image: './assets/8ab84.png',
    section: 'Política',
    type: 'noticia',
    tags: ['Congreso', 'Ejecutivo'],
    body: MAIN_HERO_ARTICLE.body,
  },
  {
    id: 'elecciones-generales-guia',
    category: 'INFORMACIÓN ELECTORAL',
    title: 'Elecciones Generales: una guía para leer propuestas y procedimientos',
    summary: 'Contexto para distinguir anuncios, argumentos y decisiones en la cobertura de la agenda electoral.',
    author: 'Redacción Correo',
    timeAgo: 'Hace 2 horas',
    readTime: '3 min de lectura',
    image: './assets/57cd2.png',
    section: 'Política',
    type: 'noticia',
    tags: ['Elecciones Generales', 'Información electoral'],
    body: MAIN_HERO_ARTICLE.body,
  },
  {
    id: 'comisiones-consensos-agenda',
    category: 'CONTEXTO',
    title: 'Comisiones y consensos: cómo leer la agenda parlamentaria',
    summary: 'Los términos de la conversación legislativa, explicados con claridad y sin adelantar conclusiones.',
    author: 'Redacción Correo',
    timeAgo: 'Hace 3 horas',
    readTime: '3 min de lectura',
    image: './assets/06fa8.png',
    section: 'Política',
    type: 'noticia',
    tags: ['Congreso', 'Agenda legislativa'],
    body: MAIN_HERO_ARTICLE.body,
  },
];

export const PODCAST_FEATURED: PodcastEpisode = {
  id: 'imperdibles-coyuntura-nacional',
  category: 'PODCAST',
  title: 'Las Imperdibles de Correo: Resumen de coyuntura nacional',
  description:
    'Agenda política y debate legislativo. Las claves de la actualidad regional. Una mirada con contexto para ordenar los temas y seguir la conversación pública sin adelantar conclusiones.',
  author: 'Por Redacción Correo',
  date: '6 de octubre de 2026',
  duration: '12 min',
  durationSeconds: 720,
  transcript: [
    'En este resumen conceptual, revisamos los ejes centrales del debate legislativo y la agenda regional del día.',
    'Agenda política y debate legislativo. Las claves de la actualidad regional.',
    'Comenzamos analizando el pedido presentado por el Ejecutivo ante el Congreso y cómo las comisiones ordinarias organizan la revisión técnica de cada punto.',
    'En la segunda parte, viajamos por las distintas zonas del norte y sur del país para entender las prioridades ciudadanas en seguridad, agricultura y servicios públicos.',
  ],
  chapters: [
    { time: '00:00', seconds: 0, title: 'Una pausa para entender' },
    { time: '01:00', seconds: 60, title: 'La agenda política, con contexto' },
    { time: '02:30', seconds: 150, title: 'Debate legislativo: distinguir las etapas' },
    { time: '06:00', seconds: 360, title: 'Las claves de la actualidad regional' },
    { time: '08:30', seconds: 510, title: 'Cómo seguir la conversación pública' },
    { time: '10:45', seconds: 645, title: 'Las ideas que nos llevamos' },
  ],
};

export const PODCAST_EPISODES: PodcastEpisode[] = [
  {
    id: 'ep-agenda-legislativa',
    category: 'POLÍTICA',
    title: 'Cómo leer la agenda legislativa',
    description: 'Propuestas, argumentos y etapas del debate: una guía para seguir la conversación.',
    author: 'Redacción Correo',
    date: '5 de octubre de 2026',
    duration: '10 min',
    durationSeconds: 600,
    transcript: ['Explicamos paso a paso cómo se tramitan los proyectos en comisiones y el Pleno.'],
    chapters: [{ time: '00:00', seconds: 0, title: 'Introducción al debate' }],
  },
  {
    id: 'ep-peru-regiones',
    category: 'ACTUALIDAD',
    title: 'El país desde sus localidades',
    description: 'Una mirada al contexto local y a las preguntas que conectan a los territorios.',
    author: 'Redacción Correo',
    date: '4 de octubre de 2026',
    duration: '12 min',
    durationSeconds: 720,
    transcript: ['Recorrido informativo por La Libertad, Arequipa, Piura, Tacna y Puno.'],
    chapters: [{ time: '00:00', seconds: 0, title: 'Voces regionales' }],
  },
  {
    id: 'ep-gestion-publica',
    category: 'ACTUALIDAD',
    title: 'Claves para entender la gestión pública',
    description: 'Una aproximación a los conceptos que ayudan a ordenar los asuntos públicos.',
    author: 'Redacción Correo',
    date: '3 de octubre de 2026',
    duration: '9 min',
    durationSeconds: 540,
    transcript: ['Presupuesto, ejecución regional y rendición de cuentas explicados de forma sencilla.'],
    chapters: [{ time: '00:00', seconds: 0, title: 'Conceptos básicos' }],
  },
  {
    id: 'ep-economia-numeros',
    category: 'ECONOMÍA',
    title: 'La economía en números y contexto',
    description: 'Una lectura clara de indicadores, sectores y decisiones que impactan la vida cotidiana.',
    author: 'Redacción Correo',
    date: '2 de octubre de 2026',
    duration: '11 min',
    durationSeconds: 660,
    transcript: ['Análisis de precios, empleo y comercio en las principales ciudades del país.'],
    chapters: [{ time: '00:00', seconds: 0, title: 'Indicadores clave' }],
  },
  {
    id: 'ep-mundo-contexto',
    category: 'MUNDO',
    title: 'Noticias del mundo en contexto',
    description: 'Una mirada a las tendencias globales y su impacto en la agenda local.',
    author: 'Redacción Correo',
    date: '1 de octubre de 2026',
    duration: '13 min',
    durationSeconds: 780,
    transcript: ['Lo más relevante del panorama internacional y su repercusión en América Latina.'],
    chapters: [{ time: '00:00', seconds: 0, title: 'Panorama global' }],
  },
  {
    id: 'ep-historias-detras',
    category: 'SOCIEDAD',
    title: 'Historias detrás de la noticia',
    description: 'Voces, contextos y miradas que ayudan a entender mejor la realidad del país.',
    author: 'Redacción Correo',
    date: '30 de septiembre de 2026',
    duration: '14 min',
    durationSeconds: 840,
    transcript: ['Crónicas y testimonios recogidos por nuestros corresponsales en todo el país.'],
    chapters: [{ time: '00:00', seconds: 0, title: 'Crónicas del país' }],
  },
];

export const ALL_ARTICLES: ArticleItem[] = [
  MAIN_HERO_ARTICLE,
  VIDEO_FEATURE,
  SIDEBAR_REGIONAL,
  ...REGIONAL_CARDS,
  ...POLITICA_AGENDA_NOTES,
  LA_LIBERTAD_HERO,
  ...LA_LIBERTAD_CARDS,
];
