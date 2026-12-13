export interface ClipIdiomItem {
  id: string;
  expression: string;
  clipRef: string;
  translationRu: string;
  nuanceRu: string;
  exampleEs: string;
}

export interface IdiomQuizItem {
  id: number;
  sentence: string;
  options: readonly string[];
  correct: string;
  explanationRu: string;
}

export interface ClipMatchWord {
  word: string;
  definitionId: string;
}

export interface ClipMatchDefinition {
  id: string;
  text: string;
}

export interface TranslationExerciseItem {
  id: string;
  direction: 'ru-to-es' | 'es-to-ru';
  source: string;
  hintEs?: string;
  modelTranslation: string;
  optionsRu?: readonly string[];
  correctOptionRu?: string;
  audioEs: string;
}

export interface ListeningQuestion {
  id: string;
  question: string;
  options: readonly string[];
  correct: string;
}

export interface ListeningTaskItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  audioScript: string;
  questions: readonly ListeningQuestion[];
}

export const CLIP_IDIOMS: readonly ClipIdiomItem[] = [
  {
    id: 'id-1',
    expression: 'darse cuenta de (que)',
    clipRef: 'Escena 01',
    translationRu: 'осознавать, замечать, понимать',
    nuanceRu: 'Всегда используется с предлогом de перед существительным или придаточным (que).',
    exampleEs: 'En el juicio, Hache se da cuenta de que no quiere ser como nadie de su alrededor.',
  },
  {
    id: 'id-2',
    expression: 'jugársela (te la juegas)',
    clipRef: 'Escena 01',
    translationRu: 'сильно рисковать, ходить по краю',
    nuanceRu: 'Разговорное выражение уровня B1–B2: ставить на кон свободу, работу или безопасность.',
    exampleEs: 'Si vuelves a meterte en una pelea, te la juegas y puedes acabar en prisión.',
  },
  {
    id: 'id-3',
    expression: 'salir a toda hostia',
    clipRef: 'Escena 01',
    translationRu: 'вылететь пулей, рвануть на полной скорости',
    nuanceRu: 'Экспрессивный разговорный испанский (Испания); нейтральный аналог — salir corriendo / a toda velocidad.',
    exampleEs: 'Al terminar la sesión, Hache solo quiere salir a toda hostia del tribunal.',
  },
  {
    id: 'id-4',
    expression: 'no tener nada que ver',
    clipRef: 'Escena 03',
    translationRu: 'не иметь никакого отношения',
    nuanceRu: 'Очень частотное выражение в спорах: «¿Y eso qué tiene que ver?» — «А при чём тут это?».',
    exampleEs: 'Que os hayáis visto dos veces no tiene nada que ver con ser pareja.',
  },
  {
    id: 'id-5',
    expression: 'fiarse de alguien',
    clipRef: 'Escena 03',
    translationRu: 'доверять кому-то, полагаться на кого-то',
    nuanceRu: 'Возвратный глагол с предлогом de: «no me fío de sus amigos» (я не доверяю его друзьям).',
    exampleEs: 'La amiga de Mara le dice que no se puede fiar de chicos con esas pintas.',
  },
  {
    id: 'id-6',
    expression: 'echar (años) a alguien',
    clipRef: 'Escena 04',
    translationRu: 'давать (сколько-то лет) на вид',
    nuanceRu: 'Идиоматическое значение глагола echar: «¿Cuántos años me echas?» — «Сколько лет ты мне дашь?».',
    exampleEs: 'Daniela se maquilla antes de salir y pregunta cuántos años le echan.',
  },
  {
    id: 'id-7',
    expression: 'a este paso',
    clipRef: 'Escena 04',
    translationRu: 'такими темпами, если так пойдёт и дальше',
    nuanceRu: 'Часто используется с будущим временем (ir a + infinitivo) для выражения недовольства или тревоги.',
    exampleEs: 'A este paso, Pollo no va a sacar nunca su moto del taller.',
  },
  {
    id: 'id-8',
    expression: 'estar a punto de + infinitivo',
    clipRef: 'Escena 04',
    translationRu: 'быть на грани, вот-вот что-то сделать',
    nuanceRu: 'Классическая перифраза B1 для действия, которое случится совсем скоро.',
    exampleEs: 'Daniela todavía tiene quince años, pero está a punto de cumplir dieciséis.',
  },
  {
    id: 'id-9',
    expression: 'pasar de algo / alguien',
    clipRef: 'Escena 05',
    translationRu: 'забить на что-то, не хотеть иметь дело',
    nuanceRu: 'Живой молодёжный испанский (Испания): «Paso de fiestas de pijos» — «Не пойду я на эти мажорские тусовки».',
    exampleEs: 'Al principio Hache dice que pasa de ir a una fiesta privada en la zona alta.',
  },
  {
    id: 'id-10',
    expression: 'adelantarse a alguien / ir por la vida',
    clipRef: 'Escena 07',
    translationRu: 'опередить кого-то / идти по жизни',
    nuanceRu: '«Se me ha adelantado» — «он меня опередил»; «no se puede ir por la vida así» — «так по жизни нельзя».',
    exampleEs: 'Katina quiere coger su bolso, pero Pollo se le ha adelantado y le quita el billete.',
  },
  {
    id: 'id-11',
    expression: 'media neurona (tener media neurona)',
    clipRef: 'Escena 07',
    translationRu: 'пол-извилины (о том, кто ведёт себя глупо или недалёко)',
    nuanceRu: 'Ироничное разговорное выражение в Испании: так поддевают человека, который говорит глупости или не понимает тонкой шутки.',
    exampleEs: 'Katina se burla de Pollo diciendo que no entenderá sus chistes porque tiene media neurona.',
  },
];

