import bunkersCarmelImg from '../assets/images/location_bunkers_carmel_1794591483240.jpg';
import correosBarcelonaImg from '../assets/images/location_correos_barcelona_1794591483358.jpg';
import viaductoVallcarcaImg from '../assets/images/location_viaducto_vallcarca_1794591483572.jpg';
import stillFact01Img from '../assets/images/film_01_tre_metri_2004.jpg';
import stillFact02Img from '../assets/images/film_02_romance_3msc.jpg';
import stillFact03Img from '../assets/images/film_03_crowd_set_3msc.jpg';
import stillFact05Img from '../assets/images/film_05_iconic_3msc.jpg';

export interface LocationPhoto {
  id: 'A' | 'B' | 'C';
  image: string;
  alt: string;
}

export interface LocationMatchItem {
  id: string;
  title: string;
  description: string;
  correctPhotoId: 'A' | 'B' | 'C';
}

export interface FactQuestionItem {
  question: string;
  answer: string;
}

export interface FactTasks {
  comprehension: readonly FactQuestionItem[];
  opinionPrompt: string;
  opinionExample: string;
  didYouKnowNote: string;
  extraTitle: string;
  extraExplanation: string;
  extraQuestion: string;
  extraAnswer: string;
}

export interface FilmFact {
  number: string;
  title: string;
  paragraphs: readonly string[];
  stillImage?: string;
  stillAlt?: string;
  hasLocationMatch?: boolean;
  tasks: FactTasks;
}

export interface TrueFalseQuestion {
  id: number;
  statement: string;
  answer: boolean;
  explanation: string;
}

export const LOCATION_PHOTOS: readonly LocationPhoto[] = [
  {
    id: 'A',
    image: bunkersCarmelImg,
    alt: 'Panorámica de Barcelona al atardecer desde unas antiguas ruinas de piedra',
  },
  {
    id: 'B',
    image: correosBarcelonaImg,
    alt: 'Edificio monumental neoclásico con columnas y torre del reloj en Barcelona',
  },
  {
    id: 'C',
    image: viaductoVallcarcaImg,
    alt: 'Puente urbano de arcos de hormigón sobre una avenida entre colinas',
  },
];

export const LOCATION_MATCH_ITEMS: readonly LocationMatchItem[] = [
  {
    id: 'vallcarca',
    title: 'Viaducto de Vallcarca',
    description:
      'Uno de los lugares más reconocibles vinculados a la película. Precisamente con este puente se asocia la famosa inscripción «Tú y yo a 3MSC».',
    correctPhotoId: 'C',
  },
  {
    id: 'bunkers',
    title: 'Bunkers del Carmel',
    description:
      'Aquí se rodó la romántica escena del beso con la panorámica de Barcelona de fondo. Son antiguas posiciones de artillería antiaérea construidas durante la Guerra Civil Española.',
    correctPhotoId: 'A',
  },
  {
    id: 'correos',
    title: 'Edificio Central de Correos',
    description:
      'Al principio de la película, Hache sale de un edificio que parece un juzgado. En realidad, es el edificio central del servicio postal de Barcelona, situado en la Via Laietana.',
    correctPhotoId: 'B',
  },
];

