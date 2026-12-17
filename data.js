// Códigos válidos que vienen con cada figura Mini Jesús
const VALID_MINI_JESUS_CODES = [
  "JESUS-2026-001",
  "JESUS-2026-002",
  "JESUS-2026-003",
  "PAZ-777",
  "LUZ-333",
  "FE-2026",
  "AMOR-101"
];

// Recorrido histórico por eventos y enseñanzas de Jesús
const HISTORICAL_EVENTS = [
  {
    id: "belen",
    era: "Año ~4 a.C. · Belén de Judea",
    title: "El Nacimiento en Belén",
    reference: "Lucas 2:1-20",
    summary:
      "La llegada al mundo en un humilde pesebre, anunciada primero a los pastores.",
    context:
      "En tiempos del emperador César Augusto, María y José viajaron a Belén para el censo. Lejos de los palacios, Jesús nació en un lugar sencillo, rodeado de animales y visitado por pastores.",
    teaching:
      "La grandeza verdadera no reside en el poder ni en las riquezas, sino en la humildad, la cercanía con los más sencillos y el amor que se hace presente.",
    quote:
      "«Hoy les ha nacido en la ciudad de David un Salvador, que es Cristo el Señor.»"
  },
  {
    id: "jordan",
    era: "Año ~27 d.C. · Río Jordán",
    title: "El Bautismo en el Jordán",
    reference: "Mateo 3:13-17",
    summary:
      "El inicio de su ministerio público y el llamado a la renovación interior.",
    context:
      "Jesús acudió al río Jordán donde Juan el Bautista predicaba el arrepentimiento. Al salir del agua, comenzó formalmente su camino de enseñanza y servicio.",
    teaching:
      "Antes de transformar el mundo, Jesús nos muestra el valor de la humildad, de dar un paso consciente hacia una vida nueva y de escuchar la voz interior que nos afirma.",
    quote:
      "«Este es mi Hijo amado, en quien tengo complacencia.»"
  },
  {
    id: "sermon-monte",
    era: "Año ~28 d.C. · Galilea",
    title: "El Sermón del Monte y las Bienaventuranzas",
    reference: "Mateo 5:1-12",
    summary:
      "El corazón ético y espiritual de las enseñanzas de Jesús sobre la dicha verdadera.",
    context:
      "Frente a una multitud en la ladera de una colina junto al mar de Galilea, Jesús proclamó un mensaje que invertía los valores de su época: dichosos los humildes, los que buscan la paz y los misericordiosos.",
    teaching:
      "La felicidad profunda nace de un corazón limpio, compasivo y pacificador, capaz de amar incluso en medio de la dificultad.",
    quote:
      "«Bienaventurados los pacificadores, porque ellos serán llamados hijos de Dios.»"
  },
  {
    id: "buen-samaritano",
    era: "Año ~29 d.C. · Camino a Jericó",
    title: "Parábola del Buen Samaritano",
    reference: "Lucas 10:25-37",
    summary:
      "Una enseñanza radical sobre quién es nuestro prójimo y el amor sin fronteras.",
    context:
      "Ante la pregunta de un maestro de la ley sobre quién era su prójimo, Jesús contó la historia de un viajero herido que fue ignorado por líderes religiosos y auxiliado por un samaritano extranjero.",
    teaching:
      "El amor al prójimo no entiende de etiquetas, fronteras ni prejuicios; se demuestra con acciones concretas de compasión hacia quien nos necesita.",
    quote:
      "«Ve, y haz tú lo mismo.»"
  },
  {
    id: "panes",
    era: "Año ~29 d.C. · Betsaida",
    title: "La Multiplicación de los Panes",
    reference: "Juan 6:1-14",
    summary:
      "Cuando lo poco que compartimos con fe se multiplica para todos.",
    context:
      "Una gran multitud seguía a Jesús en un lugar apartado. Con apenas cinco panes de cebada y dos peces ofrecidos por un joven, todos comieron hasta quedar satisfechos.",
    teaching:
      "Nunca subestimes lo poco que tienes para dar. Cuando compartimos con generosidad lo que somos y tenemos, alcanza y sobra para todos.",
    quote:
      "«Denles ustedes de comer.»"
  },
  {
    id: "ultima-cena",
    era: "Año ~30 d.C. · Jerusalén",
    title: "La Última Cena y el Mandamiento Nuevo",
    reference: "Juan 13:1-17, 34-35",
    summary:
      "El servicio humilde del lavado de pies y el legado del amor mutuo.",
    context:
      "En la víspera de su pasión, reunido con sus discípulos en el aposento alto, Jesús se ciñó una toalla y lavó los pies de cada uno, dándoles un ejemplo inolvidable.",
    teaching:
      "El verdadero liderazgo es el servicio. Amar como Jesús amó es la señal más auténtica de quienes siguen su camino.",
    quote:
      "«Un mandamiento nuevo les doy: que se amen los unos a los otros; como yo los he amado.»"
  },
  {
    id: "resurreccion",
    era: "Año ~30 d.C. · Jerusalén y Galilea",
    title: "Resurrección y Camino de Esperanza",
    reference: "Lucas 24:1-35",
    summary:
      "La victoria de la vida sobre la desesperanza y el encuentro en el camino.",
    context:
      "Tras la oscuridad del viernes, el primer día de la semana trajo la noticia de la tumba vacía. En el camino a Emaús, Jesús caminó junto a dos discípulos tristes hasta que sus corazones volvieron a arder.",
    teaching:
      "Ninguna pérdida o tristeza tiene la última palabra. La esperanza renace cuando caminamos acompañados y compartimos el pan en comunidad.",
    quote:
      "«¿No ardía nuestro corazón dentro de nosotros mientras nos hablaba en el camino?»"
  }
];

// Reflexiones iniciales de ejemplo para el grupo por defecto
const INITIAL_GROUP_REFLECTIONS = [
  {
    id: "seed-1",
    eventId: "sermon-monte",
    author: "María Eugenia",
    groupCode: "GRUPO-FE-2026",
    visibility: "group",
    text: "Me encantó recordar que ser pacificador es una decisión diaria en casa y en el trabajo.",
    createdAt: "2026-12-16T18:30:00.000Z"
  },
  {
    id: "seed-2",
    eventId: "buen-samaritano",
    author: "Lucas M.",
    groupCode: "GRUPO-FE-2026",
    visibility: "group",
    text: "Esta lectura me invita a estar más atento a las personas que pasan desapercibidas a mi alrededor.",
    createdAt: "2026-12-17T09:15:00.000Z"
  }
];