export const IDIOM_QUIZ: readonly IdiomQuizItem[] = [
  {
    id: 1,
    sentence: 'Si no estudias para la selectividad, ______ no entrar en la universidad.',
    options: ['te la juegas a', 'pasas de', 'te echas'],
    correct: 'te la juegas a',
    explanationRu: '«Jugársela» означает «рисковать, ставить всё на карту» — именно это подходит по смыслу.',
  },
  {
    id: 2,
    sentence: 'No me apetece discutir más por tonterías; hoy ______ problemas.',
    options: ['me adelanto a', 'paso de', 'me doy cuenta'],
    correct: 'paso de',
    explanationRu: '«Pasar de algo» — разговорное «забить на что-то, не связываться с чем-то».',
  },
  {
    id: 3,
    sentence: 'Llevamos una hora parados en este atasco; ______, llegaremos tardísimo a la fiesta.',
    options: ['a este paso', 'de repente', 'a toda hostia'],
    correct: 'a este paso',
    explanationRu: '«A este paso» («такими темпами») логично связывает пробку с опозданием.',
  },
  {
    id: 4,
    sentence: 'No conozco bien a ese chico y no creo que debas ______ él tan rápido.',
    options: ['fiarte de', 'darte cuenta', 'echar años a'],
    correct: 'fiarte de',
    explanationRu: '«Fiarse de alguien» — «доверять кому-либо» (всегда с предлогом de).',
  },
  {
    id: 5,
    sentence: 'Date prisa, la profesora ______ empezar el examen de latín.',
    options: ['no tiene nada que ver con', 'está a punto de', 'va por la vida'],
    correct: 'está a punto de',
    explanationRu: '«Estar a punto de + infinitivo» обозначает действие, которое вот-вот начнётся.',
  },
  {
    id: 6,
    sentence: 'Iba a coger el último sitio libre, pero otro alumno ______.',
    options: ['se me ha adelantado', 'se ha enrollado', 'ha salido corriendo'],
    correct: 'se me ha adelantado',
    explanationRu: '«Adelantarse a alguien» — «опередить кого-то» (как в сцене с сумкой Катины).',
  },
  {
    id: 7,
    sentence: 'Habla sin pensar y no pilla ninguna ironía; a veces parece que tiene ______.',
    options: ['media neurona', 'antecedentes penales', 'un muermo'],
    correct: 'media neurona',
    explanationRu: '«Tener media neurona» («иметь пол-извилины») — ироничная фраза, которую Катина бросает Пойо в 7-й сцене.',
  },
];

