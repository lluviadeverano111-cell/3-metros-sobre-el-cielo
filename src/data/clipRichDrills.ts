import charBabiKatinaImg from '../assets/images/p5_char_babi_katina.jpg';
import charBabiPoolImg from '../assets/images/p5_char_babi_pool.jpg';
import charDanielaBabiImg from '../assets/images/p5_char_daniela_babi.jpg';
import charGangImg from '../assets/images/p5_char_gang.jpg';
import charRafaelaImg from '../assets/images/p5_char_rafaela.jpg';
import reactBagRummageImg from '../assets/images/react_bag_rummage_1797164852353.jpg';
import reactBagSnatchImg from '../assets/images/react_bag_snatch_1797164855750.jpg';
import reactMetroZipImg from '../assets/images/react_metro_zip_1797164855353.jpg';
import reactNightRoadImg from '../assets/images/react_night_road_1797164858692.jpg';
import reactPartySplashImg from '../assets/images/react_party_splash_1797164855864.jpg';
import reactWrongBagImg from '../assets/images/react_wrong_bag_1797164854021.jpg';
import sitCafeChatImg from '../assets/images/sit_cafe_chat_1797164354144.jpg';
import sitEveningWalkImg from '../assets/images/sit_evening_walk_1797164353768.jpg';
import sitPartyFriendsImg from '../assets/images/sit_party_friends_1797164350409.jpg';
import sitPoolSplashImg from '../assets/images/sit_pool_splash_1797164352251.jpg';
import sitTrafficLoveImg from '../assets/images/sit_traffic_love_1797164350336.jpg';
import skyCloudsHeroImg from '../assets/images/sky_clouds_hero_1797164352011.jpg';
import storyElenaLimitsImg from '../assets/images/story_elena_limits_1797166124839.jpg';
import storyJavierCalmImg from '../assets/images/story_javier_calm_1797166122281.jpg';
import storyMariaFreezeImg from '../assets/images/story_maria_freeze_1797166120954.jpg';
import storyPabloChaseImg from '../assets/images/story_pablo_chase_1797166121617.jpg';
import storySofiaCafeImg from '../assets/images/story_sofia_cafe_1797166122481.jpg';
import storyVictoriaConfrontImg from '../assets/images/story_victoria_confront_1797166122940.jpg';

export type RichExerciseTabKey =
  | 'clip1Vocab'
  | 'vocabMatch'
  | 'vocabMatchRu'
  | 'flipCards'
  | 'wordBankCloze'
  | 'spotError'
  | 'buildSentence'
  | 'sortColumns'
  | 'situationFlip'
  | 'listenChoose'
  | 'reactionModels'
  | 'reactionScenarios'
  | 'translationWheel'
  | 'dilemmaCards'
  | 'stillCarousel';

export interface FlipCardItem {
  id: string;
  es: string;
  ru: string;
  exampleEs: string;
  registerTag?: string;
}

export interface WordBankClozeData {
  title: string;
  /** Segments split by {{0}}, {{1}}, ... matching answers array */
  template: string;
  answers: readonly string[];
  extraDistractors?: readonly string[];
}

export interface SpotErrorItem {
  id: string;
  wrongSentence: string;
  wrongFragment: string;
  options: readonly [string, string, string];
  correct: string;
  correctSentence: string;
  explanationEs: string;
}

export interface BuildSentenceItem {
  id: string;
  hintRu: string;
  chunks: readonly string[];
  correctSentence: string;
}

export interface SortColumnsData {
  instruction: string;
  columns: readonly {
    id: string;
    title: string;
    subtitle: string;
  }[];
  cards: readonly {
    id: string;
    text: string;
    columnId: string;
  }[];
}

export interface SituationFlipItem {
  id: string;
  situationRu: string;
  targetPhraseEs: string;
  answerEs: string;
  altAnswerEs: string;
  image: string;
  imageAlt: string;
}

export interface ListenChooseItem {
  id: string;
  trackTitle: string;
  audioScriptEs: string;
  questionEs: string;
  options: readonly [string, string, string];
  correct: string;
  explanationEs: string;
}

export interface VocabMatchRuItem {
  id: string;
  es: string;
  ru: string;
  registerTag?: string;
}

export interface ReactionModelStory {
  id: string;
  person: string;
  storyEs: string;
  keyPhraseEs: string;
  keyPhraseRu: string;
  toneLabel: string;
  image: string;
  imageAlt: string;
}

export interface ReactionModelQuizItem {
  id: string;
  promptEs: string;
  options: readonly [string, string, string];
  correct: string;
  explanationEs: string;
}

export interface ReactionModelsData {
  introEs: string;
  stories: readonly ReactionModelStory[];
  miniQuizTitleEs: string;
  miniQuiz: readonly ReactionModelQuizItem[];
}

export interface ReactionScenarioItem {
  id: string;
  badgeEs: string;
  situationEs: string;
  questionEs: string;
  image: string;
  imageAlt: string;
  starterChips: readonly string[];
  modelAnswerEs: string;
}

export interface SceneRichDrillSet {
  tabs: readonly RichExerciseTabKey[];
  vocabMatchRu?: readonly VocabMatchRuItem[];
  flipCards?: readonly FlipCardItem[];
  wordBankCloze?: WordBankClozeData;
  spotError?: readonly SpotErrorItem[];
  buildSentence?: readonly BuildSentenceItem[];
  sortColumns?: SortColumnsData;
  situationFlip?: readonly SituationFlipItem[];
  listenChoose?: readonly ListenChooseItem[];
  reactionModels?: ReactionModelsData;
  reactionScenarios?: readonly ReactionScenarioItem[];
}

