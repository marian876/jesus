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
    era: "Belén de Judea",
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
    era: "Río Jordán",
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
    era: "Galilea",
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
    era: "Camino a Jericó",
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
    era: "Betsaida",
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
    era: "Jerusalén",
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
    era: "Jerusalén y Galilea",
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
  },
  {
    id: "sembrador",
    era: "Orillas del Mar de Galilea",
    title: "Parábola del Sembrador",
    reference: "Mateo 13:1-23",
    summary:
      "La semilla de la palabra cae en distintos terrenos, mostrando cómo responde cada corazón.",
    context:
      "Sentado en una barca frente a la multitud reunida en la playa, Jesús enseñó mediante esta parábola por qué una misma palabra da fruto abundante en unos y se pierde en otros.",
    teaching:
      "No basta con escuchar la palabra; es necesario cuidarla, profundizar en ella y dejar que eche raíces en un corazón dispuesto y perseverante.",
    quote:
      "«El que tiene oídos para oír, oiga.»"
  },
  {
    id: "mostaza-levadura",
    era: "Galilea",
    title: "El Grano de Mostaza y la Levadura",
    reference: "Mateo 13:31-33",
    summary:
      "El Reino de Dios comienza pequeño e invisible, pero crece hasta transformarlo todo.",
    context:
      "Para explicar cómo actúa el Reino de los Cielos en la historia y en la vida diaria, Jesús usó dos imágenes cotidianas: la semilla más pequeña del huerto y un poco de levadura en la masa.",
    teaching:
      "Los gestos pequeños de fe, bondad y verdad tienen una fuerza transformadora inmensa cuando se siembran con constancia.",
    quote:
      "«El reino de los cielos es semejante al grano de mostaza, que un hombre tomó y sembró en su campo.»"
  },
  {
    id: "oveja-perdida",
    era: "Judea y Perea",
    title: "La Oveja Perdida y el Hijo Pródigo",
    reference: "Lucas 15:1-32",
    summary:
      "El gozo inmenso de Dios por cada persona que regresa a casa.",
    context:
      "Criticado por acercarse a recaudadores de impuestos y pecadores, Jesús respondió con tres parábolas sobre lo perdido y hallado: la oveja, la moneda y el hijo que vuelve al padre.",
    teaching:
      "Nadie está demasiado lejos para ser amado ni perdonado. Dios sale al encuentro de quien se extravía y celebra su regreso.",
    quote:
      "«Habrá más gozo en el cielo por un pecador que se arrepiente, que por noventa y nueve justos.»"
  },
  {
    id: "casa-roca",
    era: "Galilea · Sermón del Monte",
    title: "La Casa sobre la Roca",
    reference: "Mateo 7:24-27",
    summary:
      "La diferencia entre solo escuchar las palabras de Jesús y ponerlas en práctica.",
    context:
      "Al concluir el Sermón del Monte, Jesús comparó la vida de cada persona con una casa construida sobre roca firme o sobre arena frente a la llegada de las lluvias y los vientos.",
    teaching:
      "Las pruebas llegan para todos, pero quien edifica su vida obedeciendo y practicando las enseñanzas de Jesús permanece firme.",
    quote:
      "«Cualquiera, pues, que me oye estas palabras, y las hace, le compararé a un hombre prudente, que edificó su casa sobre la roca.»"
  },
  {
    id: "perdon-setenta",
    era: "Capernaúm",
    title: "El Perdón sin Límites",
    reference: "Mateo 18:21-35",
    summary:
      "La respuesta de Jesús a Pedro sobre cuántas veces debemos perdonar.",
    context:
      "Pedro preguntó si bastaba con perdonar hasta siete veces. Jesús respondió con la parábola de los dos deudores para mostrar la medida de la misericordia.",
    teaching:
      "El perdón no lleva cuentas ni se agota; quienes hemos recibido misericordia estamos llamados a perdonar de corazón.",
    quote:
      "«No te digo hasta siete, sino aun hasta setenta veces siete.»"
  },
  {
    id: "yo-soy-camino",
    era: "Jerusalén · Aposento Alto",
    title: "El Camino, la Verdad y la Vida",
    reference: "Juan 14:1-7",
    summary:
      "Palabras de consuelo y dirección para los discípulos antes de la cruz.",
    context:
      "Viendo turbados a sus discípulos ante el anuncio de su partida, Jesús les aseguró que iba a preparar lugar para ellos y que ya conocían el camino.",
    teaching:
      "En medio de la incertidumbre y el temor, la paz verdadera nace de confiar en Jesús como guía y fuente de vida.",
    quote:
      "«Yo soy el camino, y la verdad, y la vida; nadie viene al Padre, sino por mí.»"
  },
  {
    id: "vid-verdadera",
    era: "Jerusalén · Discurso de Despedida",
    title: "La Vid Verdadera y los Pámpanos",
    reference: "Juan 15:1-12",
    summary:
      "Permanecer unidos a Jesús para dar fruto que perdure.",
    context:
      "En su última noche con los suyos, Jesús usó la imagen de la vid y sus ramas para explicar cómo se sostiene la vida espiritual después de su partida.",
    teaching:
      "Una vida fecunda en amor, gozo y paz no se logra por esfuerzo aislado, sino permaneciendo unidos a Cristo y a su palabra.",
    quote:
      "«Permanezcan en mí, y yo en ustedes. Como el pámpano no puede llevar fruto por sí mismo, si no permanece en la vid, así tampoco ustedes, si no permanecen en mí.»"
  },
  {
    id: "vengan-a-mi",
    era: "Galilea",
    title: "Descanso para los Cansados",
    reference: "Mateo 11:28-30",
    summary:
      "Una invitación abierta a entregar las cargas y hallar paz en Jesús.",
    context:
      "Frente a una época marcada por exigencias religiosas pesadas y sufrimiento cotidiano, Jesús ofreció un refugio cercano a toda la gente.",
    teaching:
      "La fe en Jesús no es una carga aplastante, sino un aprendizaje de mansedumbre y humildad que trae descanso al alma.",
    quote:
      "«Vengan a mí todos los que están trabajados y cargados, y yo los haré descansar.»"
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

// Lugares bíblicos en el mapa de Tierra Santa (coordenadas sobre SVG 420x560)
const MAP_LOCATIONS = [
  {
    id: "cana",
    name: "Caná de Galilea",
    region: "Galilea",
    x: 235,
    y: 112,
    miracles: [
      "Primer milagro: convirtió el agua en vino en las bodas (Juan 2:1-11).",
      "Sanó a distancia al hijo de un oficial del rey que estaba en Capernaúm (Juan 4:46-54)."
    ],
    sayings: "«Llenen estas tinajas de agua... Sáquenlo ahora y llévenlo al maestresala.» (Juan 2:7-8)",
    relatedEventIds: []
  },
  {
    id: "nazaret",
    name: "Nazaret",
    region: "Galilea",
    x: 222,
    y: 138,
    miracles: [
      "Lugar donde creció Jesús junto a María y José (Lucas 2:39-40)."
    ],
    sayings: "En la sinagoga leyó a Isaías y dijo: «Hoy se ha cumplido esta Escritura delante de ustedes.» (Lucas 4:21)",
    relatedEventIds: ["vengan-a-mi"]
  },
  {
    id: "capernaum",
    name: "Capernaúm y Mar de Galilea",
    region: "Galilea",
    x: 282,
    y: 96,
    miracles: [
      "Calmó la tempestad en el mar (Marcos 4:35-41).",
      "Caminó sobre las aguas (Mateo 14:22-33).",
      "Sanó al paralítico bajado por el techo (Marcos 2:1-12) y a la suegra de Pedro (Mateo 8:14-15)."
    ],
    sayings: "«¡Calla, enmudece!» al viento y al mar; y «Tus pecados te son perdonados.»",
    relatedEventIds: ["sermon-monte", "sembrador", "perdon-setenta", "casa-roca"]
  },
  {
    id: "betsaida",
    name: "Betsaida",
    region: "Galilea",
    x: 312,
    y: 92,
    miracles: [
      "Multiplicación de los cinco panes y dos peces para cinco mil personas (Lucas 9:10-17, Juan 6:1-14).",
      "Sanó a un ciego tocando sus ojos (Marcos 8:22-26)."
    ],
    sayings: "«Denles ustedes de comer.» (Lucas 9:13)",
    relatedEventIds: ["panes"]
  },
  {
    id: "sicar",
    name: "Sicar (Pozo de Jacob)",
    region: "Samaria",
    x: 228,
    y: 235,
    miracles: [
      "Reveló a la mujer samaritana su vida entera y muchos en la ciudad creyeron en Él (Juan 4:1-42)."
    ],
    sayings: "«El que beba del agua que yo le daré, no tendrá sed jamás.» (Juan 4:14)",
    relatedEventIds: []
  },
  {
    id: "jerico",
    name: "Jericó y Río Jordán",
    region: "Judea / Valle del Jordán",
    x: 284,
    y: 345,
    miracles: [
      "Sanó al ciego Bartimeo a la salida de Jericó (Marcos 10:46-52).",
      "En el Jordán fue bautizado por Juan y se abrió el cielo (Mateo 3:13-17)."
    ],
    sayings: "«Tu fe te ha salvado» a Bartimeo; y en casa de Zaqueo: «Hoy ha venido la salvación a esta casa.» (Lucas 19:9)",
    relatedEventIds: ["jordan", "buen-samaritano"]
  },
  {
    id: "jerusalen",
    name: "Jerusalén",
    region: "Judea",
    x: 235,
    y: 375,
    miracles: [
      "Sanó al paralítico en el estanque de Betesda (Juan 5:1-9).",
      "Dio vista al ciego de nacimiento en el estanque de Siloé (Juan 9:1-7).",
      "Su Resurrección al tercer día (Lucas 24)."
    ],
    sayings: "«Un mandamiento nuevo les doy: que se amen los unos a los otros» y «Yo soy el camino, y la verdad, y la vida.»",
    relatedEventIds: ["ultima-cena", "yo-soy-camino", "vid-verdadera", "resurreccion"]
  },
  {
    id: "belen",
    name: "Belén de Judea",
    region: "Judea",
    x: 226,
    y: 405,
    miracles: [
      "Nacimiento de Jesús anunciado por ángeles a los pastores (Lucas 2:1-20)."
    ],
    sayings: "«¡Gloria a Dios en las alturas, y en la tierra paz, buena voluntad para con los hombres!» (Lucas 2:14)",
    relatedEventIds: ["belen"]
  }
];