export const CLIP_MATCH_WORDS: readonly ClipMatchWord[] = [
  { word: 'reincidir', definitionId: 'd-reincidir' },
  { word: 'antecedentes penales', definitionId: 'd-antecedentes' },
  { word: 'atasco', definitionId: 'd-atasco' },
  { word: 'selectividad', definitionId: 'd-selectividad' },
  { word: 'enrollarse', definitionId: 'd-enrollarse' },
  { word: 'muermo', definitionId: 'd-muermo' },
  { word: 'marquesina', definitionId: 'd-marquesina' },
  { word: 'pijos', definitionId: 'd-pijos' },
  { word: 'hurgar', definitionId: 'd-hurgar' },
  { word: 'paga', definitionId: 'd-paga' },
  { word: 'media neurona', definitionId: 'd-neurona' },
];

export const CLIP_MATCH_DEFINITIONS: readonly ClipMatchDefinition[] = [
  {
    id: 'd-atasco',
    text: 'Acumulación de coches que impide circular con normalidad por la calle.',
  },
  {
    id: 'd-hurgar',
    text: 'Remover y buscar cosas dentro de un bolso o un cajón sin permiso.',
  },
  {
    id: 'd-reincidir',
    text: 'Volver a cometer el mismo delito o el mismo error otra vez.',
  },
  {
    id: 'd-muermo',
    text: 'Palabra coloquial para describir una fiesta o una situación muy aburrida.',
  },
  {
    id: 'd-neurona',
    text: 'Expresión irónica para burlarse de alguien que actúa con poca inteligencia o no entiende una broma.',
  },
  {
    id: 'd-paga',
    text: 'Dinero que dan los padres cada semana a sus hijos para sus gastos.',
  },
  {
    id: 'd-selectividad',
    text: 'Pruebas oficiales en España para acceder a la universidad al acabar el instituto.',
  },
  {
    id: 'd-pijos',
    text: 'Expresión coloquial para hablar de jóvenes adinerados con estilo presumido.',
  },
  {
    id: 'd-antecedentes',
    text: 'Registro oficial de delitos cometidos por una persona en el pasado.',
  },
  {
    id: 'd-enrollarse',
    text: 'Besarse o tener una relación pasajera con alguien sin ser novios formales.',
  },
  {
    id: 'd-marquesina',
    text: 'Estructura cubierta en la calle donde la gente espera el autobús.',
  },
];