export const FILM_FACTS: readonly FilmFact[] = [
  {
    number: '01',
    title: 'No es la primera adaptación',
    stillImage: stillFact01Img,
    stillAlt:
      'Fotograma de la adaptación italiana «Tre metri sopra il cielo» (2004) con Riccardo Scamarcio',
    paragraphs: [
      'La película «Tres metros sobre el cielo» (2010) es la adaptación española de la novela homónima del escritor italiano Federico Moccia, publicada en 1992.',
      'Sin embargo, no es la primera versión cinematográfica del libro. Ya en 2004 se estrenó en Italia la película «Tre metri sopra il cielo», dirigida por Luca Lucini y protagonizada por Riccardo Scamarcio. La versión española con Mario Casas trasladó la historia a Barcelona y se convirtió en una adaptación independiente, con cambios en los nombres de los personajes y en detalles de la trama.',
    ],
    tasks: {
      comprehension: [
        {
          question:
            '¿En qué año se publicó la novela original y quién la escribió?',
          answer:
            'La novela se publicó en 1992 y fue escrita por el autor italiano Federico Moccia.',
        },
        {
          question:
            '¿Qué cambió en la versión española respecto a la historia italiana?',
          answer:
            'Se trasladó la acción a Barcelona y se cambiaron los nombres de los personajes y algunos detalles de la trama.',
        },
      ],
      opinionPrompt:
        '¿Qué opinas sobre las nuevas adaptaciones de un mismo libro en distintos países? ¿Prefieres ver la primera versión o la más reciente?',
      opinionExample:
        'Creo que una adaptación en otro país puede ser muy interesante si logra reflejar la cultura y el ambiente local, como ocurre con Barcelona en la versión española.',
      didYouKnowNote:
        'Además, el propio Federico Moccia publicó en 2006 la continuación literaria titulada «Ho voglia di te», que también tuvo su versión española en 2012 bajo el título «Tengo ganas de ti».',
      extraTitle: 'Expresión clave (B1): «sin embargo»',
      extraExplanation:
        '«Sin embargo» introduce un contraste entre dos ideas, igual que «no obstante» o «pero». A diferencia de «pero», suele ir entre comas o al inicio de la oración.',
      extraQuestion:
        'Completa mentalmente: «El libro es italiano; ______, la versión más famosa en España se rodó en Barcelona».',
      extraAnswer: 'sin embargo',
    },
  },
  {
    number: '02',
    title: 'Un romance real fuera de la pantalla',
    stillImage: stillFact02Img,
    stillAlt:
      'Fotograma de «Tres metros sobre el cielo» (2010) con Mario Casas y María Valverde',
    paragraphs: [
      'Durante el trabajo en la película, Mario Casas y María Valverde se acercaron mucho. Entre los actores comenzó una relación sentimental que duró alrededor de cuatro años. Se separaron en 2014, ya después del estreno de la secuela «Tengo ganas de ti».',
    ],
    tasks: {
      comprehension: [
        {
          question:
            '¿Cuánto tiempo duró la relación entre Mario Casas y María Valverde?',
          answer:
            'Su relación sentimental duró alrededor de cuatro años, hasta su separación en 2014.',
        },
        {
          question:
            '¿Cuándo se separaron los dos actores en relación con la secuela?',
          answer:
            'Se separaron en 2014, después del estreno de la segunda película, «Tengo ganas de ti».',
        },
      ],
      opinionPrompt:
        '¿Crees que una relación real entre los protagonistas hace que la química en pantalla parezca más auténtica? ¿Por qué?',
      opinionExample:
        'Pienso que cuando hay cercanía y confianza reales entre los actores, las miradas y las escenas románticas resultan mucho más naturales para el espectador.',
      didYouKnowNote:
        'Antes de «Tres metros sobre el cielo», Mario Casas y María Valverde ya habían coincidido brevemente en la película «La mula», aunque fue este rodaje el que marcó su historia juntos.',
      extraTitle: 'Verbos pronominales (B1): «acercarse» y «separarse»',
      extraExplanation:
        'Con el pronombre «se», verbos como «acercar» o «separar» expresan un cambio emocional o de relación recíproca: «se acercaron mucho» (сблизились) y «se separaron» (расстались).',
      extraQuestion:
        '¿Cuál es el infinitivo de la forma «se acercaron»?',
      extraAnswer: 'acercarse (pretérito indefinido, 3.ª persona del plural)',
    },
  },
  {
    number: '03',
    title: 'Fans en el set de rodaje',
    stillImage: stillFact03Img,
    stillAlt:
      'Fotograma de «Tres metros sobre el cielo» (2010) con los protagonistas en moto rodeados de público por la noche',
    paragraphs: [
      'En el momento del rodaje, Mario Casas ya era un actor muy popular en España gracias a la serie «Los hombres de Paco».',
      'Durante la grabación de «Tres metros sobre el cielo» en Barcelona, los actores estaban rodeados de seguidoras. Según recuerda María Valverde, en una de las localizaciones del rodaje —en una discoteca— se reunieron varios grupos de fans llegados desde distintos rincones de España.',
    ],
    tasks: {
      comprehension: [
        {
          question:
            '¿Por qué proyecto televisivo ya era famoso Mario Casas antes de la película?',
          answer:
            'Ya era muy popular en España gracias a la exitosa serie de televisión «Los hombres de Paco».',
        },
        {
          question:
            '¿Qué recuerda María Valverde sobre el rodaje en la discoteca?',
          answer:
            'Recuerda que allí se reunieron varios grupos de fans que habían viajado desde distintos rincones de España.',
        },
      ],
      opinionPrompt:
        '¿Cómo imaginas que es trabajar en una escena romántica o dramática cuando hay decenas de fans mirando el rodaje?',
      opinionExample:
        'Seguramente exige mucha concentración y profesionalidad, aunque también demuestra el enorme cariño del público hacia los actores.',
      didYouKnowNote:
        'En «Los hombres de Paco», Mario Casas interpretó al policía Aitor Carrasco entre 2007 y 2010, papel que lo convirtió en uno de los rostros jóvenes más conocidos de la televisión española.',
      extraTitle: 'Contraste de pasados (B1): «era» frente a «se reunieron»',
      extraExplanation:
        'El imperfecto («era», «estaban») describe el contexto o una situación en progreso; el indefinido («se reunieron») señala un hecho concreto ocurrido en ese momento.',
      extraQuestion:
        '¿Por qué se usa «estaban» en «los actores estaban rodeados de seguidoras»?',
      extraAnswer:
        'Porque describe la situación habitual o el ambiente general que acompañaba todo el rodaje.',
    },
  },
  {
    number: '04',
    title: 'Localizaciones reales en Barcelona',
    paragraphs: [],
    hasLocationMatch: true,
    tasks: {
      comprehension: [
        {
          question:
            '¿Qué inscripción famosa está relacionada con el Viaducto de Vallcarca?',
          answer:
            'La célebre frase «Tú y yo a 3MSC», que aparece pintada en el puente.',
        },
        {
          question:
            '¿Cuál era la función original de los Bunkers del Carmel y del edificio de la Via Laietana?',
          answer:
            'Los Bunkers eran baterías antiaéreas de la Guerra Civil Española, y el edificio de la Via Laietana es la sede central de Correos.',
        },
      ],
      opinionPrompt:
        '¿Te gustaría visitar en Barcelona los escenarios reales de una película famosa? ¿Cuál de estos tres lugares elegirías primero?',
      opinionExample:
        'Elegiría primero los Bunkers del Carmel por las vistas panorámicas de toda la ciudad y del mar Mediterráneo al atardecer.',
      didYouKnowNote:
        'Tras el estreno de la película, el Viaducto de Vallcarca y los Bunkers del Carmel recibieron muchísimos visitantes jóvenes que buscaban recrear las escenas más icónicas del filme.',
      extraTitle: 'Impersonal y pasiva refleja (B1): «se rodó» / «se asocia»',
      extraExplanation:
        'En español es muy frecuente usar «se» + verbo en 3.ª persona para hablar de lugares o hechos sin mencionar quién realiza la acción: «Aquí se rodó la escena».',
      extraQuestion:
        'Transforma en pasiva refleja: «Rodaron la escena en Barcelona».',
      extraAnswer: 'La escena se rodó en Barcelona.',
    },
  },
  {
    number: '05',
    title: 'Éxito comercial y nominación al Goya',
    stillImage: stillFact05Img,
    stillAlt:
      'Fotograma icónico de «Tres metros sobre el cielo» (2010) con Mario Casas y María Valverde frente al mar',
    paragraphs: [
      'Con un presupuesto cercano a los 3 millones de euros, la película recaudó casi 10 millones de euros en la taquilla española y la vieron alrededor de 1,6 millones de espectadores.',
      'Se convirtió en una de las películas españolas más taquilleras de 2010. Aunque suele clasificarse como un drama juvenil, recibió una nominación al principal premio del cine español —los Premios Goya— en la categoría de Mejor guion adaptado, escrito por Ramón Salazar.',
    ],
    tasks: {
      comprehension: [
        {
          question:
            '¿Cuánto dinero recaudó la película y cuántas personas la vieron en España?',
          answer:
            'Recaudó casi 10 millones de euros y fue vista por cerca de 1,6 millones de espectadores.',
        },
        {
          question:
            '¿En qué categoría fue nominada a los Premios Goya y quién escribió el guion?',
          answer:
            'Fue nominada a Mejor guion adaptado, escrito por Ramón Salazar.',
        },
      ],
      opinionPrompt:
        '¿Por qué crees que muchas veces se infravalora el cine juvenil frente a otros géneros en los premios oficiales?',
      opinionExample:
        'A menudo se piensa que las historias juveniles son ligeras, aunque cuando tienen buen guion e interpretación logran conectar profundamente con toda una generación.',
      didYouKnowNote:
        'Los Premios Goya se entregan cada año desde 1987 y la estatuilla representa un busto de bronce del pintor español Francisco de Goya.',
      extraTitle: 'Concesivas de nivel B1: «aunque» + indicativo',
      extraExplanation:
        'Cuando «aunque» va seguido de indicativo («aunque suele clasificarse»), presentamos un hecho real y conocido que contrasta con el resultado principal («recibió una nominación»).',
      extraQuestion:
        '¿Qué expresa «aunque» en la última frase del texto?',
      extraAnswer:
        'Expresa un contraste real entre su etiqueta de drama juvenil y el reconocimiento artístico recibido.',
    },
  },
];

