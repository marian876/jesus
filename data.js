// Códigos válidos que vienen con cada figura
const VALID_MINI_JESUS_CODES = [
  "JESUS-2026-001",
  "JESUS-2026-002",
  "JESUS-2026-003",
  "PAZ-777",
  "LUZ-333",
  "FE-2026",
  "AMOR-101"
];

// Recorrido ilustrado por los Evangelios, contado con ternura para niños pequeños
// (siempre fiel a lo que relata la Biblia)
const HISTORICAL_EVENTS = [
  {
    id: "belen",
    era: "Belén de Judea",
    emoji: "⭐",
    color: "lavender",
    image: "images/belen.jpg",
    imageAlt: "El niño Jesús durmiendo en un pesebre bajo una estrella brillante en Belén",
    title: "El Nacimiento de Jesús",
    reference: "Lucas 2:1-20",
    summary:
      "Una noche llena de estrellas, Jesús nació chiquito y rodeado de amor en Belén.",
    context:
      "María y José viajaron al pueblo de Belén. Como no había lugar en la posada, el bebé Jesús nació en un lugar humilde y calentito, y su cunita fue un pesebre con paja suave. ¡En el cielo brilló un anuncio hermoso y unos ángeles cantaron llenos de alegría a los pastores para que fueran a conocerlo!",
    teaching:
      "Jesús nació chiquito y sencillo porque vino para estar cerca de todos y llenarnos de paz.",
    quote:
      "«Hoy les ha nacido en la ciudad de David un Salvador, que es Cristo el Señor.»",
    momQuestion:
      "Si hubieras estado en Belén, ¿qué canción o abrazo le habrías regalado al bebé Jesús?",
    prayer:
      "Gracias, Jesús, por venir al mundo con tanto amor y cuidar de mi familia."
  },
  {
    id: "jordan",
    era: "Río Jordán",
    emoji: "🕊️",
    color: "sky",
    image: "images/jordan.jpg",
    imageAlt: "Jesús en el río Jordán con una paloma blanca y rayos de sol",
    title: "El Bautismo en el Río Jordán",
    reference: "Mateo 3:13-17",
    summary:
      "Una paloma blanca bajó del cielo y se oyó una voz muy amorosa.",
    context:
      "Cuando Jesús ya era grande, fue al agua fresquita del río Jordán donde estaba su amigo Juan el Bautista. Jesús le pidió que lo bautizara. Cuando salió del agua, el cielo se abrió, una paloma blanca bajó suavemente hacia Él y la voz de Dios dijo cuánto lo amaba.",
    teaching:
      "Dios es un Papá muy bueno que se pone muy feliz cuando hacemos el bien y nos ama muchísimo.",
    quote:
      "«Este es mi Hijo amado, en quien tengo complacencia.»",
    momQuestion:
      "¿Cómo te sientes cuando mamá o papá te dicen que te aman mucho?",
    prayer:
      "Papito Dios, gracias porque me quieres tal como soy."
  },
  {
    id: "sermon-monte",
    era: "Galilea",
    emoji: "🌼",
    color: "meadow",
    image: "images/sermon-monte.jpg",
    imageAlt: "Jesús enseñando en una colina con flores a familias y niños sonrientes",
    title: "Las Palabras Bonitas en la Montaña",
    reference: "Mateo 5:1-12",
    summary:
      "Jesús se sentó en el pastito verde para contarles a todos cómo ser muy felices.",
    context:
      "Un día, muchas mamás, papás, abuelos y niños subieron a una colina verde junto al mar de Galilea. Jesús se sentó allí, rodeado de flores, y les regaló palabras llenas de dulzura: les dijo que son muy felices los que son amables, los que cuidan a los demás y los que ayudan a hacer las paces.",
    teaching:
      "El corazón está contento cuando somos buenos, dulces y buscamos la paz con todos.",
    quote:
      "«Bienaventurados los pacificadores, porque ellos serán llamados hijos de Dios.»",
    momQuestion:
      "¿Qué cosa linda podemos hacer hoy para traer paz y sonrisas a nuestra casa?",
    prayer:
      "Jesús, ayúdame a tener un corazón bueno, tranquilo y cariñoso."
  },
  {
    id: "buen-samaritano",
    era: "Camino a Jericó",
    emoji: "💛",
    color: "peach",
    image: "images/buen-samaritano.jpg",
    imageAlt: "El buen samaritano ayudando con ternura a un viajero cansado en el camino",
    title: "El Buen Samaritano",
    reference: "Lucas 10:25-37",
    summary:
      "Un cuento de Jesús sobre un amigo muy bueno que se detuvo a ayudar.",
    context:
      "Alguien le preguntó a Jesús: «¿Quién es mi prójimo?». Entonces Jesús contó una historia: un señor se lastimó en el camino y dos personas pasaron de largo sin ayudarlo. Pero después pasó un samaritano, lo miró con muchísimo cariño, curó sus lastimaduras, le dio agüita y lo llevó en su burrito a descansar en un lugar seguro.",
    teaching:
      "Amar al prójimo es ayudar con cariño a cualquier persona que nos necesite, sin importar si la conocemos o no.",
    quote:
      "«Ve, y haz tú lo mismo.»",
    momQuestion:
      "Cuando un amiguito se cae o está triste, ¿cómo podemos ayudarlo como el buen samaritano?",
    prayer:
      "Jesús, enséñame a ayudar siempre con mucho cariño a quien lo necesite."
  },
  {
    id: "panes",
    era: "Betsaida",
    emoji: "🍞",
    color: "gold",
    image: "images/panes.jpg",
    imageAlt: "Un niño compartiendo cinco panes y dos peces con Jesús en el campo",
    title: "Cinco Panes y Dos Peces",
    reference: "Juan 6:1-14",
    summary:
      "Un niño compartió su merienda y Jesús hizo un milagro maravilloso para todos.",
    context:
      "Muchísima gente había caminado para escuchar a Jesús y ya tenían hambre. Un niño muy generoso tenía cinco panecitos y dos peces, ¡y quiso compartirlos! Jesús los tomó, dio gracias a Dios y empezó a repartir. ¡Alcanzó para todas las familias y hasta sobró comida!",
    teaching:
      "Cuando compartimos lo poquito que tenemos con amor, Jesús lo hace muy grande y alcanza para todos.",
    quote:
      "«Denles ustedes de comer.»",
    momQuestion:
      "¿Qué juguete o merienda te gusta compartir con las personas que quieres?",
    prayer:
      "Gracias, Jesús, por la comida y por enseñarme la alegría de compartir."
  },
  {
    id: "ultima-cena",
    era: "Jerusalén",
    emoji: "🥖",
    color: "peach",
    image: "images/ultima-cena.jpg",
    imageAlt: "Jesús compartiendo la cena con sus amigos en una mesa iluminada con amor",
    title: "La Cena con sus Amigos",
    reference: "Juan 13:1-17, 34-35",
    summary:
      "Jesús cenó con sus discípulos, les sirvió con humildad y les dejó su regla más linda: amar.",
    context:
      "En una casita de Jerusalén, Jesús preparó una cena muy especial con sus doce amigos. Como los quería tanto, tomó agua y una toalla suave y lavó los pies de cada uno con humildad. Después partió el pan y les dijo que se amaran siempre unos a otros como Él los amaba.",
    teaching:
      "Los mejores amigos de Jesús se quieren mucho y ayudan con humildad en casa.",
    quote:
      "«Un mandamiento nuevo les doy: que se amen los unos a los otros; como yo los he amado.»",
    momQuestion:
      "¿A quién le podemos decir «te quiero mucho» hoy y ayudarle con algo pequeñito?",
    prayer:
      "Jesús, que en nuestra casa siempre nos amemos mucho los unos a los otros."
  },
  {
    id: "resurreccion",
    era: "Jerusalén y Galilea",
    emoji: "🌅",
    color: "gold",
    image: "images/resurreccion.svg",
    imageAlt: "Jesús caminando alegre bajo un amanecer dorado lleno de flores y mariposas",
    title: "Jesús Vive y Camina Contigo",
    reference: "Lucas 24:1-35",
    summary:
      "Una mañana llena de sol, Jesús volvió a la vida y caminó junto a sus amigos.",
    context:
      "El domingo bien temprano, cuando salió el sol, unas mujeres fueron a visitar el jardín donde habían dejado a Jesús, ¡y encontraron la tumba vacía porque Jesús estaba vivo! Ese mismo día, dos amigos caminaban tristes hacia Emaús, y Jesús se acercó para caminar a su lado y llenar sus corazones de alegría.",
    teaching:
      "¡Jesús está vivo y siempre camina cerquita de nosotros, incluso cuando nos sentimos tristes!",
    quote:
      "«¿No ardía nuestro corazón dentro de nosotros mientras nos hablaba en el camino?»",
    momQuestion:
      "¿Qué te pone más feliz cuando te sientes un poquito triste y alguien te acompaña?",
    prayer:
      "Gracias, Jesús, porque estás vivo y caminas siempre a mi lado."
  },
  {
    id: "sembrador",
    era: "Orillas del Mar de Galilea",
    emoji: "🌱",
    color: "meadow",
    image: "images/sembrador.svg",
    imageAlt: "Un sembrador arrojando semillitas en tierra fértil con brotes verdes y mariposas",
    title: "La Parábola del Sembrador",
    reference: "Mateo 13:1-23",
    summary:
      "Las palabras de Jesús son como semillitas que crecen bonitas en un corazón bueno.",
    context:
      "Subido en una barquita junto al agua, Jesús contó la historia de un sembrador que tiraba semillitas. Algunas cayeron en el camino o entre piedras y no crecieron, pero las que cayeron en tierra suavecita y buena echaron raíces, crecieron fuertes y dieron muchísimos frutos.",
    teaching:
      "Cuando escuchamos las palabras de Jesús y las guardamos con cariño, nuestro corazón florece como una plantita.",
    quote:
      "«El que tiene oídos para oír, oiga.»",
    momQuestion:
      "¿Qué necesitan las plantitas para crecer? ¿Y qué necesita nuestro corazón para ser bueno?",
    prayer:
      "Jesús, cuida las semillitas de amor que guardo en mi corazón."
  },
  {
    id: "mostaza-levadura",
    era: "Galilea",
    emoji: "🌳",
    color: "meadow",
    image: "images/mostaza-levadura.svg",
    imageAlt: "Un gran árbol de mostaza verde lleno de pajaritos y una niña mirando una semilla chiquita",
    title: "La Semillita de Mostaza",
    reference: "Mateo 13:31-33",
    summary:
      "Una semilla chiquitita crece hasta volverse un árbol grandote para los pajaritos.",
    context:
      "Jesús tomó el ejemplo de la semilla de mostaza, ¡que es chiquitita como un puntito! Pero cuando alguien la siembra y la cuida, crece y crece hasta convertirse en un árbol lleno de ramas donde los pajaritos pueden descansar y hacer sus nidos. También contó cómo un poquito de levadura hace crecer todo el pan.",
    teaching:
      "Aunque seas chiquita, cada cosa buena que haces con amor es muy grande e importante.",
    quote:
      "«El reino de los cielos es semejante al grano de mostaza, que un hombre tomó y sembró en su campo.»",
    momQuestion:
      "¿Puedes mostrar con tus deditos cuán chiquitita es una semilla? ¡Mira qué grande crece el amor!",
    prayer:
      "Gracias, Jesús, porque aunque soy pequeñita puedo hacer cosas llenas de amor."
  },
  {
    id: "oveja-perdida",
    era: "Judea y Perea",
    emoji: "🐑",
    color: "sky",
    image: "images/oveja-perdida.svg",
    imageAlt: "Jesús el Buen Pastor cargando con ternura una ovejita blanca sobre sus hombros",
    title: "La Ovejita Perdida",
    reference: "Lucas 15:1-7",
    summary:
      "El buen pastor deja todo para buscar a su ovejita chiquita y abrazarla feliz.",
    context:
      "Jesús contó la historia de un pastor que tenía cien ovejas. ¡Un día una se perdió! El pastor dejó a las noventa y nueve en un lugar seguro y fue a buscarla por los cerros hasta encontrarla. Cuando la halló, se puso tan feliz que la cargó sobre sus hombros y celebró con sus amigos.",
    teaching:
      "Tú eres tan especial para Dios que Él siempre te cuida, te busca y se alegra muchísimo por ti.",
    quote:
      "«Alégrense conmigo, porque he encontrado mi oveja que se había perdido.»",
    momQuestion:
      "¿Cómo hace una ovejita contenta cuando el pastor la carga en sus hombros?",
    prayer:
      "Jesús, mi Buen Pastor, gracias por cuidarme siempre y nunca soltarme."
  },
  {
    id: "casa-roca",
    era: "Galilea · Sermón del Monte",
    emoji: "🏡",
    color: "peach",
    image: "images/casa-roca.svg",
    imageAlt: "Una casita acogedora construida firmemente sobre una gran roca junto a flores",
    title: "La Casita sobre la Roca",
    reference: "Mateo 7:24-27",
    summary:
      "Cuando escuchamos a Jesús y hacemos el bien, nuestra vida es firme como una roca.",
    context:
      "Jesús contó sobre dos señores que construyeron su casita. Uno la hizo sobre la arenita blanda, y cuando vino la lluvia y el viento fuerte, ¡pum!, la casa se movió toda. Pero el otro hombre prudente la construyó sobre una roca grandota y firme, ¡y su casita no se cayó nunca!",
    teaching:
      "Obedecer las palabras buenas de Jesús hace que nuestra familia sea fuerte como una casa sobre la roca.",
    quote:
      "«Cualquiera, pues, que me oye estas palabras, y las hace, le compararé a un hombre prudente, que edificó su casa sobre la roca.»",
    momQuestion:
      "¿Dónde es mejor construir una casita: en la arena que se mueve o en la roca durita?",
    prayer:
      "Jesús, ayúdame a escuchar tus palabras bonitas y ponerlas en práctica."
  },
  {
    id: "perdon-setenta",
    era: "Capernaúm",
    emoji: "🤗",
    color: "lavender",
    image: "images/perdon-setenta.svg",
    imageAlt: "Dos niños dándose un abrazo dulce para perdonarse en un jardín soleado",
    title: "Perdonar Muchas Veces",
    reference: "Mateo 18:21-22",
    summary:
      "Pedro preguntó cuántas veces hay que perdonar, y Jesús respondió: ¡muchísimas!",
    context:
      "Un día, Pedro le preguntó a Jesús: «Si mi hermano se equivoca, ¿lo perdono hasta siete veces?». Jesús sonrió y le explicó que perdonar de verdad es hacerlo siempre, ¡setenta veces siete!, tantas veces que ni hace falta llevar la cuenta.",
    teaching:
      "Perdonar y pedir perdón con un abrazo hace que nuestro corazón vuelva a estar en paz.",
    quote:
      "«No te digo hasta siete, sino aun hasta setenta veces siete.»",
    momQuestion:
      "Cuando alguien se equivoca y pide perdón, ¿qué podemos regalarle para hacer las paces?",
    prayer:
      "Jesús, ayúdame a decir «perdón» cuando me equivoco y a abrazar a quien amo."
  },
  {
    id: "yo-soy-camino",
    era: "Jerusalén",
    emoji: "☀️",
    color: "gold",
    image: "images/yo-soy-camino.svg",
    imageAlt: "Un camino soleado entre colinas verdes con flores que lleva hacia una luz cálida",
    title: "Jesús es Nuestro Camino",
    reference: "Juan 14:1-6",
    summary:
      "Jesús les dijo a sus amigos que no tuvieran miedo porque Él siempre los guía.",
    context:
      "Cuando sus amigos se pusieron un poquito preocupados porque Jesús iba a volver con Papá Dios, Jesús les habló con voz dulce: les dijo que no estuvieran tristes ni tuvieran miedo, porque Él iba a preparar un lugar precioso en el cielo y Él mismo es el camino seguro.",
    teaching:
      "Nunca tienes que tener miedo porque Jesús te lleva de la mano y alumbra tu camino.",
    quote:
      "«Yo soy el camino, y la verdad, y la vida.»",
    momQuestion:
      "¿A ti te gusta caminar tomada de la mano de mamá? ¡Así nos lleva Jesús!",
    prayer:
      "Jesús, guía mis pasitos hoy y todos los días con tu luz."
  },
  {
    id: "vid-verdadera",
    era: "Jerusalén",
    emoji: "🍇",
    color: "lavender",
    image: "images/vid-verdadera.jpg",
    imageAlt: "Una parra frondosa con racimos de uvas dulces y hojitas verdes bajo el sol",
    title: "La Parra y las Uvas Dulces",
    reference: "Juan 15:1-12",
    summary:
      "Así como las ramitas necesitan la planta, nosotros crecemos felices cerquita de Jesús.",
    context:
      "Jesús les mostró a sus amigos una planta de uvas. Les explicó que Él es la parra fuerte y nosotros somos las ramitas: cuando las ramitas siguen unidas a la planta, se llenan de hojitas verdes y dan uvas dulces y ricas.",
    teaching:
      "Cuando nos quedamos cerquita de Jesús, nuestro corazón da frutos lindos: amor, alegría y amabilidad.",
    quote:
      "«Permanezcan en mí, y yo en ustedes.»",
    momQuestion:
      "¿Qué fruta dulce te gusta más? ¿Cómo podemos darle dulzura a nuestra familia hoy?",
    prayer:
      "Jesús, quiero estar siempre cerquita de ti para dar mucho amor."
  },
  {
    id: "vengan-a-mi",
    era: "Galilea",
    emoji: "☁️",
    color: "sky",
    image: "images/vengan-a-mi.svg",
    imageAlt: "Jesús recibiendo con los brazos abiertos a niños pequeños en un prado lleno de flores",
    title: "Descanso en los Brazos de Jesús",
    reference: "Mateo 11:28-30",
    summary:
      "Jesús invita a todos los cansados a acercarse a Él para descansar en paz.",
    context:
      "Muchas personas se sentían muy cansadas y preocupadas. Entonces Jesús les hizo una invitación súper dulce y abierta: les dijo que podían venir a Él para dejar sus cargas y aprender de su corazón manso y humilde.",
    teaching:
      "Cuando estás cansada, enojada o chiquitita frente a algo grande, puedes descansar en el amor de Jesús.",
    quote:
      "«Vengan a mí todos los que están trabajados y cargados, y yo los haré descansar.»",
    momQuestion:
      "¿Cerramos los ojos un segundito y respiramos suave para descansar como en los brazos de Jesús?",
    prayer:
      "Jesús, gracias por darme descanso, calma y dulces sueños."
  }
];