export const CLIP_TRANSLATION_ITEMS: readonly TranslationExerciseItem[] = [
  {
    id: 'tr-1',
    direction: 'ru-to-es',
    source: 'С этого момента будь осторожен: если совершишь повторное нарушение, попадёшь в тюрьму.',
    hintEs: 'A partir de ahora · tener cuidado · reincidir · cárcel',
    modelTranslation:
      'A partir de ahora ten cuidado: si reincides, irás a la cárcel.',
    audioEs: 'A partir de ahora ten cuidado: si reincides, irás a la cárcel.',
  },
  {
    id: 'tr-2',
    direction: 'ru-to-es',
    source: 'Такими темпами я никогда не заберу мотоцикл из мастерской.',
    hintEs: 'A este paso · sacar · moto · taller',
    modelTranslation:
      'A este paso no voy a sacar nunca la moto del taller.',
    audioEs: 'A este paso no voy a sacar nunca la moto del taller.',
  },
  {
    id: 'tr-3',
    direction: 'ru-to-es',
    source: 'Мне наплевать на мажорские вечеринки, но Польо говорит, что у него есть билеты.',
    hintEs: 'Pasar de · fiestas de pijos · entradas',
    modelTranslation:
      'Paso de fiestas de pijos, pero Pollo dice que tiene entradas.',
    audioEs: 'Paso de fiestas de pijos, pero Pollo dice que tiene entradas.',
  },
  {
    id: 'tr-4',
    direction: 'ru-to-es',
    source: 'Разве мама тебе не говорила, что нельзя рыться в чужой сумке?',
    hintEs: 'No te ha dicho · hurgar · bolso ajeno / de las señoritas',
    modelTranslation:
      '¿No te ha dicho tu madre que no se hurga en el bolso de los demás?',
    audioEs: '¿No te ha dicho tu madre que no se hurga en el bolso de los demás?',
  },
  {
    id: 'tr-5b',
    direction: 'ru-to-es',
    source: 'Ты даже не поймёшь мои шутки — у тебя же пол-извилины.',
    hintEs: 'Ni siquiera · entender · chistes · tener media neurona',
    modelTranslation:
      'Ni siquiera vas a entender mis chistes, porque tienes media neurona.',
    audioEs:
      'Ni siquiera vas a entender mis chistes, porque tienes media neurona.',
  },
  {
    id: 'tr-5',
    direction: 'es-to-ru',
    source: 'Porque te la juegas: reincidir es cárcel.',
    modelTranslation: 'Потому что ты сильно рискуешь: рецидив — это тюрьма.',
    optionsRu: [
      'Потому что ты играешь с друзьями: проиграть — значит уйти.',
      'Потому что ты сильно рискуешь: рецидив — это тюрьма.',
      'Потому что суд уже закрыт: штраф придётся заплатить сразу.',
    ],
    correctOptionRu: 'Потому что ты сильно рискуешь: рецидив — это тюрьма.',
    audioEs: 'Porque te la juegas: reincidir es cárcel.',
  },
  {
    id: 'tr-6',
    direction: 'es-to-ru',
    source: 'Tenía otra fiesta, pero estaba llena de raros. Un muermo.',
    modelTranslation: 'У меня была другая вечеринка, но там были одни чудаки. Сплошная скукотища.',
    optionsRu: [
      'У меня была другая вечеринка, но там были одни чудаки. Сплошная скукотища.',
      'Я опоздала на другую вечеринку, потому что на улице был сильный ливень.',
      'На другой вечеринке было слишком громко и слишком много знакомых.',
    ],
    correctOptionRu:
      'У меня была другая вечеринка, но там были одни чудаки. Сплошная скукотища.',
    audioEs: 'Tenía otra fiesta, pero estaba llena de raros. Un muermo.',
  },
  {
    id: 'tr-7',
    direction: 'es-to-ru',
    source: 'Así pintada, ¿cuántos años me echas?',
    modelTranslation: 'С таким макияжем сколько лет ты мне дашь?',
    optionsRu: [
      'Если я так накрашусь, сколько часов мы там пробудем?',
      'С таким макияжем сколько лет ты мне дашь?',
      'Почему ты так поздно пришла домой в этом году?',
    ],
    correctOptionRu: 'С таким макияжем сколько лет ты мне дашь?',
    audioEs: 'Así pintada, ¿cuántos años me echas?',
  },
  {
    id: 'tr-8',
    direction: 'es-to-ru',
    source: 'Es que no puedo. Un imbécil se me ha adelantado.',
    modelTranslation: 'Да я не могу. Какой-то придурок меня опередил.',
    optionsRu: [
      'Да я не могу. Кто-то забыл закрыть дверь в комнату.',
      'Да я не могу. Мне нужно срочно позвонить сестре.',
      'Да я не могу. Какой-то придурок меня опередил.',
    ],
    correctOptionRu: 'Да я не могу. Какой-то придурок меня опередил.',
    audioEs: 'Es que no puedo. Un imbécil se me ha adelantado.',
  },
  {
    id: 'tr-9',
    direction: 'es-to-ru',
    source: 'Ni yo me río con los tuyos ni tú vas a entender los míos. Media neurona.',
    modelTranslation: 'Ни я не смеюсь над твоими, ни ты не поймёшь мои. Пол-извилины.',
    optionsRu: [
      'Я не хочу ни спорить с тобой, ни идти с тобой в кино. Не мешай.',
      'Ни я не смеюсь над твоими, ни ты не поймёшь мои. Пол-извилины.',
      'У меня болит голова от твоих шуток и громкой музыки на вечеринке.',
    ],
    correctOptionRu:
      'Ни я не смеюсь над твоими, ни ты не поймёшь мои. Пол-извилины.',
    audioEs:
      'Ni yo me río con los tuyos ni tú vas a entender los míos. Media neurona.',
  },
];