export const TRUE_FALSE_QUESTIONS: readonly TrueFalseQuestion[] = [
  {
    id: 1,
    statement:
      'La película española de 2010 fue la primera adaptación cinematográfica de la novela de Federico Moccia.',
    answer: false,
    explanation:
      'En 2004 ya se había estrenado en Italia una primera adaptación dirigida por Luca Lucini y protagonizada por Riccardo Scamarcio.',
  },
  {
    id: 2,
    statement:
      'Mario Casas y María Valverde mantuvieron una relación sentimental de unos cuatro años tras conocerse durante la película.',
    answer: true,
    explanation:
      'Su relación comenzó durante el trabajo en la película y terminó en 2014, después del estreno de «Tengo ganas de ti».',
  },
  {
    id: 3,
    statement:
      'Antes de rodar «Tres metros sobre el cielo», Mario Casas era prácticamente desconocido para el público español.',
    answer: false,
    explanation:
      'Ya era muy popular en España gracias a su papel en la serie «Los hombres de Paco».',
  },
  {
    id: 4,
    statement:
      'La célebre inscripción «Tú y yo a 3MSC» se asocia con el viaducto de Vallcarca.',
    answer: true,
    explanation:
      'El viaducto de Vallcarca es uno de los lugares más emblemáticos del filme y está ligado a esa inscripción.',
  },
  {
    id: 5,
    statement:
      'Los Bunkers del Carmel fueron construidos durante la Guerra Civil Española como posiciones de artillería antiaérea.',
    answer: true,
    explanation:
      'Efectivamente, esas antiguas baterías antiaéreas sirvieron de escenario para la escena del beso sobre Barcelona.',
  },
  {
    id: 6,
    statement:
      'El edificio del que sale Hache al inicio de la película es en realidad un juzgado de Barcelona.',
    answer: false,
    explanation:
      'Aunque en la película parece un juzgado, es el Edificio Central de Correos, ubicado en la Via Laietana.',
  },
  {
    id: 7,
    statement:
      'La película contó con un presupuesto de unos 10 millones de euros y recaudó cerca de 3 millones en España.',
    answer: false,
    explanation:
      'Fue al contrario: su presupuesto rondó los 3 millones de euros y recaudó casi 10 millones en la taquilla española.',
  },
  {
    id: 8,
    statement:
      'A pesar de considerarse una película juvenil, recibió una nominación al Goya al Mejor guion adaptado.',
    answer: true,
    explanation:
      'El guion adaptado de Ramón Salazar obtuvo una nominación a los Premios Goya en esa categoría.',
  },
];