// Reflexiones iniciales de ejemplo para el grupo familiar
const INITIAL_GROUP_REFLECTIONS = [
  {
    id: "seed-1",
    eventId: "oveja-perdida",
    author: "Tía Mari",
    groupCode: "GRUPO-FE-2026",
    visibility: "group",
    text: "Le encantó contar las ovejitas y dijo que Jesús siempre busca a la que se esconde.",
    createdAt: "2026-12-16T18:30:00.000Z"
  },
  {
    id: "seed-2",
    eventId: "panes",
    author: "Mamá",
    groupCode: "GRUPO-FE-2026",
    visibility: "group",
    text: "Después de leerlo, quiso compartir sus galletitas con toda la familia.",
    createdAt: "2026-12-17T09:15:00.000Z"
  }
];

// Lugares bíblicos en el mapa ilustrado de Tierra Santa (coordenadas sobre SVG 420x560)
const MAP_LOCATIONS = [
  {
    id: "cana",
    name: "Caná",
    region: "Galilea",
    emoji: "🍇",
    x: 215,
    y: 120,
    labelX: 199,
    labelY: 124,
    labelAnchor: "end",
    miracles: [
      "Primer milagro de Jesús: en una fiesta de bodas convirtió el agua en vino riquísimo (Juan 2:1-11).",
      "Sanó al hijito enfermo de un papá que le pidió ayuda con mucha fe (Juan 4:46-54)."
    ],
    sayings: "«Llenen estas tinajas de agua.» (Juan 2:7)",
    relatedEventIds: []
  },
  {
    id: "nazaret",
    name: "Nazaret",
    region: "Galilea",
    emoji: "🏡",
    x: 205,
    y: 158,
    labelX: 189,
    labelY: 162,
    labelAnchor: "end",
    miracles: [
      "Aquí creció Jesús de niño, jugando y ayudando a María y a José (Lucas 2:39-40)."
    ],
    sayings: "En la sinagoga leyó las Escrituras y dijo: «Hoy se ha cumplido esta Escritura delante de ustedes.» (Lucas 4:21)",
    relatedEventIds: ["vengan-a-mi"]
  },
  {
    id: "capernaum",
    name: "Capernaúm",
    region: "Galilea · Mar de Galilea",
    emoji: "⛵",
    x: 274,
    y: 92,
    labelX: 258,
    labelY: 88,
    labelAnchor: "end",
    miracles: [
      "Calmó una tormenta muy fuerte en el mar diciendo al viento que se detuviera (Marcos 4:35-41).",
      "Caminó despacito sobre el agua del mar (Mateo 14:22-33).",
      "Sanó a un señor paralítico que sus amigos bajaron por el techo (Marcos 2:1-12)."
    ],
    sayings: "«¡Calla, enmudece!» (Marcos 4:39)",
    relatedEventIds: ["sermon-monte", "sembrador", "perdon-setenta", "casa-roca"]
  },
  {
    id: "betsaida",
    name: "Betsaida",
    region: "Galilea",
    emoji: "🍞",
    x: 318,
    y: 96,
    labelX: 332,
    labelY: 96,
    labelAnchor: "start",
    miracles: [
      "Multiplicó cinco panes y dos peces para alimentar a todas las familias (Lucas 9:10-17, Juan 6:1-14).",
      "Sanó los ojitos de un hombre ciego (Marcos 8:22-26)."
    ],
    sayings: "«Denles ustedes de comer.» (Lucas 9:13)",
    relatedEventIds: ["panes"]
  },
  {
    id: "sicar",
    name: "Sicar",
    region: "Samaria",
    emoji: "💧",
    x: 222,
    y: 238,
    labelX: 206,
    labelY: 242,
    labelAnchor: "end",
    miracles: [
      "Junto al pozo, Jesús conversó con cariño con una mujer samaritana y todo su pueblo creyó en Él (Juan 4:1-42)."
    ],
    sayings: "«El que beba del agua que yo le daré, no tendrá sed jamás.» (Juan 4:14)",
    relatedEventIds: []
  },
  {
    id: "jerico",
    name: "Jericó y Jordán",
    region: "Judea · Río Jordán",
    emoji: "🕊️",
    x: 280,
    y: 336,
    labelX: 264,
    labelY: 330,
    labelAnchor: "end",
    miracles: [
      "En el río Jordán fue bautizado Jesús y bajó una paloma blanca (Mateo 3:13-17).",
      "En Jericó sanó al ciego Bartimeo y visitó la casa de Zaqueo (Marcos 10:46-52, Lucas 19:1-10)."
    ],
    sayings: "«Tu fe te ha salvado.» (Marcos 10:52)",
    relatedEventIds: ["jordan", "buen-samaritano"]
  },
  {
    id: "jerusalen",
    name: "Jerusalén",
    region: "Judea",
    emoji: "🌅",
    x: 224,
    y: 374,
    labelX: 208,
    labelY: 378,
    labelAnchor: "end",
    miracles: [
      "Sanó a un hombre en el estanque de Betesda (Juan 5:1-9).",
      "Le dio vista a un hombre ciego en el estanque de Siloé (Juan 9:1-7).",
      "¡Resucitó lleno de vida y alegría! (Lucas 24)."
    ],
    sayings: "«Un mandamiento nuevo les doy: que se amen los unos a los otros.» (Juan 13:34)",
    relatedEventIds: ["ultima-cena", "yo-soy-camino", "vid-verdadera", "resurreccion"]
  },
  {
    id: "belen",
    name: "Belén",
    region: "Judea",
    emoji: "⭐",
    x: 220,
    y: 416,
    labelX: 204,
    labelY: 420,
    labelAnchor: "end",
    miracles: [
      "¡Aquí nació el bebé Jesús en un pesebre! Los ángeles cantaron de alegría en el cielo (Lucas 2:1-20)."
    ],
    sayings: "«¡Gloria a Dios en las alturas, y en la tierra paz, buena voluntad para con los hombres!» (Lucas 2:14)",
    relatedEventIds: ["belen"]
  }
];