export const CLIP_LISTENING_TASKS: readonly ListeningTaskItem[] = [
  {
    id: 'aud-1',
    number: '01',
    title: 'Resumen del juzgado',
    subtitle: 'Escucha el breve informe sobre el caso de Hugo y responde sin leer primero.',
    audioScript:
      'Hoy el tribunal ha declarado culpable a Hugo Olivera por un delito de agresión. Aunque la condena inicial era de dieciocho meses de prisión, la jueza la ha conmutado por una multa de seis mil euros porque el joven carece de antecedentes penales. Sin embargo, su abogado le ha advertido que, si vuelve a meterse en un suceso violento, se la juega de verdad y entrará directamente en la cárcel.',
    questions: [
      {
        id: 'aud-1-q1',
        question: '¿Por qué razón sustituye la jueza la prisión por una multa?',
        options: [
          'Porque Hugo pidió perdón a la víctima delante del tribunal.',
          'Porque Hugo no tiene antecedentes penales.',
          'Porque la víctima retiró la denuncia antes de la sesión.',
        ],
        correct: 'Porque Hugo no tiene antecedentes penales.',
      },
      {
        id: 'aud-1-q2',
        question: '¿Qué ocurrirá si Hugo reincide en otro episodio violento?',
        options: [
          'Tendrá que pagar otra multa de cuatrocientos euros.',
          'Podrá cambiar la pena por trabajos en un taller.',
          'Entrará directamente en la cárcel.',
        ],
        correct: 'Entrará directamente en la cárcel.',
      },
    ],
  },
  {
    id: 'aud-2',
    number: '02',
    title: 'Nota de voz de Pollo',
    subtitle: 'Escucha el mensaje que Pollo le deja a Hache antes de la noche de las apuestas.',
    audioScript:
      'Oye, tío, te llamo porque estoy agobiado con la moto. Me han dicho en el taller que el arreglo cuesta cuatrocientos euros, y a este paso no la voy a sacar nunca de allí. Además, me he enterado de que esta noche hay una fiesta privada en la zona alta. Ya sé que pasas de fiestas de pijos, pero tengo un plan para colarnos sin invitación y pasarlo bien.',
    questions: [
      {
        id: 'aud-2-q1',
        question: '¿Cuál es el problema principal de Pollo en este audio?',
        options: [
          'Necesita cuatrocientos euros para sacar su moto del taller.',
          'Ha perdido las entradas oficiales para la fiesta de Alicia.',
          'Está atrapado en un atasco y llega tarde a la marquesina.',
        ],
        correct: 'Necesita cuatrocientos euros para sacar su moto del taller.',
      },
      {
        id: 'aud-2-q2',
        question: '¿Qué sabe Pollo sobre la opinión de Hache respecto a la fiesta?',
        options: [
          'Que Hache lleva días esperando esa invitación.',
          'Que Hache pasa de las fiestas de pijos.',
          'Que Hache prefiere quedarse estudiando para la selectividad.',
        ],
        correct: 'Que Hache pasa de las fiestas de pijos.',
      },
    ],
  },
  {
    id: 'aud-3',
    number: '03',
    title: 'Audio de Babi después de la fiesta',
    subtitle: 'Escucha lo que Babi le cuenta a Katina al día siguiente sobre el incidente del bolso.',
    audioScript:
      'Katina, no te vas a creer lo que me pasó anoche en casa de Alicia. Entré en la habitación para coger mi bolso y pillé a ese chico de la moto hurgando dentro. Encima tuvo el descaro de quitarme el billete de cincuenta euros, ¡mi paga de toda la semana! Luego intentó invitarme a comer hoy, pero le dejé claro que cuando pago yo, elijo a mi acompañante. Lo peor es que era el mismo que por la mañana me gritó «fea» en el atasco.',
    questions: [
      {
        id: 'aud-3-q1',
        question: '¿Qué le quitó Hache a Babi del bolso?',
        options: [
          'Su teléfono móvil del instituto.',
          'Su billete de cincuenta euros, la paga de la semana.',
          'Las llaves de la casa de Alicia.',
        ],
        correct: 'Su billete de cincuenta euros, la paga de la semana.',
      },
      {
        id: 'aud-3-q2',
        question: '¿Cómo reconoció finalmente Babi al chico?',
        options: [
          'Era el mismo que le había gritado «fea» por la mañana en el atasco.',
          'Era el hermano mayor de Alicia.',
          'Era un compañero nuevo de su clase de latín.',
        ],
        correct: 'Era el mismo que le había gritado «fea» por la mañana en el atasco.',
      },
    ],
  },
];