export const SCENE_RICH_DRILLS: Record<string, SceneRichDrillSet> = {
  // =========================================================================
  // ESCENA 01: El juicio
  // =========================================================================
  'clip-1': {
    tabs: ['clip1Vocab', 'wordBankCloze', 'spotError', 'stillCarousel'],
    wordBankCloze: {
      title: 'Resumen del juicio · Coloca las palabras exactas de la escena',
      template:
        'Durante la sesión ante el {{0}}, la víctima vuelve a {{1}} que el {{2}} la golpeó {{3}}. Al final, la jueza decide {{4}} la pena de {{5}} por una multa, pero le advierte que {{6}} de hoy debe tener mucho cuidado.',
      answers: [
        'tribunal',
        'declarar',
        'acusado',
        'violentamente',
        'conmutar',
        'cárcel',
        'a partir',
      ],
      extraDistractors: ['rogar', 'reventar'],
    },
    spotError: [
      {
        id: 'c1-err-1',
        wrongSentence: 'La jueza conmutó la pena de cárcel con una multa económica.',
        wrongFragment: 'con una multa',
        options: ['por una multa', 'en una multa', 'para una multa'],
        correct: 'por una multa',
        correctSentence: 'La jueza conmutó la pena de cárcel por una multa económica.',
        explanationEs: 'En español jurídico siempre se dice «conmutar una pena por otra».',
      },
      {
        id: 'c1-err-2',
        wrongSentence: 'Hugo ni siquiera no se enteró de que su madre estaba de viaje.',
        wrongFragment: 'ni siquiera no',
        options: ['ni siquiera', 'tampoco no', 'ni tampoco no'],
        correct: 'ni siquiera',
        correctSentence: 'Hugo ni siquiera se enteró de que su madre estaba de viaje.',
        explanationEs: 'Cuando «ni siquiera» va delante del verbo, no se añade «no».',
      },
      {
        id: 'c1-err-3',
        wrongSentence: 'El abogado le dijo que tenga cuidado a partir ahora.',
        wrongFragment: 'a partir ahora',
        options: ['a partir de ahora', 'a partir en ahora', 'desde a partir de ahora'],
        correct: 'a partir de ahora',
        correctSentence: 'El abogado le dijo que tenga cuidado a partir de ahora.',
        explanationEs: 'La locución fija siempre lleva la preposición «de»: «a partir de ahora».',
      },
      {
        id: 'c1-err-4',
        wrongSentence: 'El acusado golpeó muy violento a la víctima durante la pelea.',
        wrongFragment: 'muy violento',
        options: ['violentamente', 'violencia', 'violente'],
        correct: 'violentamente',
        correctSentence: 'El acusado golpeó violentamente a la víctima durante la pelea.',
        explanationEs: 'Para modificar al verbo «golpear» necesitamos el adverbio «violentamente».',
      },
    ],
  },

  // =========================================================================
  // ESCENA 02: El primer encuentro en el atasco
  // =========================================================================
  'clip-2': {
    tabs: ['flipCards', 'buildSentence', 'situationFlip', 'stillCarousel'],
    flipCards: [
      {
        id: 'c2-fc-1',
        es: 'de repente',
        ru: 'вдруг, внезапно',
        exampleEs: 'De repente ocurre algo y notas que todo cambia.',
      },
      {
        id: 'c2-fc-2',
        es: 'accionarse',
        ru: 'запуститься, сработать (о механизме)',
        exampleEs: 'Algo se acciona dentro de ti sin previo aviso.',
      },
      {
        id: 'c2-fc-3',
        es: 'el atasco',
        ru: 'пробка, затор на дороге',
        exampleEs: 'El coche de Babi se detiene en un gran atasco.',
      },
      {
        id: 'c2-fc-4',
        es: 'a partir de ahí',
        ru: 'с этого самого момента',
        exampleEs: 'A partir de ahí, las cosas no volverán a ser iguales.',
      },
      {
        id: 'c2-fc-5',
        es: 'volver a + infinitivo',
        ru: 'снова сделать что-то',
        exampleEs: 'Nada volverá a ser igual después de ese encuentro.',
      },
      {
        id: 'c2-fc-6',
        es: 'el flechazo',
        ru: 'любовь с первого взгляда, «искра»',
        exampleEs: 'Un simple cruce de miradas puede provocar un flechazo.',
      },
    ],
    buildSentence: [
      {
        id: 'c2-bs-1',
        hintRu: 'Вдруг что-то срабатывает, и в этот момент ты понимаешь, что всё изменится.',
        chunks: ['De repente', 'algo se acciona', 'y sabes que', 'las cosas', 'van a cambiar.'],
        correctSentence: 'De repente algo se acciona y sabes que las cosas van a cambiar.',
      },
      {
        id: 'c2-bs-2',
        hintRu: 'С этого момента ничто уже не будет прежним.',
        chunks: ['A partir de ahí,', 'nada', 'volverá a', 'ser igual.'],
        correctSentence: 'A partir de ahí, nada volverá a ser igual.',
      },
      {
        id: 'c2-bs-3',
        hintRu: 'Аче останавливает мотоцикл рядом с окном машины в пробке.',
        chunks: ['Hache', 'detiene la moto', 'junto a la ventanilla', 'en el atasco.'],
        correctSentence: 'Hache detiene la moto junto a la ventanilla en el atasco.',
      },
      {
        id: 'c2-bs-4',
        hintRu: 'Он называет её «некрасивой», чтобы сразу привлечь её внимание.',
        chunks: ['La llama «fea»', 'para provocar', 'su reacción', 'de inmediato.'],
        correctSentence: 'La llama «fea» para provocar su reacción de inmediato.',
      },
    ],
    situationFlip: [
      {
        id: 'c2-sf-1',
        situationRu: 'Вы стоите в огромной пробке по дороге на работу и предупреждаете коллегу.',
        targetPhraseEs: 'atasco',
        answerEs: 'Perdona, llegaré diez minutos tarde porque hay un atasco enorme.',
        altAnswerEs: 'Estoy atrapado en un atasco en la avenida, ahora llego.',
        image: sitTrafficLoveImg,
        imageAlt: 'Ilustración de un atasco soleado en una avenida de Barcelona con una moto junto a un coche',
      },
      {
        id: 'c2-sf-2',
        situationRu: 'Вы рассказываете другу о неожиданной встрече, после которой ваша жизнь изменилась.',
        targetPhraseEs: 'de repente · a partir de ahí',
        answerEs: 'De repente nos miramos y, a partir de ahí, mi vida cambió por completo.',
        altAnswerEs: 'Todo empezó de repente y a partir de ese día nada volvió a ser igual.',
        image: skyCloudsHeroImg,
        imageAlt: 'Ilustración de un cielo luminoso con nubes suaves sobre Barcelona',
      },
      {
        id: 'c2-sf-3',
        situationRu: 'Вы объясняете, что после одной ссоры больше никогда не общались с тем человеком.',
        targetPhraseEs: 'volver a + infinitivo',
        answerEs: 'Después de aquella discusión nunca volvimos a hablar.',
        altAnswerEs: 'No he vuelto a ver a esa persona desde aquel verano.',
        image: sitEveningWalkImg,
        imageAlt: 'Ilustración de un paseo tranquilo al atardecer por una avenida arbolada',
      },
      {
        id: 'c2-sf-4',
        situationRu: 'Подруга спрашивает, верите ли вы в любовь с первого взгляда.',
        targetPhraseEs: 'flechazo',
        answerEs: 'Sí, creo en los flechazos: a veces basta una mirada para sentir algo especial.',
        altAnswerEs: 'Un flechazo despierta curiosidad, pero el amor real necesita tiempo.',
        image: sitCafeChatImg,
        imageAlt: 'Ilustración de dos amigas conversando con café en una terraza mediterránea',
      },
    ],
  },

  // =========================================================================
  // ESCENA 03: En clase y fuera del instituto
  // =========================================================================
  'clip-3': {
    tabs: ['sortColumns', 'wordBankCloze', 'listenChoose', 'stillCarousel'],
    sortColumns: {
      instruction:
        'Clasifica cada expresión o rasgo según corresponda a Babi (alumna aplicada) o a Katina (amiga espontánea).',
      columns: [
        {
          id: 'babi',
          title: 'Mundo de Babi',
          subtitle: 'Orden, estudio y prudencia',
        },
        {
          id: 'katina',
          title: 'Mundo de Katina',
          subtitle: 'Espontaneidad y picardía',
        },
      ],
      cards: [
        { id: 'c3-sc-1', text: 'responde con soltura en clase', columnId: 'babi' },
        { id: 'c3-sc-2', text: 'bromea durante la lección', columnId: 'katina' },
        { id: 'c3-sc-3', text: 'cuida las normas del instituto', columnId: 'babi' },
        { id: 'c3-sc-4', text: 'se salta las reglas sin miedo', columnId: 'katina' },
        { id: 'c3-sc-5', text: 'saca notas impecables', columnId: 'babi' },
        { id: 'c3-sc-6', text: 'busca planes improvisados y divertidos', columnId: 'katina' },
      ],
    },
    wordBankCloze: {
      title: 'El contraste en el instituto · Completa con las palabras del fragmento',
      template:
        'Babi es una {{0}} muy {{1}} que responde con {{2}} cuando el {{3}} le pregunta. En cambio, su mejor amiga Katina es mucho más {{4}} y a veces intenta {{5}} las normas del colegio.',
      answers: [
        'alumna',
        'aplicada',
        'soltura',
        'profesor',
        'espontánea',
        'saltarse',
      ],
      extraDistractors: ['denunciar', 'cabezota'],
    },
    listenChoose: [
      {
        id: 'c3-lc-1',
        trackTitle: 'Audio 1 · En el aula',
        audioScriptEs:
          'Aunque el profesor es muy exigente, Babi siempre responde con seguridad y nunca duda delante de sus compañeras.',
        questionEs: '¿Qué demuestra Babi en esta descripción?',
        options: [
          'Que se prepara muy bien y domina la materia.',
          'Que tiene miedo de hablar en público.',
          'Que se aburre y no escucha al profesor.',
        ],
        correct: 'Que se prepara muy bien y domina la materia.',
        explanationEs: '«Responder con seguridad» y «nunca dudar» muestran preparación y confianza.',
      },
      {
        id: 'c3-lc-2',
        trackTitle: 'Audio 2 · Complicidad',
        audioScriptEs:
          'A pesar de tener caracteres totalmente opuestos, Babi y Katina se apoyan en todo y son inseparables desde pequeñas.',
        questionEs: '¿Cómo es la relación entre Babi y Katina?',
        options: [
          'Discuten siempre y casi no se ven fuera de clase.',
          'Son amigas muy leales aunque piensen de forma distinta.',
          'Solo estudian juntas antes de los exámenes.',
        ],
        correct: 'Son amigas muy leales aunque piensen de forma distinta.',
        explanationEs: '«A pesar de» introduce un contraste: son opuestas, pero inseparables.',
      },
      {
        id: 'c3-lc-3',
        trackTitle: 'Audio 3 · Presión escolar',
        audioScriptEs:
          'En un colegio privado tan estricto, los padres esperan notas perfectas y una conducta ejemplar cada día.',
        questionEs: '¿Qué ambiente describe el audio?',
        options: [
          'Un entorno relajado sin exámenes.',
          'Un colegio con normas rígidas y altas expectativas.',
          'Una clase nocturna para adultos.',
        ],
        correct: 'Un colegio con normas rígidas y altas expectativas.',
        explanationEs: '«Estricto», «notas perfectas» y «conducta ejemplar» reflejan alta exigencia.',
      },
    ],
  },

  // =========================================================================
  // ESCENA 04: Preparativos en casa y la marquesina
  // =========================================================================
  'clip-4': {
    tabs: ['flipCards', 'spotError', 'translationWheel', 'stillCarousel'],
    flipCards: [
      {
        id: 'c4-fc-1',
        es: 'darse prisa',
        ru: 'торопиться, поторопиться',
        exampleEs: 'Date prisa, Daniela, que vamos a llegar tarde.',
      },
      {
        id: 'c4-fc-2',
        es: 'maquillarse',
        ru: 'краситься, наносить макияж',
        exampleEs: 'Daniela pasa media hora maquillándose frente al espejo.',
      },
      {
        id: 'c4-fc-3',
        es: 'impresionar a alguien',
        ru: 'произвести впечатление на кого-то',
        exampleEs: 'Quiere ponerse guapa para impresionar al chico que le gusta.',
      },
      {
        id: 'c4-fc-4',
        es: 'hacerse ilusiones',
        ru: 'питать надежды, размечтаться',
        exampleEs: 'Babi le recuerda que no se haga demasiadas ilusiones.',
      },
      {
        id: 'c4-fc-5',
        es: 'la marquesina',
        ru: 'навес на остановке, рекламный щит на остановке',
        exampleEs: 'Mientras esperan junto a la marquesina, ven pasar las motos.',
      },
      {
        id: 'c4-fc-6',
        es: 'estar pendiente de',
        ru: 'внимательно следить за, переживать из-за',
        exampleEs: 'Babi siempre está pendiente de las normas y del horario.',
      },
    ],
    spotError: [
      {
        id: 'c4-err-1',
        wrongSentence: 'Daniela está maquillando frente al espejo antes de la fiesta.',
        wrongFragment: 'está maquillando',
        options: ['se está maquillando', 'está maquillada a', 'se maquillando'],
        correct: 'se está maquillando',
        correctSentence: 'Daniela se está maquillando frente al espejo antes de la fiesta.',
        explanationEs: 'Cuando alguien se arregla a sí mismo, el verbo es reflexivo: «maquillarse».',
      },
      {
        id: 'c4-err-2',
        wrongSentence: 'Si vas conmigo, mamá nos deja salir más tarde esta noche.',
        wrongFragment: 'Si vas conmigo',
        options: ['Si vienes conmigo', 'Si vas con mí', 'Si vienes con mí'],
        correct: 'Si vienes conmigo',
        correctSentence: 'Si vienes conmigo, mamá nos deja salir más tarde esta noche.',
        explanationEs: 'Hacia el lugar donde está el hablante usamos «venir», y «con + mí» siempre es «conmigo».',
      },
      {
        id: 'c4-err-3',
        wrongSentence: 'Babi siempre está pendiente por su hermana menor.',
        wrongFragment: 'pendiente por',
        options: ['pendiente de', 'pendiente con', 'pendiente en'],
        correct: 'pendiente de',
        correctSentence: 'Babi siempre está pendiente de su hermana menor.',
        explanationEs: 'La expresión correcta rige siempre la preposición «de»: «estar pendiente de alguien».',
      },
      {
        id: 'c4-err-4',
        wrongSentence: '¡Da prisa, que el autobús ya llega a la parada!',
        wrongFragment: '¡Da prisa',
        options: ['¡Date prisa', '¡Darse prisa', '¡Te das prisa'],
        correct: '¡Date prisa',
        correctSentence: '¡Date prisa, que el autobús ya llega a la parada!',
        explanationEs: 'El imperativo reflexivo de «darse prisa» (tú) es «date prisa».',
      },
    ],
  },

  // =========================================================================
  // ESCENA 05: La llegada a la fiesta y el cumpleaños de Alicia
  // =========================================================================
  'clip-5': {
    tabs: ['wordBankCloze', 'situationFlip', 'buildSentence', 'stillCarousel'],
    wordBankCloze: {
      title: 'En el cumpleaños de Alicia · Completa el relato con las palabras de la escena',
      template:
        'Al llegar a la fiesta, Babi le pide a su hermana que no vaya {{0}} hacia el chico. Poco después aparece Katina y cuenta que se marchó de otra fiesta porque era un {{1}} lleno de gente rara. Las chicas felicitan a Alicia por su {{2}} y ella les indica que fuera hay una {{3}} con bebidas. Al escuchar su canción {{4}}, Katina le dice a Babi que le {{5}} bailar.',
      answers: [
        'enseguida',
        'muermo',
        'cumpleaños',
        'barra',
        'favorita',
        'apetece',
      ],
      extraDistractors: ['atasco', 'tribunal'],
    },
    situationFlip: [
      {
        id: 'c5-sf-1',
        situationRu: 'Вы ушли с вечеринки пораньше, потому что там было ужасно скучно. Как сказать это по-испански разговорно?',
        targetPhraseEs: 'un muermo',
        answerEs: 'Me fui pronto de la fiesta porque era un muermo.',
        altAnswerEs: 'La reunión era un auténtico muermo, así que preferí volver a casa.',
        image: sitPartyFriendsImg,
        imageAlt: 'Ilustración de dos amigas charlando en una terraza con luces de fiesta',
      },
      {
        id: 'c5-sf-2',
        situationRu: 'Друг спрашивает, хочется ли вам выпить чего-нибудь освежающего.',
        targetPhraseEs: '¿te apetece...?',
        answerEs: 'Oye, ¿te apetece tomar algo en la barra de fuera?',
        altAnswerEs: '¿Qué te apetece hacer ahora, bailar o charlar un rato?',
        image: sitCafeChatImg,
        imageAlt: 'Ilustración de dos personas disfrutando de una bebida en una terraza soleada',
      },
      {
        id: 'c5-sf-3',
        situationRu: 'Вы удивлены, увидев подругу в неожиданном наряде на вечеринке.',
        targetPhraseEs: '¿cómo se te ocurre...?',
        answerEs: '¡Katina! ¿Cómo se te ocurre aparecer vestida así?',
        altAnswerEs: '¿Pero cómo se te ocurre venir sin avisar? ¡Qué sorpresa!',
        image: charBabiKatinaImg,
        imageAlt: 'Fotograma de Babi y Katina sorprendidas conversando juntas',
      },
      {
        id: 'c5-sf-4',
        situationRu: 'Вы советуете младшей сестре не бежать сразу к парню, который ей нравится.',
        targetPhraseEs: 'no vayas enseguida',
        answerEs: 'Espera un momento, no vayas enseguida hacia él.',
        altAnswerEs: 'Relájate y no corras enseguida a saludarlo.',
        image: charDanielaBabiImg,
        imageAlt: 'Fotograma de Babi aconsejando a su hermana Daniela en la fiesta',
      },
    ],
    buildSentence: [
      {
        id: 'c5-bs-1',
        hintRu: 'Ты так сильно накрасилась, что я тебя сначала не узнал.',
        chunks: ['Vas tan', 'maquillada', 'que no te', 'había conocido.'],
        correctSentence: 'Vas tan maquillada que no te había conocido.',
      },
      {
        id: 'c5-bs-2',
        hintRu: 'Я была на другой вечеринке, но там была смертная скука.',
        chunks: ['Tenía otra fiesta,', 'pero estaba', 'llena de raros:', 'un muermo.'],
        correctSentence: 'Tenía otra fiesta, pero estaba llena de raros: un muermo.',
      },
      {
        id: 'c5-bs-3',
        hintRu: 'Там в глубине напитки, а на улице есть барная стойка.',
        chunks: ['Ahí al fondo', 'están las bebidas', 'y fuera hay', 'una barra.'],
        correctSentence: 'Ahí al fondo están las bebidas y fuera hay una barra.',
      },
      {
        id: 'c5-bs-4',
        hintRu: 'Слушай, не хочешь выпить что-нибудь со мной?',
        chunks: ['Oye,', '¿te apetece', 'tomar algo', 'conmigo?'],
        correctSentence: 'Oye, ¿te apetece tomar algo conmigo?',
      },
    ],
  },

  // =========================================================================
  // ESCENA 06: El reto nocturno y la entrada a la fiesta
  // =========================================================================
  'clip-6': {
    tabs: ['sortColumns', 'listenChoose', 'translationWheel', 'stillCarousel'],
    sortColumns: {
      instruction:
        'Clasifica las frases de esta escena en dos columnas: lenguaje coloquial de la pandilla vs. diálogo tenso de pareja.',
      columns: [
        {
          id: 'pandilla',
          title: 'Jerga de la pandilla',
          subtitle: 'Hache y Pollo antes de colarse',
        },
        {
          id: 'pareja',
          title: 'Discusión de pareja',
          subtitle: 'Babi y Chico en la fiesta',
        },
      ],
      cards: [
        { id: 'c6-sc-1', text: 'Paso de fiestas de pijos.', columnId: 'pandilla' },
        { id: 'c6-sc-2', text: '¿Qué tengo que hacer para que me perdones?', columnId: 'pareja' },
        { id: 'c6-sc-3', text: 'Hay una fiesta privada en la zona alta.', columnId: 'pandilla' },
        { id: 'c6-sc-4', text: 'Ese «típico» es justo lo que lo estropea todo.', columnId: 'pareja' },
        { id: 'c6-sc-5', text: 'Colarse fingiendo ser el hermano de Alicia.', columnId: 'pandilla' },
        { id: 'c6-sc-6', text: 'Llevo varios días intentando perdonarte.', columnId: 'pareja' },
      ],
    },
    listenChoose: [
      {
        id: 'c6-lc-1',
        trackTitle: 'Audio 1 · Pasar de algo',
        audioScriptEs:
          'Pollo le habla de una fiesta privada en la zona alta, pero al principio Hache dice que pasa de fiestas de pijos.',
        questionEs: '¿Qué significa exactamente «pasar de» en esta frase?',
        options: [
          'Tener muchísimas ganas de participar.',
          'No tener ningún interés y preferir evitar algo.',
          'Pasar por delante de la casa sin detenerse.',
        ],
        correct: 'No tener ningún interés y preferir evitar algo.',
        explanationEs: '«Pasar de algo/alguien» es una expresión muy usada en España para decir «no me interesa nada».',
      },
      {
        id: 'c6-lc-2',
        trackTitle: 'Audio 2 · Estropear la disculpa',
        audioScriptEs:
          'Cuando Chico suelta «típico de las mujeres», Babi siente que esa frase hecha anula sus sentimientos y lo estropea todo.',
        questionEs: '¿Por qué empeora la conversación en ese instante?',
        options: [
          'Porque Chico usa un estereotipo en lugar de escucharla.',
          'Porque Babi olvida el nombre de Chico.',
          'Porque la música está demasiado alta.',
        ],
        correct: 'Porque Chico usa un estereotipo en lugar de escucharla.',
        explanationEs: 'Usar generalizaciones como «típico de las mujeres» bloquea cualquier disculpa sincera.',
      },
      {
        id: 'c6-lc-3',
        trackTitle: 'Audio 3 · Hija única',
        audioScriptEs:
          'Una invitada avisa a Alicia de que ha llamado su hermano para venir con dos amigos, pero Alicia se queda perpleja porque es hija única.',
        questionEs: '¿Cómo descubre Alicia que alguien intenta engañarla?',
        options: [
          'Porque su hermano vive en otro país.',
          'Porque ella no tiene ningún hermano.',
          'Porque reconoció la voz de Pollo al teléfono.',
        ],
        correct: 'Porque ella no tiene ningún hermano.',
        explanationEs: '«Ser hija única» significa no tener hermanos ni hermanas.',
      },
    ],
  },

  // =========================================================================
  // ESCENA 07: La fiesta y el bolso de Katina (Katina y Pollo)
  // =========================================================================
  'clip-7': {
    tabs: [
      'vocabMatchRu',
      'wordBankCloze',
      'spotError',
      'reactionModels',
      'reactionScenarios',
      'stillCarousel',
    ],
    vocabMatchRu: [
      {
        id: 'c7-vm-1',
        es: 'hurgar en un bolso',
        ru: 'рыться, копаться в чужой сумке',
      },
      {
        id: 'c7-vm-2',
        es: 'adelantarse a alguien',
        ru: 'опередить кого-то',
      },
      {
        id: 'c7-vm-3',
        es: 'la paga semanal',
        ru: 'карманные деньги на неделю',
      },
      {
        id: 'c7-vm-4',
        es: 'pasar hambre',
        ru: 'голодать, остаться без еды',
      },
      {
        id: 'c7-vm-5',
        es: 'el acompañante',
        ru: 'спутник, сопровождающий',
      },
      {
        id: 'c7-vm-6',
        es: 'contar chistes',
        ru: 'рассказывать шутки, анекдоты',
      },
      {
        id: 'c7-vm-7',
        es: 'media neurona',
        ru: '«пол-извилины» (иронично о глупости)',
        registerTag: 'irónico',
      },
    ],
    wordBankCloze: {
      title: 'Katina y Pollo en la fiesta · Completa con las mismas palabras',
      template:
        'En el recibidor de la fiesta, Katina sorprende a Pollo {{0}} en su bolso sin permiso. Ella dice que un imbécil se le ha {{1}} y le exige el billete porque es su {{2}}. Pollo bromea con invitarla a comer para que no {{3}}, pero Katina responde que prefiere elegir a su {{4}}. Cuando él intenta {{5}}, ella le suelta con ironía que solo tiene {{6}}.',
      answers: [
        'hurgando',
        'adelantado',
        'paga semanal',
        'pase hambre',
        'acompañante',
        'contar chistes',
        'media neurona',
      ],
      extraDistractors: ['velatorio', 'empapada'],
    },
    spotError: [
      {
        id: 'c7-err-1',
        wrongSentence: 'Katina sorprendió a Pollo hurgando sobre su bolso sin permiso.',
        wrongFragment: 'hurgando sobre',
        options: ['hurgando en', 'hurgando por', 'hurgando a'],
        correct: 'hurgando en',
        correctSentence: 'Katina sorprendió a Pollo hurgando en su bolso sin permiso.',
        explanationEs: 'Siempre se dice «hurgar en» (en el bolso, en un cajón, en el bolsillo).',
      },
      {
        id: 'c7-err-2',
        wrongSentence: 'Katina fue a coger su bolso, pero Pollo se adelantó en ella.',
        wrongFragment: 'se adelantó en ella',
        options: ['se adelantó a ella', 'se adelantó por ella', 'se adelantó con ella'],
        correct: 'se adelantó a ella',
        correctSentence: 'Katina fue a coger su bolso, pero Pollo se adelantó a ella.',
        explanationEs: 'El verbo «adelantarse» siempre lleva la preposición «a»: adelantarse a alguien.',
      },
      {
        id: 'c7-err-3',
        wrongSentence: 'Pollo le prometió invitarla a comer para que no pasa hambre sin su paga semanal.',
        wrongFragment: 'no pasa hambre',
        options: ['no pase hambre', 'no pasaba hambre', 'no pasará hambre'],
        correct: 'no pase hambre',
        correctSentence: 'Pollo le prometió invitarla a comer para que no pase hambre sin su paga semanal.',
        explanationEs: 'Después de «para que» con cambio de sujeto siempre usamos subjuntivo («pase»).',
      },
      {
        id: 'c7-err-4',
        wrongSentence: 'Katina le dejó claro a Pollo que cuando paga ella, elige su acompañante.',
        wrongFragment: 'elige su acompañante',
        options: ['elige a su acompañante', 'elige de su acompañante', 'elige en su acompañante'],
        correct: 'elige a su acompañante',
        correctSentence: 'Katina le dejó claro a Pollo que cuando paga ella, elige a su acompañante.',
        explanationEs: 'Delante de una persona concreta como complemento directo es obligatoria la «a» personal.',
      },
      {
        id: 'c7-err-5',
        wrongSentence: 'Cuando Pollo se puso a contar chistes, Katina pensó que tenía medio neurona.',
        wrongFragment: 'medio neurona',
        options: ['media neurona', 'medias neurona', 'un medio neurona'],
        correct: 'media neurona',
        correctSentence: 'Cuando Pollo se puso a contar chistes, Katina pensó que tenía media neurona.',
        explanationEs: '«Neurona» es un sustantivo femenino, así que concuerda en femenino: «media neurona».',
      },
    ],
    reactionModels: {
      introEs:
        'Ante un robo o alguien que mete la mano en tu bolso, cada persona reacciona de una forma distinta. Lee estos ejemplos reales, escucha el audio y aprende las expresiones clave:',
      stories: [
        {
          id: 'c7-rm-1',
          person: 'María',
          toneLabel: 'Bloqueo inicial',
          storyEs:
            'Cuando María vio que un ladrón sacaba dinero de su bolso, se quedó paralizada unos segundos y no pudo pronunciar ni una palabra.',
          keyPhraseEs: 'quedarse paralizado / -a',
          keyPhraseRu: 'оцепенеть, замереть от шока',
          image: storyMariaFreezeImg,
          imageAlt: 'Ilustración de María paralizada al ver a un ladrón sacar dinero de su bolso',
        },
        {
          id: 'c7-rm-2',
          person: 'Pablo',
          toneLabel: 'Reacción impulsiva',
          storyEs:
            'Cuando Pablo notó que un desconocido le quitaba la cartera en la plaza, salió corriendo detrás y pidió ayuda a gritos.',
          keyPhraseEs: 'pedir ayuda a gritos',
          keyPhraseRu: 'громко звать на помощь',
          image: storyPabloChaseImg,
          imageAlt: 'Ilustración de Pablo corriendo tras un ladrón en una plaza y pidiendo ayuda a gritos',
        },
        {
          id: 'c7-rm-3',
          person: 'Victoria',
          toneLabel: 'Firmeza directa',
          storyEs:
            'Cuando Victoria pilló a un chico hurgando en su bolso en una fiesta, se encaró con él sin miedo y le exigió que le devolviera el billete.',
          keyPhraseEs: 'encararse con alguien',
          keyPhraseRu: 'смело пойти на конфронтацию, потребовать ответа в лицо',
          image: storyVictoriaConfrontImg,
          imageAlt: 'Ilustración de Victoria encarándose con firmeza con un chico que hurga en su bolso',
        },
        {
          id: 'c7-rm-4',
          person: 'Javier',
          toneLabel: 'Sangre fría',
          storyEs:
            'Cuando a Javier le intentaron abrir la mochila en el metro, mantuvo la calma, cerró la cremallera de golpe y avisó al vigilante.',
          keyPhraseEs: 'mantener la calma',
          keyPhraseRu: 'сохранять спокойствие и самообладание',
          image: storyJavierCalmImg,
          imageAlt: 'Ilustración de Javier cerrando con calma su mochila en el metro mientras avisa al vigilante',
        },
        {
          id: 'c7-rm-5',
          person: 'Sofía',
          toneLabel: 'Llamar la atención',
          storyEs:
            'Cuando Sofía vio a una desconocida tocando sus cosas en la cafetería, armó un escándalo para que todo el local se diera la vuelta.',
          keyPhraseEs: 'armar un escándalo',
          keyPhraseRu: 'устроить скандал, поднять шум',
          image: storySofiaCafeImg,
          imageAlt: 'Ilustración de Sofía alzando la voz en una cafetería al ver a una desconocida tocando su bolso',
        },
      ],
      miniQuizTitleEs: 'Práctica rápida · ¿Qué reacción encaja mejor?',
      miniQuiz: [
        {
          id: 'c7-rmq-1',
          promptEs: 'No gritó ni se puso nerviosa; respiró hondo y bloqueó la tarjeta en el móvil. Ella...',
          options: ['mantuvo la calma', 'armó un escándalo', 'se quedó paralizada'],
          correct: 'mantuvo la calma',
          explanationEs: 'Actuar con tranquilidad y control en un momento tenso es «mantener la calma».',
        },
        {
          id: 'c7-rmq-2',
          promptEs: 'Al ver a un ladrón huyendo con su bolso, empezó a chillar «¡Al ladrón!» para que la gente lo detuviera. Él...',
          options: ['se encaró con él', 'pidió ayuda a gritos', 'mantuvo la calma'],
          correct: 'pidió ayuda a gritos',
          explanationEs: 'Llamar a la gente alzando la voz para que te auxilien es «pedir ayuda a gritos».',
        },
        {
          id: 'c7-rmq-3',
          promptEs: 'Del susto no pudo moverse ni reaccionar durante diez segundos. Ella...',
          options: ['se quedó paralizada', 'armó un escándalo', 'salió corriendo detrás'],
          correct: 'se quedó paralizada',
          explanationEs: 'Quedarse inmóvil por el miedo o la sorpresa se expresa con «quedarse paralizado/a».',
        },
        {
          id: 'c7-rmq-4',
          promptEs: 'Se puso justo delante del chico, le miró fijamente y le dijo: «Dame mi dinero ahora mismo». Ella...',
          options: ['se encaró con él', 'se quedó paralizada', 'mantuvo la calma'],
          correct: 'se encaró con él',
          explanationEs: 'Enfrentarse cara a cara con alguien que ha hecho algo mal es «encararse con alguien».',
        },
      ],
    },
    reactionScenarios: [
      {
        id: 'c7-rs-1',
        badgeEs: 'Escena 1 · En una fiesta',
        situationEs:
          'Entras en el recibidor de una fiesta y pillas a un desconocido hurgando en tu bolso y sacando un billete con una sonrisa burlona.',
        questionEs: '¿Cómo reaccionarías tú en ese instante?',
        image: reactBagRummageImg,
        imageAlt: 'Ilustración de una chica sorprendiendo a un chico mientras hurga en su bolso en una fiesta',
        starterChips: [
          'Yo me encararía con él y le diría...',
          'Creo que armaría un escándalo para que...',
          'Intentaría mantener la calma y exigirle...',
          'Me quedaría paralizado/a un segundo, pero luego...',
        ],
        modelAnswerEs:
          'Yo me encararía con él inmediatamente, le quitaría el billete de la mano y le diría delante de todos que no se hurga en el bolso de nadie.',
      },
      {
        id: 'c7-rs-2',
        badgeEs: 'Escena 2 · Tirón en la calle',
        situationEs:
          'Vas caminando por una calle soleada y, de repente, alguien intenta darte un tirón para arrancarte el bolso y salir corriendo.',
        questionEs: '¿Qué harías tú en ese momento?',
        image: reactBagSnatchImg,
        imageAlt: 'Ilustración de un ladrón intentando dar un tirón a un bolso en una calle soleada',
        starterChips: [
          'Lo primero que haría sería pedir ayuda a gritos...',
          'No saldría corriendo detrás porque...',
          'Intentaría mantener la calma y llamar a la policía...',
          'Me daría mucho miedo, así que probablemente...',
        ],
        modelAnswerEs:
          'Aunque al principio me quedaría paralizado del susto, pediría ayuda a gritos y soltaría el bolso si viera peligro; lo más importante es mi seguridad.',
      },
      {
        id: 'c7-rs-3',
        badgeEs: 'Escena 3 · «¡Me he confundido!»',
        situationEs:
          'En una terraza, alguien coge tu bolso de la silla de al lado. Cuando le llamas la atención, se sonroja y dice que se ha confundido de bolso.',
        questionEs: '¿Cómo reaccionarías tú ante esa excusa?',
        image: reactWrongBagImg,
        imageAlt: 'Ilustración de una persona nerviosa sosteniendo el bolso equivocado en una terraza de café',
        starterChips: [
          'Mantendría la calma, pero revisaría el bolso...',
          'No armaría un escándalo si veo que...',
          'Desconfiaría un poco porque...',
          'Le pediría que me lo devolviera con educación y...',
        ],
        modelAnswerEs:
          'Mantendría la calma para no armar un escándalo innecesario, pero abriría el bolso delante de esa persona para asegurarme de que está todo dentro.',
      },
      {
        id: 'c7-rs-4',
        badgeEs: 'Escena 4 · En el metro',
        situationEs:
          'Viajas en el metro en hora punta, notas un movimiento raro en tu espalda y ves la mano de un pasajero abriendo la cremallera de tu mochila.',
        questionEs: '¿Qué harías tú al darte cuenta?',
        image: reactMetroZipImg,
        imageAlt: 'Ilustración de una pasajera girándose al notar una mano cerca de la cremallera de su mochila en el metro',
        starterChips: [
          'Me giraría rápido y armaría un escándalo para...',
          'Sujetaría la mochila delante y...',
          'Me encararía con él en voz alta para que...',
          'Avisaría enseguida al vigilante de seguridad...',
        ],
        modelAnswerEs:
          'Me giraría en seco, me pondría la mochila delante y diría en voz bien alta «¡Oye, qué haces en mi mochila!» para que todo el vagón mirara.',
      },
    ],
  },

  // =========================================================================
  // ESCENA 08: El batido y el chapuzón en la piscina
  // =========================================================================
  'clip-8': {
    tabs: [
      'vocabMatchRu',
      'wordBankCloze',
      'spotError',
      'reactionModels',
      'reactionScenarios',
      'stillCarousel',
    ],
    vocabMatchRu: [
      {
        id: 'c8-vm-1',
        es: 'tirar encima',
        ru: 'вылить / пролить прямо на кого-то',
      },
      {
        id: 'c8-vm-2',
        es: 'el daño ya está hecho',
        ru: 'дело уже сделано (обратного пути нет)',
      },
      {
        id: 'c8-vm-3',
        es: 'estar helada (el agua)',
        ru: 'быть ледяной (о воде)',
      },
      {
        id: 'c8-vm-4',
        es: 'la circulación',
        ru: 'кровообращение',
      },
      {
        id: 'c8-vm-5',
        es: 'resfriarse',
        ru: 'простудиться',
      },
      {
        id: 'c8-vm-6',
        es: 'lavar la boca con jabón',
        ru: 'вымыть рот с мылом (за грубые слова)',
        registerTag: 'irónico',
      },
    ],
    wordBankCloze: {
      title: 'El batido y la piscina · Completa con las mismas palabras',
      template:
        'Harta de sus comentarios, Babi le {{0}} el batido a Hache. Él la carga al hombro diciendo que «{{1}}» y la lanza a la piscina. Ella grita que el agua {{2}}, pero Hache bromea con que el frío es bueno para {{3}} y le pregunta si quiere una toalla para no {{4}}. Cuando ella le insulta, él promete {{5}} la próxima vez.',
      answers: [
        'tira encima',
        'el daño ya está hecho',
        'está helada',
        'la circulación',
        'resfriarse',
        'lavarle la boca con jabón',
      ],
      extraDistractors: ['paga semanal', 'dar la fuga'],
    },
    spotError: [
      {
        id: 'c8-err-1',
        wrongSentence: '¡Lo siento, te tiré el batido arriba!',
        wrongFragment: 'tiré el batido arriba',
        options: ['tiré el batido encima', 'tiré el batido dentro', 'tiré el batido detrás'],
        correct: 'tiré el batido encima',
        correctSentence: '¡Lo siento, te tiré el batido encima!',
        explanationEs: 'Cuando un líquido o un objeto cae sobre alguien, en español usamos «tirar encima», no «arriba».',
      },
      {
        id: 'c8-err-2',
        wrongSentence: '¡Estás loco! ¡El agua es helada y llevo un Valentino!',
        wrongFragment: 'es helada',
        options: ['está helada', 'tiene helada', 'hace helada'],
        correct: 'está helada',
        correctSentence: '¡Estás loco! ¡El agua está helada y llevo un Valentino!',
        explanationEs: 'Para la temperatura momentánea del agua o de una bebida se usa siempre «estar» («está helada»).',
      },
      {
        id: 'c8-err-3',
        wrongSentence: '¿Te traigo una toalla? No te vas a resfriar.',
        wrongFragment: 'No te vas a resfriar',
        options: ['No te vayas a resfriar', 'No te fueras a resfriar', 'No te irás a resfriar'],
        correct: 'No te vayas a resfriar',
        correctSentence: '¿Te traigo una toalla? No te vayas a resfriar.',
        explanationEs: 'La advertencia coloquial «no vaya(s) a + infinitivo» siempre lleva presente de subjuntivo («no te vayas a resfriar»).',
      },
      {
        id: 'c8-err-4',
        wrongSentence: 'Recuérdame la próxima vez que nos bañamos juntos lavarte la boca con jabón.',
        wrongFragment: 'que nos bañamos juntos',
        options: ['que nos bañemos juntos', 'que nos bañaremos juntos', 'que nos bañábamos juntos'],
        correct: 'que nos bañemos juntos',
        correctSentence: 'Recuérdame la próxima vez que nos bañemos juntos lavarte la boca con jabón.',
        explanationEs: '«La próxima vez que...» refiere a una acción futura y exige presente de subjuntivo («nos bañemos»).',
      },
    ],
    reactionModels: {
      introEs:
        '¿Qué pasa cuando alguien te provoca en una fiesta o te gasta una broma pesada como tirarte a la piscina delante de todos? Observa cómo reaccionan estas personas:',
      stories: [
        {
          id: 'c8-rm-1',
          person: 'Elena',
          toneLabel: 'Límites claros',
          storyEs:
            'Cuando un desconocido empezó a hacer comentarios burlones en la fiesta, Elena puso límites con firmeza y se apartó antes de entrar en su juego.',
          keyPhraseEs: 'poner límites con firmeza',
          keyPhraseRu: 'твёрдо обозначить границы',
          image: storyElenaLimitsImg,
          imageAlt: 'Ilustración de Elena poniendo límites con firmeza en una fiesta de jardín',
        },
        {
          id: 'c8-rm-2',
          person: 'Diego',
          toneLabel: 'Enfado total',
          storyEs:
            'Cuando un invitado empujó a Diego al agua helada vestido con su ropa nueva, perdió los nervios y montó una discusión delante de toda la terraza.',
          keyPhraseEs: 'perder los nervios',
          keyPhraseRu: 'выйти из себя, потерять самообладание',
          image: reactPartySplashImg,
          imageAlt: 'Ilustración de una escena tensa junto a una piscina iluminada en una fiesta nocturna',
        },
        {
          id: 'c8-rm-3',
          person: 'Lucía',
          toneLabel: 'Quitar tensión',
          storyEs:
            'Cuando a Lucía le tiraron una bebida encima por accidente en la fiesta, decidió tomárselo con humor para no arruinar su noche.',
          keyPhraseEs: 'tomárselo con humor',
          keyPhraseRu: 'отнестись к этому с юмором',
          image: sitPartyFriendsImg,
          imageAlt: 'Ilustración de invitados relajados conversando en una terraza mediterránea al anochecer',
        },
        {
          id: 'c8-rm-4',
          person: 'Andrés',
          toneLabel: 'Cortar por lo sano',
          storyEs:
            'Cuando la broma del batido y la piscina se descontroló en el jardín, Andrés cortó por lo sano y pidió que llamaran a la policía.',
          keyPhraseEs: 'cortar por lo sano',
          keyPhraseRu: 'решительно пресечь, положить этому конец',
          image: sitPoolSplashImg,
          imageAlt: 'Ilustración de una piscina en un jardín mediterráneo',
        },
      ],
      miniQuizTitleEs: 'Práctica rápida · Asocia cada actitud con su expresión',
      miniQuiz: [
        {
          id: 'c8-rmq-1',
          promptEs: 'En vez de enfadarse por la broma, se echó a reír y pidió una toalla. Ella decidió...',
          options: ['tomárselo con humor', 'perder los nervios', 'cortar por lo sano'],
          correct: 'tomárselo con humor',
          explanationEs: 'Reaccionar sin rabia y con una sonrisa ante un contratiempo es «tomárselo con humor».',
        },
        {
          id: 'c8-rmq-2',
          promptEs: 'Empezó a gritar descontrolado porque no soportaba la falta de respeto. Él...',
          options: ['perdió los nervios', 'puso límites con firmeza', 'se lo tomó con humor'],
          correct: 'perdió los nervios',
          explanationEs: 'Perder el control por la rabia o el estrés es «perder los nervios».',
        },
        {
          id: 'c8-rmq-3',
          promptEs: 'Explicó con voz serena pero decidida qué estaba permitido en su casa y qué no. Ella...',
          options: ['puso límites con firmeza', 'perdió los nervios', 'tiró el batido encima'],
          correct: 'puso límites con firmeza',
          explanationEs: 'Marcar hasta dónde pueden llegar los demás sin gritar es «poner límites con firmeza».',
        },
      ],
    },
    reactionScenarios: [
      {
        id: 'c8-rs-1',
        badgeEs: 'Escena 1 · La broma de la piscina',
        situationEs:
          'Estás en una fiesta elegante con tu mejor vestido y, tras una discusión, alguien te carga al hombro y te lanza a la piscina helada delante de todos.',
        questionEs: '¿Cómo reaccionarías tú delante de todos?',
        image: reactPartySplashImg,
        imageAlt: 'Ilustración de una invitada empapada junto a una piscina iluminada en una fiesta nocturna',
        starterChips: [
          'Sinceramente, perdería los nervios y...',
          'Me daría tanta vergüenza que...',
          'Le pondría límites con firmeza y le diría...',
          'Nunca podría tomármelo con humor porque...',
        ],
        modelAnswerEs:
          'Me enfadaría muchísimo y le pondría límites con firmeza delante de todos; una broma deja de ser graciosa cuando humilla a otra persona.',
      },
      {
        id: 'c8-rs-2',
        badgeEs: 'Escena 2 · Provocaciones en una fiesta',
        situationEs:
          'Un chico que acabas de conocer no para de llamarte «estiradilla» y provocarte con comentarios irónicos delante de tus amigos.',
        questionEs: '¿Qué le responderías tú en esa situación?',
        image: sitPartyFriendsImg,
        imageAlt: 'Ilustración de una terraza mediterránea con invitados durante una fiesta al anochecer',
        starterChips: [
          'Cortaría por lo sano y me iría con mis amigos...',
          'No le tiraría nada encima porque...',
          'Le pondría límites con firmeza diciendo...',
          'Intentaría tomármelo con humor para que...',
        ],
        modelAnswerEs:
          'Cortaría por lo sano y me alejaría: tirarle el batido solo hace que la pelea escale, y quien busca provocar suele cansarse si no le haces caso.',
      },
      {
        id: 'c8-rs-3',
        badgeEs: 'Escena 3 · Presión del grupo',
        situationEs:
          'En una fiesta junto a la piscina, unos conocidos empiezan a burlarse de un invitado para parecer graciosos y nadie interviene.',
        questionEs: '¿Intervendrías tú para defenderlo?',
        image: sitPoolSplashImg,
        imageAlt: 'Ilustración de una piscina turquesa soleada en un jardín mediterráneo',
        starterChips: [
          'Me encararía con ellos y les diría...',
          'Le llevaría una toalla y ayudaría a...',
          'No podría quedarme callado/a si...',
          'Cortaría por lo sano antes de que...',
        ],
        modelAnswerEs:
          'No me quedaría callado: me acercaría a esa persona para sacarla de esa situación y les diría a los otros que dejen de molestar.',
      },
    ],
  },

  // =========================================================================
  // ESCENA 09: El destrozo del coche y la pelea fuera de la fiesta
  // =========================================================================
  'clip-9': {
    tabs: [
      'vocabMatchRu',
      'wordBankCloze',
      'spotError',
      'reactionModels',
      'reactionScenarios',
      'stillCarousel',
    ],
    vocabMatchRu: [
      {
        id: 'c9-vm-1',
        es: 'ser un montaje',
        ru: 'быть подстроенным, инсценировкой',
      },
      {
        id: 'c9-vm-2',
        es: 'destrozar',
        ru: 'разгромить, разнести вдребезги',
      },
      {
        id: 'c9-vm-3',
        es: 'darse a la fuga',
        ru: 'скрыться с места происшествия, сбежать',
      },
      {
        id: 'c9-vm-4',
        es: 'estropear la fiesta',
        ru: 'испортить вечеринку',
      },
      {
        id: 'c9-vm-5',
        es: '¡déjalo en paz!',
        ru: 'оставь его в покое!',
      },
      {
        id: 'c9-vm-6',
        es: 'despedirse',
        ru: 'прощаться, уходить попрощавшись',
      },
    ],
    wordBankCloze: {
      title: 'Caos fuera de la fiesta · Completa con las mismas palabras',
      template:
        'Chico confiesa a Babi que todo había sido {{0}} para poder estar con ella, pero la pandilla acaba {{1}} la casa y el coche de su padre. Hache acorrala a Chico por llamar a la policía e intentar {{2}}, y le obliga a prometer que no volverá a {{3}}. Babi grita «¡{{4}}!», y cuando Chico huye en coche, Hache dice que también se va {{5}}.',
      answers: [
        'un montaje',
        'destrozando',
        'darse a la fuga',
        'estropear la fiesta',
        'Déjalo en paz',
        'despidiendo',
      ],
      extraDistractors: ['lavar la boca', 'paga semanal'],
    },
    spotError: [
      {
        id: 'c9-err-1',
        wrongSentence: '¿Lo siento por llamar a la policía o por dar a la fuga?',
        wrongFragment: 'dar a la fuga',
        options: ['darte a la fuga', 'dando a la fuga', 'darse fuga'],
        correct: 'darte a la fuga',
        correctSentence: '¿Lo siento por llamar a la policía o por darte a la fuga?',
        explanationEs: 'La expresión correcta siempre es pronominal: «darse a la fuga» (aquí en 2.ª persona: «darte a la fuga»).',
      },
      {
        id: 'c9-err-2',
        wrongSentence: 'No volveré a estropear la fiesta a la gente que sabe divertirse... ¡Déjale en paz!',
        wrongFragment: '¡Déjale en paz!',
        options: ['¡Déjalo en paz!', '¡Déjaselo en paz!', '¡Dejarlo en paz!'],
        correct: '¡Déjalo en paz!',
        correctSentence: '¡Déjalo en paz, animal! ¡Bruto!',
        explanationEs: 'El complemento directo de «dejar en paz» es «lo» (a él), aunque en España se oye leísmo, la forma estándar es «déjalo en paz».',
      },
      {
        id: 'c9-err-3',
        wrongSentence: '¡Están locos! ¡Podrían habernos matando!',
        wrongFragment: 'habernos matando',
        options: ['habernos matado', 'haber matarnos', 'habernos matar'],
        correct: 'habernos matado',
        correctSentence: '¡Están locos! ¡Podrían habernos matado!',
        explanationEs: 'El infinitivo compuesto se forma con «haber + participio» («habernos matado»), nunca con gerundio.',
      },
      {
        id: 'c9-err-4',
        wrongSentence: 'Mira, tu novio se ha ido. Pues yo también me voy despidiendo a ti.',
        wrongFragment: 'me voy despidiendo a ti',
        options: ['me voy despidiendo', 'me voy despedir', 'voy despidiendo'],
        correct: 'me voy despidiendo',
        correctSentence: 'Mira, tu novio se ha ido. Pues yo también me voy despidiendo.',
        explanationEs: '«Ir + gerundio» («me voy despidiendo») indica que alguien empieza a marcharse; si se menciona la persona se usa «de» («despedirse de alguien»), nunca «a».',
      },
    ],
    reactionModels: {
      introEs:
        'Ver que alguien te miente con un montaje o te deja tirado en mitad de la noche pone a prueba tu criterio y tu prudencia. Mira cómo reaccionan estas personas:',
      stories: [
        {
          id: 'c9-rm-1',
          person: 'Clara',
          toneLabel: 'Prudencia',
          storyEs:
            'Cuando se quedó sin transporte tras una discusión nocturna y un desconocido ofreció llevarla, Clara desconfió por seguridad y prefirió llamar a su hermana.',
          keyPhraseEs: 'desconfiar por seguridad',
          keyPhraseRu: 'не доверять из соображений безопасности',
          image: reactNightRoadImg,
          imageAlt: 'Ilustración de Clara al anochecer junto a una carretera arbolada',
        },
        {
          id: 'c9-rm-2',
          person: 'Marcos',
          toneLabel: 'Flexibilidad',
          storyEs:
            'Aunque estaba furioso después de la pelea en la fiesta, Marcos se tragó el orgullo y pidió ayuda para volver a casa sano y salvo.',
          keyPhraseEs: 'tragarse el orgullo',
          keyPhraseRu: 'переступить через гордость',
          image: sitEveningWalkImg,
          imageAlt: 'Ilustración de una calle mediterránea tranquila al atardecer',
        },
        {
          id: 'c9-rm-3',
          person: 'Nuria',
          toneLabel: 'Condiciones claras',
          storyEs:
            'Nuria aceptó que un conocido la acercara a casa tras el susto, pero puso una condición clara: ir despacio y compartir su ubicación con una amiga.',
          keyPhraseEs: 'poner una condición clara',
          keyPhraseRu: 'поставить чёткое условие',
          image: sitTrafficLoveImg,
          imageAlt: 'Ilustración de una moto y coches en una avenida mediterránea',
        },
        {
          id: 'c9-rm-4',
          person: 'Tomás',
          toneLabel: 'Independencia',
          storyEs:
            'Cuando su amigo arrancó el coche y lo dejó tirado de noche, Tomás se mantuvo firme, buscó una calle iluminada y pidió un taxi oficial.',
          keyPhraseEs: 'mantenerse firme',
          keyPhraseRu: 'стоять на своём, не поддаваться',
          image: sitCafeChatImg,
          imageAlt: 'Ilustración de una calle iluminada junto a una cafetería al anochecer',
        },
      ],
      miniQuizTitleEs: 'Práctica rápida · Elige la reacción que describe cada caso',
      miniQuiz: [
        {
          id: 'c9-rmq-1',
          promptEs: 'Dejó a un lado el enfado porque vio que era la opción más sensata para no quedarse sola de noche. Ella...',
          options: ['se tragó el orgullo', 'se mantuvo firme', 'desconfió por seguridad'],
          correct: 'se tragó el orgullo',
          explanationEs: 'Aceptar algo que no querías por orgullo, pensando con cabeza, es «tragarse el orgullo».',
        },
        {
          id: 'c9-rmq-2',
          promptEs: 'Dijo «sí, voy contigo, pero solo si me llevas directa a casa sin correr». Ella...',
          options: ['puso una condición clara', 'se tragó el orgullo', 'perdió los nervios'],
          correct: 'puso una condición clara',
          explanationEs: 'Aceptar una propuesta fijando reglas concretas es «poner una condición clara».',
        },
        {
          id: 'c9-rmq-3',
          promptEs: 'No quiso subir al coche de alguien que no conocía bien, aunque tuviera mucha prisa. Él...',
          options: ['desconfió por seguridad', 'se tragó el orgullo', 'pidió ayuda a gritos'],
          correct: 'desconfió por seguridad',
          explanationEs: 'Ser cauteloso con desconocidos para protegerse es «desconfiar por seguridad».',
        },
      ],
    },
    reactionScenarios: [
      {
        id: 'c9-rs-1',
        badgeEs: 'Escena 1 · Abandonada de noche',
        situationEs:
          'Tras una pelea y el destrozo del coche fuera de la fiesta, tu pareja arranca y se marcha dejándote sola en la carretera. El único que queda cerca es el chico al que acabas de gritar «¡Te odio!».',
        questionEs: '¿Qué harías tú en ese momento?',
        image: reactNightRoadImg,
        imageAlt: 'Ilustración de una chica al anochecer en una carretera arbolada mientras una moto se detiene cerca',
        starterChips: [
          'En esa situación me tragaría el orgullo y...',
          'Desconfiaría por seguridad, así que...',
          'Aceptaría ayuda solo si pongo una condición clara...',
          'Me mantendría firme y preferiría llamar a...',
        ],
        modelAnswerEs:
          'Primero intentaría llamar a mis padres o pedir un taxi desde un lugar seguro; solo aceptaría ayuda de alguien con quien acabo de discutir si no quedara ninguna otra opción.',
      },
      {
        id: 'c9-rs-2',
        badgeEs: 'Escena 2 · Tu pareja huye y te deja tirado/a',
        situationEs:
          'Alguien que te gusta organiza un «montaje» que sale fatal, se asusta cuando aparece un problema y huye en su coche dejándote solo/a lejos de casa.',
        questionEs: '¿Qué le dirías tú al día siguiente?',
        image: sitEveningWalkImg,
        imageAlt: 'Ilustración de una calle mediterránea al atardecer con luces cálidas',
        starterChips: [
          'Le diría con calma que me ha decepcionado...',
          'Me mantendría firme y no le perdonaría tan rápido...',
          'Le pondría una condición clara para el futuro...',
          'Cortaría la relación si vuelve a dejarme tirado/a...',
        ],
        modelAnswerEs:
          'Le diría claramente que el miedo se entiende, pero nunca se deja tirada a una persona sola por la noche; para mí eso rompe la confianza por completo.',
      },
      {
        id: 'c9-rs-3',
        badgeEs: 'Escena 3 · Parar una pelea',
        situationEs:
          'Estás fuera de una fiesta y ves que un grupo está destrozando un coche y acorralando a alguien para humillarlo.',
        questionEs: '¿Cómo actuarías tú en esa situación?',
        image: sitTrafficLoveImg,
        imageAlt: 'Ilustración de una moto y coches en una calle de Barcelona',
        starterChips: [
          'Llamaría enseguida a la policía desde un sitio seguro...',
          'Intentaría mantener la calma y pedir ayuda a...',
          'No me acercaría demasiado por seguridad, pero...',
          'Me daría mucha rabia ver que destrozan el coche...',
        ],
        modelAnswerEs:
          'Llamaría a emergencias inmediatamente y buscaría ayuda de más gente sin ponerme en peligro físico: enfrentarse solo a un grupo violento puede acabar muy mal.',
      },
    ],
  },

  // =========================================================================
  // ESCENA 10: De vuelta a casa en moto y la llegada ante mamá
  // =========================================================================
  'clip-10': {
    tabs: ['sortColumns', 'spotError', 'translationWheel', 'stillCarousel'],
    sortColumns: {
      instruction:
        'Clasifica cada frase o actitud de la escena según pertenezca al lado provocador/protector de Hache o a la reacción de Babi y su madre Rafaela.',
      columns: [
        {
          id: 'hache-moto',
          title: 'Hache en la moto y ante Rafaela',
          subtitle: 'Ironía, defensa y complicidad',
        },
        {
          id: 'babi-rafaela',
          title: 'Babi y su madre Rafaela',
          subtitle: 'Nervios, primera vez en moto y castigo',
        },
      ],
      cards: [
        { id: 'c10-sc-1', text: 'Mañana te arrepentirías de no haber sido coherente.', columnId: 'hache-moto' },
        { id: 'c10-sc-2', text: 'Perdona, es que nunca había montado en moto.', columnId: 'babi-rafaela' },
        { id: 'c10-sc-3', text: 'Espera, que me ahogo. Me estás apretando demasiado.', columnId: 'hache-moto' },
        { id: 'c10-sc-4', text: '¡Babi! ¿Has venido en esa moto?', columnId: 'babi-rafaela' },
        { id: 'c10-sc-5', text: 'El chico que la llevaba la dejó tirada y tuvo que venir conmigo.', columnId: 'hache-moto' },
        { id: 'c10-sc-6', text: '¡Las dos sin teléfono durante una semana!', columnId: 'babi-rafaela' },
      ],
    },
    spotError: [
      {
        id: 'c10-err-1',
        wrongSentence: 'Mañana te arrepentirías por no haber sido coherente.',
        wrongFragment: 'te arrepentirías por',
        options: ['te arrepentirías de', 'te arrepentirías en', 'te arrepentirías con'],
        correct: 'te arrepentirías de',
        correctSentence: 'Mañana te arrepentirías de no haber sido coherente.',
        explanationEs: 'El verbo «arrepentirse» rige siempre la preposición «de» («arrepentirse de algo»).',
      },
      {
        id: 'c10-err-2',
        wrongSentence: 'Perdona, es que nunca había montado a moto.',
        wrongFragment: 'montado a moto',
        options: ['montado en moto', 'montado con moto', 'montado por moto'],
        correct: 'montado en moto',
        correctSentence: 'Perdona, es que nunca había montado en moto.',
        explanationEs: 'Para medios de transporte usamos «montar en» («montar en moto / en bici / en barco»).',
      },
      {
        id: 'c10-err-3',
        wrongSentence: '¿No te dije que te quedabas con tu hermana?',
        wrongFragment: 'que te quedabas',
        options: ['que te quedaras', 'que te quedas', 'que te quedarás'],
        correct: 'que te quedaras',
        correctSentence: '¿No te dije que te quedaras con tu hermana?',
        explanationEs: 'Cuando «decir que» transmite una orden en pasado, exige imperfecto de subjuntivo («te quedaras»).',
      },
      {
        id: 'c10-err-4',
        wrongSentence: 'Eres igualita de tu madre. Una gruñona.',
        wrongFragment: 'igualita de tu madre',
        options: ['igualita a tu madre', 'igualita con tu madre', 'igualita por tu madre'],
        correct: 'igualita a tu madre',
        correctSentence: 'Eres igualita a tu madre. Una gruñona.',
        explanationEs: '«Igual / igualito» siempre se construye con la preposición «a» («igualita a tu madre»).',
      },
    ],
  },

  // =========================================================================
  // ESCENA 11: Hache de «héroe», Álex y la espera frente al colegio
  // =========================================================================
  'clip-11': {
    tabs: ['vocabMatch', 'buildSentence', 'dilemmaCards', 'stillCarousel'],
    buildSentence: [
      {
        id: 'c11-bs-1',
        hintRu: 'Мы с подругами говорим, что это Аче от слова «герой». Он выглядит так, будто спас бы тебе жизнь.',
        chunks: ['Mis amigas y yo decimos', 'que es Hache de «héroe».', 'Tiene pinta de que', 'te salvaría la vida.'],
        correctSentence: 'Mis amigas y yo decimos que es Hache de «héroe». Tiene pinta de que te salvaría la vida.',
      },
      {
        id: 'c11-bs-2',
        hintRu: 'Алекс, мне нужно, чтобы ты одолжил мне четыреста евро.',
        chunks: ['Álex,', 'necesito que', 'me prestes', 'cuatrocientos euros.'],
        correctSentence: 'Álex, necesito que me prestes cuatrocientos euros.',
      },
      {
        id: 'c11-bs-3',
        hintRu: 'Да ты же совсем на мели! — Она сказала, что угощает сама.',
        chunks: ['Pero si estás', 'sin blanca.', '— Dijo que', 'invitaba ella.'],
        correctSentence: 'Pero si estás sin blanca. — Dijo que invitaba ella.',
      },
      {
        id: 'c11-bs-4',
        hintRu: 'Его друг бросил меня в бассейн и разбил машину Чико.',
        chunks: ['Su amigo', 'me tiró a la piscina', 'y destrozó', 'el coche de Chico.'],
        correctSentence: 'Su amigo me tiró a la piscina y destrozó el coche de Chico.',
      },
    ],
  },

  // =========================================================================
  // ESCENA 12: A la salida del instituto y las familias en casa
  // =========================================================================
  'clip-12': {
    tabs: ['flipCards', 'wordBankCloze', 'situationFlip', 'stillCarousel'],
    flipCards: [
      {
        id: 'c12-fc-1',
        es: 'resulta que...',
        ru: 'оказывается, что... / дело в том, что...',
        exampleEs: 'Pues resulta que esa chica es mi mejor amiga.',
      },
      {
        id: 'c12-fc-2',
        es: 'deber una (a alguien)',
        ru: 'быть в долгу перед кем-то (разг.)',
        exampleEs: 'Me debes una. ¿Nos vamos a comer?',
        registerTag: 'coloquial',
      },
      {
        id: 'c12-fc-3',
        es: 'recuperar parte del dinero',
        ru: 'вернуть часть денег',
        exampleEs: 'Pero invita él, así recupero parte de mi dinero.',
      },
      {
        id: 'c12-fc-4',
        es: 'darse un baño de espuma',
        ru: 'принять пенную ванну (здесь: ирония о бассейне)',
        exampleEs: '¿Verdad que tú y yo nos dimos un baño de espuma ayer?',
        registerTag: 'irónico',
      },
      {
        id: 'c12-fc-5',
        es: 'sacar matrícula (de honor)',
        ru: 'получить высший балл с отличием',
        exampleEs: '¿Qué nota vas a sacar en física? — Matrícula, seguro.',
      },
      {
        id: 'c12-fc-6',
        es: 'abrigarse bien',
        ru: 'тепло одеться, укутаться',
        exampleEs: 'Abrígate bien si sales, que hace mucho frío.',
      },
    ],
    wordBankCloze: {
      title: 'A la salida de clase y en casa · Completa con las expresiones de la escena',
      template:
        'Hache dice que solo acompaña a Pollo, pero Babi le recuerda que {{0}} Katina es su mejor amiga. Katina acepta comer con Pollo para {{1}} de lo que le robó. Antes de irse, Hache provoca a Babi hablando del «{{2}}» de ayer. Ya por la noche, en casa de Babi, ella asegura que va a {{3}} en física y su madre le pide que se {{4}} porque hace frío; mientras, en casa de Hache, su madre sigue {{5}}.',
      answers: [
        'resulta que',
        'recuperar parte del dinero',
        'baño de espuma',
        'sacar matrícula',
        'abrigue bien',
        'de viaje',
      ],
      extraDistractors: ['darse a la fuga', 'ser un montaje'],
    },
    situationFlip: [
      {
        id: 'c12-sf-1',
        situationRu: 'Вы рассказываете другу неожиданный поворот: оказывается, новый сосед — брат вашей подруги.',
        targetPhraseEs: 'resulta que...',
        answerEs: '¡No te lo vas a creer! Resulta que el vecino nuevo es el hermano de mi amiga.',
        altAnswerEs: 'Al final resulta que lo conocíamos desde el instituto.',
        image: sitCafeChatImg,
        imageAlt: 'Ilustración de una terraza acogedora donde dos amigos charlan tomando café',
      },
      {
        id: 'c12-sf-2',
        situationRu: 'Вы выручили друга и с улыбкой говорите, что теперь он у вас в долгу — например, угощает обедом.',
        targetPhraseEs: 'me debes una',
        answerEs: 'Te he salvado la mañana, así que me debes una: hoy invitas tú a comer.',
        altAnswerEs: 'Bueno, trato hecho, pero me debes una cena.',
        image: sitEveningWalkImg,
        imageAlt: 'Ilustración de dos amigos paseando por una calle soleada de Barcelona',
      },
      {
        id: 'c12-sf-3',
        situationRu: 'Мама провожает вас на улицу зимой и напоминает тепло одеться, потому что на улице мороз.',
        targetPhraseEs: 'abrigarse bien',
        answerEs: 'Abrígate bien si sales esta noche, que hace muchísimo frío.',
        altAnswerEs: 'No salgas sin bufanda; abrígate bien para no resfriarte.',
        image: charRafaelaImg,
        imageAlt: 'Fotograma de Rafaela hablando con Babi en casa con gesto protector y exigente',
      },
      {
        id: 'c12-sf-4',
        situationRu: 'После сложного экзамена вы уверены, что получите высший балл с отличием.',
        targetPhraseEs: 'sacar matrícula',
        answerEs: 'He estudiado tanto que creo que voy a sacar matrícula en física.',
        altAnswerEs: 'Con lo bien que te ha salido el examen, sacas matrícula seguro.',
        image: sitTrafficLoveImg,
        imageAlt: 'Ilustración de una calle luminosa de Barcelona con ambiente estudiantil',
      },
    ],
  },

  // =========================================================================
  // ESCENA 13: Las carreras siamesas en el puerto y el desafío
  // =========================================================================
  'clip-13': {
    tabs: ['sortColumns', 'listenChoose', 'spotError', 'stillCarousel'],
    sortColumns: {
      instruction:
        'Clasifica cada frase o situación según corresponda a la amistad/cuidado entre Babi y Katina o al desafío entre Babi, Hache y Mara en el puerto.',
      columns: [
        {
          id: 'amigas',
          title: 'Babi y Katina',
          subtitle: 'Cubrir a una amiga y cuidar de ella',
        },
        {
          id: 'desafio',
          title: 'Desafío en las carreras',
          subtitle: 'Juicio, orgullo y carrera siamesa',
        },
      ],
      cards: [
        { id: 'c13-sc-1', text: 'Le dije a tu madre que estabas dormida y se lo creyó.', columnId: 'amigas' },
        { id: 'c13-sc-2', text: 'No serás tan chulo delante del juez.', columnId: 'desafio' },
        { id: 'c13-sc-3', text: 'Mañana pasa a recogerte a las siete para los análisis.', columnId: 'amigas' },
        { id: 'c13-sc-4', text: 'Estarás tan loca por mí que harás cualquier cosa por salvarme.', columnId: 'desafio' },
        { id: 'c13-sc-5', text: '¿Por qué tienes el móvil apagado?', columnId: 'amigas' },
        { id: 'c13-sc-6', text: 'Dame tu cinturón. — ¡Babi, no! ¿Estás loca?', columnId: 'desafio' },
      ],
    },
    listenChoose: [
      {
        id: 'c13-lc-1',
        trackTitle: 'Audio 1 · Roja como un tomate',
        audioScriptEs:
          'Babi asegura que ni siquiera sabía que Hache estaba en el puerto, pero él se ríe y le pregunta por qué está roja como un tomate.',
        questionEs: '¿Qué significa estar «rojo como un tomate»?',
        options: [
          'Tener mucha hambre y querer comer pizza.',
          'Sonrojarse intensamente por vergüenza, nervios o emoción.',
          'Estar quemado por el sol de la playa.',
        ],
        correct: 'Sonrojarse intensamente por vergüenza, nervios o emoción.',
        explanationEs: '«Ponerse / estar rojo como un tomate» es una comparación muy usada en español para indicar que alguien se ha sonrojado mucho.',
      },
      {
        id: 'c13-lc-2',
        trackTitle: 'Audio 2 · Delante del juez',
        audioScriptEs:
          'Babi le advierte a Hache que no será tan chulo delante del juez porque declaró que fue él quien le rompió la nariz al señor Santamaría.',
        questionEs: '¿Cómo reacciona Hache ante la amenaza de poder ir a la cárcel?',
        options: [
          'Se asusta y le pide perdón de rodillas.',
          'Se muestra seguro y apuesta a que el día del juicio ella lo salvará por amor.',
          'Se enfada con Pollo y suspende la carrera.',
        ],
        correct: 'Se muestra seguro y apuesta a que el día del juicio ella lo salvará por amor.',
        explanationEs: 'Hache mantiene su actitud desafiante y le dice: «estarás tan loca por mí que harás cualquier cosa por salvarme».',
      },
      {
        id: 'c13-lc-3',
        trackTitle: 'Audio 3 · Dame tu cinturón',
        audioScriptEs:
          'Babi rechaza correr detrás de Hache, pero en cuanto Mara sube a la moto de él, Babi le pide el cinturón a Katina para participar en la carrera siamesa.',
        questionEs: '¿Qué impulsa a Babi a pedir el cinturón a Katina pese a la advertencia de su amiga?',
        options: [
          'El orgullo, los celos y las ganas de aceptar el desafío.',
          'Que se le ha roto el pantalón y necesita sujetarlo.',
          'Que Katina la ha convencido para competir juntas.',
        ],
        correct: 'El orgullo, los celos y las ganas de aceptar el desafío.',
        explanationEs: 'Al ver a Mara subir detrás de Hache, Babi actúa por impulso y decide subirse también a una moto para demostrar que no tiene miedo.',
      },
    ],
    spotError: [
      {
        id: 'c13-err-1',
        wrongSentence: '¡Qué alegría que has venido a las carreras!',
        wrongFragment: 'que has venido',
        options: ['que hayas venido', 'que vienes', 'que vendrás'],
        correct: 'que hayas venido',
        correctSentence: '¡Qué alegría que hayas venido a las carreras!',
        explanationEs: 'Las expresiones de sentimiento con «¡Qué alegría que...!» exigen subjuntivo («hayas venido»).',
      },
      {
        id: 'c13-err-2',
        wrongSentence: 'Dudo que yo como las pizzas que comes tú.',
        wrongFragment: 'que yo como',
        options: ['que yo coma', 'que yo comí', 'que yo comeré'],
        correct: 'que yo coma',
        correctSentence: 'Dudo que yo coma las pizzas que comes tú.',
        explanationEs: '«Dudar que...» expresa duda y siempre lleva subjuntivo («coma»).',
      },
      {
        id: 'c13-err-3',
        wrongSentence: 'Para entonces estarás tan loca de mí que harás cualquier cosa por salvarme.',
        wrongFragment: 'loca de mí',
        options: ['loca por mí', 'loca en mí', 'loca con mí'],
        correct: 'loca por mí',
        correctSentence: 'Para entonces estarás tan loca por mí que harás cualquier cosa por salvarme.',
        explanationEs: 'Cuando significa estar muy enamorado de alguien, la expresión es «estar loco por alguien».',
      },
      {
        id: 'c13-err-4',
        wrongSentence: '¡Babi, no! ¿Estás loca? ¡No lo haces!',
        wrongFragment: '¡No lo haces!',
        options: ['¡No lo hagas!', '¡No lo haz!', '¡No lo harás!'],
        correct: '¡No lo hagas!',
        correctSentence: '¡Babi, no! ¿Estás loca? ¡No lo hagas!',
        explanationEs: 'El imperativo negativo de «hacer» (tú) siempre usa presente de subjuntivo: «no lo hagas».',
      },
    ],
  },
};