// Dedicated vocabulary & expression exercises right after Clip 01 (before Clip 01 questions)
export interface ClipOneMatchWord {
  word: string;
  definitionId: string;
  registerTag?: string;
}

export interface ClipOneMatchDefinition {
  id: string;
  text: string;
}

export interface ClipOneGapItem {
  id: number;
  sentence: string;
  options: readonly string[];
  correct: string;
  noteRu: string;
}

export interface WordFamilyItem {
  id: number;
  sentence: string;
  options: readonly ('violencia' | 'violento' | 'violentamente')[];
  correct: 'violencia' | 'violento' | 'violentamente';
  explanationRu: string;
}

export const CLIP_ONE_MATCH_WORDS: readonly ClipOneMatchWord[] = [
  { word: 'en algún lado', definitionId: 'c1d-lado' },
  { word: 'rogar', definitionId: 'c1d-rogar' },
  {
    word: 'puto pringado',
    definitionId: 'c1d-pringado',
    registerTag: 'vulgar · грубо',
  },
  { word: 'reventar', definitionId: 'c1d-reventar' },
  { word: 'ni siquiera', definitionId: 'c1d-siquiera' },
  { word: 'el acusado', definitionId: 'c1d-acusado' },
  { word: 'tribunal', definitionId: 'c1d-tribunal' },
  { word: 'pena', definitionId: 'c1d-pena' },
  { word: 'conmutar', definitionId: 'c1d-conmutar' },
  { word: 'la cárcel', definitionId: 'c1d-carcel' },
  {
    word: 'a toda hostia',
    definitionId: 'c1d-hostia',
    registerTag: 'vulgar · грубо',
  },
];

export const CLIP_ONE_MATCH_DEFINITIONS: readonly ClipOneMatchDefinition[] = [
  {
    id: 'c1d-pena',
    text: 'Castigo impuesto por la justicia tras un juicio, como meses de cárcel o una multa.',
  },
  {
    id: 'c1d-lado',
    text: 'En un sitio indeterminado, en alguna parte.',
  },
  {
    id: 'c1d-conmutar',
    text: 'Cambiar un castigo más duro por otro más suave, por ejemplo cárcel por multa.',
  },
  {
    id: 'c1d-pringado',
    text: 'Insulto muy grosero para llamar perdedor o pobre tipo a alguien (evitar en situaciones formales).',
  },
  {
    id: 'c1d-rogar',
    text: 'Pedir algo con mucha insistencia o con gran formalidad ante una autoridad.',
  },
  {
    id: 'c1d-tribunal',
    text: 'Órgano judicial formado por jueces encargado de juzgar un caso.',
  },
  {
    id: 'c1d-hostia',
    text: 'Expresión muy coloquial y malsonante que significa «a toda velocidad» o «corriendo muchísimo».',
  },
  {
    id: 'c1d-acusado',
    text: 'Persona a la que se juzga por haber cometido un presunto delito.',
  },
  {
    id: 'c1d-reventar',
    text: 'Romper o destrozar algo con mucha fuerza; en sentido coloquial, dejar a alguien muy herido.',
  },
  {
    id: 'c1d-carcel',
    text: 'Edificio donde las personas condenadas por un delito cumplen su pena privadas de libertad.',
  },
  {
    id: 'c1d-siquiera',
    text: 'Expresión de refuerzo negativo equivalente a «tampoco» o «incluso no» («даже не»).',
  },
];

export const CLIP_ONE_GAP_ITEMS: readonly ClipOneGapItem[] = [
  {
    id: 1,
    sentence:
      'La ______ explicó ante la ______ que necesitó quince puntos en la cara.',
    options: ['víctima / juez', 'pena / víctima', 'juez / pena'],
    correct: 'víctima / juez',
    noteRu: '«La víctima» (потерпевший) даёт показания перед «la juez / la jueza» (судьёй).',
  },
  {
    id: 2,
    sentence:
      'El testigo contó que el agresor volvió a ______ a la víctima y la tiró al suelo.',
    options: ['golpear', 'rogar', 'conmutar'],
    correct: 'golpear',
    noteRu: '«Golpear» — бить, наносить удары.',
  },
  {
    id: 3,
    sentence:
      'Este tribunal va a ______ culpable al acusado por un delito de agresión.',
    options: ['declarar', 'enterarse', 'reventar'],
    correct: 'declarar',
    noteRu: 'Устойчивое юридическое сочетание: «declarar culpable» (признать виновным).',
  },
  {
    id: 4,
    sentence:
      '______ ahora debes ______ con cualquier pelea: si reincides, irás a prisión.',
    options: [
      'A partir de / tener cuidado',
      'De viaje / declarar',
      'En algún lado / rogar',
    ],
    correct: 'A partir de / tener cuidado',
    noteRu: '«A partir de ahora» (начиная с этого момента) + «tener cuidado» (быть осторожным).',
  },
  {
    id: 5,
    sentence:
      'El abogado le pide que evite cualquier ______ desagradable en el futuro.',
    options: ['suceso', 'tribunal', 'viaje'],
    correct: 'suceso',
    noteRu: '«Suceso» — происшествие, инцидент (в сцене: «algún suceso violento»).',
  },
  {
    id: 6,
    sentence:
      'El padre le pregunta a Hugo: «¿Te estás ______ de lo que dice el abogado?»',
    options: ['enterando', 'conmutando', 'golpeando'],
    correct: 'enterando',
    noteRu: '«Enterarse (de algo)» — узнавать, понимать, вникать в происходящее.',
  },
  {
    id: 7,
    sentence:
      'La madre de Hugo no fue al juicio porque estaba ______ fuera de la ciudad.',
    options: ['de viaje', 'a toda hostia', 'en algún lado'],
    correct: 'de viaje',
    noteRu: '«Estar de viaje» — быть в поездке, в отъезде.',
  },
  {
    id: 8,
    sentence:
      'En ese momento, Hache ______ quiere ser él mismo y solo desea escapar.',
    options: ['ni siquiera', 'a partir de', 'de viaje'],
    correct: 'ni siquiera',
    noteRu: '«Ni siquiera» («даже не») усиливает отрицание: «он даже собой быть не хочет».',
  },
  {
    id: 9,
    sentence:
      'La jueza conmutó dieciocho meses de ______ por una multa de seis mil euros, pero el abogado avisa: reincidir es ______.',
    options: ['la cárcel / cárcel', 'tribunal / pena', 'suceso / viaje'],
    correct: 'la cárcel / cárcel',
    noteRu: '«La cárcel» (тюрьма, ж. р.): обратите внимание на женский род (la cárcel, una cárcel).',
  },
];

export const CLIP_ONE_WORD_FAMILY: readonly WordFamilyItem[] = [
  {
    id: 1,
    sentence:
      'El abogado le avisa de que no puede verse envuelto en otro suceso ______.',
    options: ['violencia', 'violento', 'violentamente'],
    correct: 'violento',
    explanationRu:
      'После существительного «suceso» (м. р. ед. ч.) нужно прилагательное «violento» (какое происшествие? — насильственное).',
  },
  {
    id: 2,
    sentence:
      'La víctima declaró que el agresor volvió a golpearla ______ hasta tirarla al piso.',
    options: ['violencia', 'violento', 'violentamente'],
    correct: 'violentamente',
    explanationRu:
      'При глаголе «golpear» (ударить как?) нужно наречие образа действия на -mente: «violentamente».',
  },
  {
    id: 3,
    sentence:
      'Resolver los problemas con ______ siempre termina trayendo consecuencias graves.',
    options: ['violencia', 'violento', 'violentamente'],
    correct: 'violencia',
    explanationRu:
      'После предлога «con» (с чем?) стоит существительное «violencia» (насилие).',
  },
  {
    id: 4,
    sentence:
      'Su carácter impulsivo y ______ le causa conflictos con la policía y con su familia.',
    options: ['violencia', 'violento', 'violentamente'],
    correct: 'violento',
    explanationRu:
      'Описываем существительное «carácter» (м. р. ед. ч.) — требуется прилагательное «violento».',
  },
];

