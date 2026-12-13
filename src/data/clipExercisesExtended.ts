import charBabiPoolImg from '../assets/images/p5_char_babi_pool.jpg';
import charBabiRoadImg from '../assets/images/p5_char_babi_road.jpg';
import charBenchFriendsImg from '../assets/images/p5_char_bench_friends.jpg';
import charHacheMaraImg from '../assets/images/p5_char_hache_mara.jpg';
import charMotoNightImg from '../assets/images/p5_char_moto_night.jpg';
import charRafaelaImg from '../assets/images/p5_char_rafaela.jpg';
import type {
  B1MatchPair,
  FilmStillTask,
  SentenceLinkPair,
  TranslationWheelPrompt,
} from './clipExercisesData';

export type ExerciseTabKey =
  | 'clip1Vocab'
  | 'vocabMatch'
  | 'sentenceLinks'
  | 'translationWheel'
  | 'trueFalse'
  | 'gapFill'
  | 'whoSaidIt'
  | 'orderEvents'
  | 'dilemmaCards'
  | 'stillCarousel';

export interface TrueFalseItem {
  id: string;
  statement: string;
  isTrue: boolean;
  explanationEs: string;
}

export interface GapFillItem {
  id: string;
  sentence: string;
  options: readonly [string, string, string];
  correct: string;
  explanationEs: string;
}

export interface WhoSaidItItem {
  id: string;
  quote: string;
  options: readonly string[];
  correct: string;
  contextEs: string;
}

export interface OrderEventItem {
  id: string;
  text: string;
  order: number;
}

export interface DilemmaCardItem {
  id: string;
  label: string;
  situation: string;
  choices: readonly string[];
  followUp: string;
}

export interface ClipExtraExercises {
  tabs: readonly ExerciseTabKey[];
  b1Vocab?: readonly B1MatchPair[];
  sentenceLinks?: readonly SentenceLinkPair[];
  translationWheel?: readonly TranslationWheelPrompt[];
  filmStillTask?: FilmStillTask;
  trueFalse?: readonly TrueFalseItem[];
  gapFill?: readonly GapFillItem[];
  whoSaidIt?: readonly WhoSaidItItem[];
  orderEvents?: readonly OrderEventItem[];
  dilemmaCards?: readonly DilemmaCardItem[];
}

export const CLIP_EXTENDED_EXERCISES: Record<string, ClipExtraExercises> = {
  // =========================================================================
  // SCENES 01–07: Distinct, non-repetitive exercise sets
  // =========================================================================
  'clip-1': {
    tabs: ['clip1Vocab', 'orderEvents', 'translationWheel', 'stillCarousel'],
    orderEvents: [
      {
        id: 'c1-ord-1',
        order: 1,
        text: 'La víctima declara ante el tribunal que el acusado la golpeó violentamente.',
      },
      {
        id: 'c1-ord-2',
        order: 2,
        text: 'La jueza conmuta la pena de cárcel por una multa económica porque no hay antecedentes.',
      },
      {
        id: 'c1-ord-3',
        order: 3,
        text: 'A la salida, el abogado le advierte a Hache que tenga mucho cuidado a partir de ese momento.',
      },
      {
        id: 'c1-ord-4',
        order: 4,
        text: 'El padre le dice que su madre está de viaje y Hache se marcha a toda velocidad en su moto.',
      },
    ],
  },

  'clip-2': {
    tabs: ['vocabMatch', 'gapFill', 'stillCarousel'],
    gapFill: [
      {
        id: 'c2-gf-1',
        sentence: '______ ocurre algo inesperado y notas que tu vida va a cambiar.',
        options: ['De repente', 'Sin embargo', 'Apenas'],
        correct: 'De repente',
        explanationEs: '«De repente» expresa que algo sucede de forma súbita e inesperada.',
      },
      {
        id: 'c2-gf-2',
        sentence: 'Los coches se detienen en medio de un gran ______ en la avenida.',
        options: ['atasco', 'tribunal', 'velatorio'],
        correct: 'atasco',
        explanationEs: '«Atasco» es la retención de vehículos que bloquea el tráfico.',
      },
      {
        id: 'c2-gf-3',
        sentence: 'A partir de aquel cruce de miradas, nada ______ ser igual.',
        options: ['volverá a', 'dejará de', 'acabará por'],
        correct: 'volverá a',
        explanationEs: 'La perífrasis «volver a + infinitivo» indica repetir un estado o acción anterior.',
      },
      {
        id: 'c2-gf-4',
        sentence: 'Cuando ves a alguien y sientes una atracción instantánea, se llama tener un ______.',
        options: ['flechazo', 'despacho', 'aviso'],
        correct: 'flechazo',
        explanationEs: '«Flechazo» significa enamoramiento súbito a primera vista.',
      },
    ],
  },

  'clip-3': {
    tabs: ['trueFalse', 'sentenceLinks', 'dilemmaCards', 'stillCarousel'],
    trueFalse: [
      {
        id: 'c3-tf-1',
        statement: 'Babi duda mucho cuando el profesor le pregunta sobre la literatura en clase.',
        isTrue: false,
        explanationEs: 'Falso: Babi responde con seguridad y soltura porque es una alumna muy aplicada.',
      },
      {
        id: 'c3-tf-2',
        statement: 'Katina tiene una actitud mucho más rebelde y despreocupada que Babi en el instituto.',
        isTrue: true,
        explanationEs: 'Verdadero: Katina bromea, no sigue todas las normas y contrasta con la seriedad de Babi.',
      },
      {
        id: 'c3-tf-3',
        statement: 'El ambiente del colegio refleja una educación estricta y exigente.',
        isTrue: true,
        explanationEs: 'Verdadero: El uniforme, el orden y el tono del profesor muestran un colegio privado muy estricto.',
      },
      {
        id: 'c3-tf-4',
        statement: 'Babi y Katina no se llevan bien y apenas hablan fuera del aula.',
        isTrue: false,
        explanationEs: 'Falso: Son mejores amigas y tienen una gran complicidad a pesar de ser muy distintas.',
      },
    ],
    dilemmaCards: [
      {
        id: 'c3-dil-1',
        label: 'Dilema 1 · En clase',
        situation:
          'Un profesor muy estricto castiga injustamente a tu mejor amigo delante de toda la clase.',
        choices: [
          'Lo defiendo en voz alta aunque me metan en problemas.',
          'Espero a que termine la clase para hablar con el profesor en privado.',
          'No digo nada en clase, pero luego apoyo a mi amigo en el patio.',
        ],
        followUp: '¿Por qué elegirías esa reacción y qué consecuencias tendría?',
      },
      {
        id: 'c3-dil-2',
        label: 'Dilema 2 · Amistad',
        situation:
          'Tu mejor amiga tiene un carácter totalmente opuesto al tuyo y a veces te mete en líos divertidos.',
        choices: [
          'Me encanta porque me ayuda a salir de mi rutina.',
          'La quiero mucho, pero pongo límites claros cuando algo me parece peligroso.',
          'Prefiero tener amigos más parecidos a mí para evitar conflictos.',
        ],
        followUp: '¿Crees que los polos opuestos funcionan mejor en la amistad o en el amor?',
      },
      {
        id: 'c3-dil-3',
        label: 'Dilema 3 · Exigencia',
        situation:
          'Tus padres esperan que seas el estudiante perfecto, pero tú te sientes agotado por tanta presión.',
        choices: [
          'Hablo sinceramente con ellos sobre cómo me siento.',
          'Intento cumplir con todo sin quejarme para no decepcionarlos.',
          'Empiezo a saltarme normas en secreto para sentir libertad.',
        ],
        followUp: '¿Hasta qué punto la presión familiar ayuda o perjudica a los jóvenes?',
      },
    ],
  },

  'clip-4': {
    tabs: ['whoSaidIt', 'vocabMatch', 'translationWheel', 'stillCarousel'],
    whoSaidIt: [
      {
        id: 'c4-ws-1',
        quote: '«A ver si te das prisa, que vamos a llegar tarde a la fiesta.»',
        options: ['Babi', 'Daniela', 'Katina'],
        correct: 'Babi',
        contextEs: 'Babi siempre cuida los horarios y organiza los preparativos en casa.',
      },
      {
        id: 'c4-ws-2',
        quote: '«Si voy contigo, mamá me deja salir más tarde esta noche.»',
        options: ['Daniela', 'Alicia', 'Babi'],
        correct: 'Daniela',
        contextEs: 'Daniela aprovecha que su hermana mayor es responsable para conseguir permiso.',
      },
      {
        id: 'c4-ws-3',
        quote: '«Me he maquillado un poco más porque quiero impresionar a un chico.»',
        options: ['Daniela', 'Babi', 'Rafaela'],
        correct: 'Daniela',
        contextEs: 'Daniela está muy ilusionada con su primer gran plan nocturno.',
      },
      {
        id: 'c4-ws-4',
        quote: '«¿Qué hace ese motorista mirándome desde la calle otra vez?»',
        options: ['Babi', 'Katina', 'Daniela'],
        correct: 'Babi',
        contextEs: 'Babi recuerda enseguida al chico provocador del atasco de la mañana.',
      },
    ],
  },

  'clip-5': {
    tabs: ['gapFill', 'orderEvents', 'dilemmaCards', 'stillCarousel'],
    gapFill: [
      {
        id: 'c5-gf-1',
        sentence: 'Katina dejó la otra fiesta porque era un ______ y estaba llena de gente rara.',
        options: ['muermo', 'flechazo', 'atasco'],
        correct: 'muermo',
        explanationEs: 'En español coloquial de España, «un muermo» significa algo aburridísimo.',
      },
      {
        id: 'c5-gf-2',
        sentence: 'Babi aconseja a su hermana no ir ______ hacia el chico que le gusta.',
        options: ['enseguida', 'despacio', 'apenas'],
        correct: 'enseguida',
        explanationEs: '«Enseguida» significa inmediatamente, al instante.',
      },
      {
        id: 'c5-gf-3',
        sentence: 'Alicia señala que al fondo del salón están las bebidas y fuera hay una ______.',
        options: ['barra', 'puerta', 'esquina'],
        correct: 'barra',
        explanationEs: 'Una «barra» es el mostrador donde se sirven bebidas en una fiesta o bar.',
      },
      {
        id: 'c5-gf-4',
        sentence: 'El chico dice en broma que Daniela va tan ______ que casi no la reconoce.',
        options: ['maquillada', 'enfadada', 'ocupada'],
        correct: 'maquillada',
        explanationEs: '«Ir maquillada» describe llevar maquillaje en la cara.',
      },
    ],
    orderEvents: [
      {
        id: 'c5-ord-1',
        order: 1,
        text: 'Babi y Daniela llegan a la casa elegante donde se celebra el cumpleaños de Alicia.',
      },
      {
        id: 'c5-ord-2',
        order: 2,
        text: 'Daniela ve al chico que le gusta y Babi le recomienda no correr hacia él enseguida.',
      },
      {
        id: 'c5-ord-3',
        order: 3,
        text: 'Aparece Katina por sorpresa tras marcharse de otra fiesta que le pareció un muermo.',
      },
      {
        id: 'c5-ord-4',
        order: 4,
        text: 'Las amigas felicitan a Alicia y Katina propone ir a bailar con su nuevo acompañante.',
      },
    ],
    dilemmaCards: [
      {
        id: 'c5-dil-1',
        label: 'Dilema 1 · Fiesta aburrida',
        situation:
          'Llegas a una fiesta donde no conoces a casi nadie y la conversación resulta un muermo.',
        choices: [
          'Me despido educadamente pronto y busco otro plan.',
          'Intento sacar tema de conversación con la persona que parezca más simpática.',
          'Me quedo solo por compromiso con quien me invitó.',
        ],
        followUp: '¿Qué ingrediente no puede faltar para que una fiesta sea divertida?',
      },
      {
        id: 'c5-dil-2',
        label: 'Dilema 2 · Orgullo o espontaneidad',
        situation:
          'Ves en una reunión a alguien que te gusta mucho. ¿Haces caso al consejo de Babi («no vayas enseguida»)?',
        choices: [
          'Sí, prefiero esperar un poco y no parecer demasiado ansioso.',
          'No, me acerco con naturalidad y empiezo a hablar sin juegos.',
          'Espero a que la otra persona dé el primer paso.',
        ],
        followUp: '¿Te parecen útiles esas estrategias sociales o prefieres la sinceridad directa?',
      },
      {
        id: 'c5-dil-3',
        label: 'Dilema 3 · Tu cumpleaños ideal',
        situation:
          'Tienes que organizar tu próximo cumpleaños y puedes elegir el formato.',
        choices: [
          'Una cena íntima y larga con mis cuatro o cinco amigos más cercanos.',
          'Una gran fiesta con música, baile y mucha gente nueva.',
          'Una escapada de fin de semana lejos de la ciudad.',
        ],
        followUp: '¿Cuál ha sido el mejor cumpleaños que recuerdas?',
      },
    ],
  },

  'clip-6': {
    tabs: ['trueFalse', 'sentenceLinks', 'translationWheel', 'stillCarousel'],
    trueFalse: [
      {
        id: 'c6-tf-1',
        statement: 'Hache se muestra entusiasmado desde el primer segundo con la idea de ir a una fiesta de pijos.',
        isTrue: false,
        explanationEs: 'Falso: Al principio dice «Paso de fiestas de pijos», mostrando desinterés.',
      },
      {
        id: 'c6-tf-2',
        statement: 'Babi se enfada con Chico porque él utiliza la generalización «típico de las mujeres».',
        isTrue: true,
        explanationEs: 'Verdadero: Ella responde que justo ese «típico» es lo que lo estropea todo.',
      },
      {
        id: 'c6-tf-3',
        statement: 'El grupo de Hache intenta entrar fingiendo que llega el hermano de Alicia.',
        isTrue: true,
        explanationEs: 'Verdadero: Usan ese engaño, pero Alicia enseguida nota el truco porque es hija única.',
      },
      {
        id: 'c6-tf-4',
        statement: 'Alicia tenía muchas ganas de recibir a su hermano y a sus amigos en la fiesta.',
        isTrue: false,
        explanationEs: 'Falso: Alicia se sorprende porque es hija única y sabe que algo raro pasa.',
      },
    ],
  },

  'clip-7': {
    tabs: ['vocabMatch', 'whoSaidIt', 'gapFill', 'stillCarousel'],
    whoSaidIt: [
      {
        id: 'c7-ws-1',
        quote: '«¿A ti no te ha dicho tu madre que no se hurga en el bolso de las señoritas?»',
        options: ['Katina', 'Babi', 'Alicia'],
        correct: 'Katina',
        contextEs: 'Katina sorprende a Pollo registrando sus cosas en la habitación.',
      },
      {
        id: 'c7-ws-2',
        quote: '«No se puede ir por la vida con un billete de cincuenta nada más.»',
        options: ['Pollo', 'Hache', 'Chico'],
        correct: 'Pollo',
        contextEs: 'Pollo bromea con cinismo mientras se guarda el dinero de Katina.',
      },
      {
        id: 'c7-ws-3',
        quote: '«Cuando pago yo, me gusta elegir a mi acompañante.»',
        options: ['Katina', 'Alicia', 'Daniela'],
        correct: 'Katina',
        contextEs: 'Respuesta rápida e irónica de Katina cuando Pollo propone invitarla con su propio dinero.',
      },
      {
        id: 'c7-ws-4',
        quote: '«Esta mañana te escolté al colegio, como a la gente importante.»',
        options: ['Hache', 'Pollo', 'Chico'],
        correct: 'Hache',
        contextEs: 'Hache conecta el encuentro con Babi en la fiesta con el atasco de la mañana.',
      },
    ],
    gapFill: [
      {
        id: 'c7-gf-1',
        sentence: 'Katina no puede coger su bolso porque Pollo se le ha ______.',
        options: ['adelantado', 'olvidado', 'acostumbrado'],
        correct: 'adelantado',
        explanationEs: '«Adelantarse a alguien» significa llegar o actuar antes que otra persona.',
      },
      {
        id: 'c7-gf-2',
        sentence: 'Es de muy mala educación ______ en las cosas privadas de los demás.',
        options: ['hurgar', 'escoltar', 'aprobar'],
        correct: 'hurgar',
        explanationEs: '«Hurgar» es buscar o remover dentro de un bolso o cajón sin permiso.',
      },
      {
        id: 'c7-gf-3',
        sentence: 'Cuando Katina llama a Pollo «______», se burla de su falta de ingenio.',
        options: ['media neurona', 'príncipe azul', 'hija única'],
        correct: 'media neurona',
        explanationEs: '«Tener media neurona» es una burla coloquial para llamar a alguien poco inteligente.',
      },
      {
        id: 'c7-gf-4',
        sentence: 'Si me quitas mi ______ semanal, no tendré dinero para el resto de la semana.',
        options: ['paga', 'multa', 'nota'],
        correct: 'paga',
        explanationEs: '«La paga» es el dinero semanal que reciben los adolescentes de sus padres.',
      },
    ],
  },

  // =========================================================================
  // SCENES 08–13: New playlist parts with full varied exercise bundles
  // =========================================================================
  'clip-8': {
    tabs: ['orderEvents', 'vocabMatch', 'translationWheel', 'stillCarousel'],
    orderEvents: [
      {
        id: 'c8-ord-1',
        order: 1,
        text: 'Hache y Pollo se pasean por la fiesta llamándola irónicamente «un velatorio».',
      },
      {
        id: 'c8-ord-2',
        order: 2,
        text: 'Chico intenta defender a Babi y echar a Hache, pero Hache se burla de él.',
      },
      {
        id: 'c8-ord-3',
        order: 3,
        text: 'Hache levanta a Babi en brazos y la lanza vestida directamente a la piscina.',
      },
      {
        id: 'c8-ord-4',
        order: 4,
        text: 'Katina ayuda a Babi a salir del agua justo cuando alguien avisa de que llega la policía.',
      },
    ],
    b1Vocab: [
      {
        word: 'velatorio',
        definitionId: 'c8-d1',
        definition: 'Reunión triste tras una muerte; en sentido irónico, una fiesta muy aburrida.',
      },
      {
        word: 'guardaespaldas',
        definitionId: 'c8-d2',
        definition: 'Persona encargada de proteger a alguien frente a posibles peligros.',
      },
      {
        word: 'largarse',
        definitionId: 'c8-d3',
        definition: 'Marcharse o irse de un sitio de manera brusca o rápida (coloquial).',
        registerTag: 'coloquial',
      },
      {
        word: 'sentar de maravilla',
        definitionId: 'c8-d4',
        definition: 'Venir muy bien algo, resultar muy agradable o refrescante.',
      },
      {
        word: 'atreverse',
        definitionId: 'c8-d5',
        definition: 'Tener el valor o el descaro de hacer algo arriesgado o prohibido.',
      },
      {
        word: 'darse una vuelta',
        definitionId: 'c8-d6',
        definition: 'Salir a pasear un rato; en una pelea, invitación irónica a marcharse.',
      },
    ],
    translationWheel: [
      {
        id: 'c8-tw-1',
        direction: 'ru-to-es',
        prompt: 'Мы просто пришли немного оживить эту скучнейшую вечеринку.',
        hintEs: 'solo hemos venido · animar · un poco · velatorio / fiesta',
        answer: 'Solo hemos venido a animar un poco este velatorio.',
        audioEs: 'Solo hemos venido a animar un poco este velatorio.',
      },
      {
        id: 'c8-tw-2',
        direction: 'es-to-ru',
        prompt: '¡Salid de aquí ahora mismo o llamo a la policía!',
        answer: 'Уходите отсюда прямо сейчас, или я вызову полицию!',
        audioEs: '¡Salid de aquí ahora mismo o llamo a la policía!',
      },
      {
        id: 'c8-tw-3',
        direction: 'ru-to-es',
        prompt: 'Не смей! Отпусти меня немедленно!',
        hintEs: 'no te atrevas · suéltame · inmediatamente',
        answer: '¡No te atrevas! ¡Suéltame inmediatamente!',
        audioEs: '¡No te atrevas! ¡Suéltame inmediatamente!',
      },
      {
        id: 'c8-tw-4',
        direction: 'es-to-ru',
        prompt: 'Date un baño, que te va a sentar de maravilla.',
        answer: 'Искупайся — тебе это пойдёт на пользу / освежит.',
        audioEs: 'Date un baño, que te va a sentar de maravilla.',
      },
      {
        id: 'c8-tw-5',
        direction: 'ru-to-es',
        prompt: 'А ты кто такой — её телохранитель? Прогуляйся-ка отсюда.',
        hintEs: 'y tú quién eres · guardaespaldas · date una vuelta',
        answer: '¿Y tú quién eres, su guardaespaldas? Anda, date una vuelta.',
        audioEs: '¿Y tú quién eres, su guardaespaldas? Anda, date una vuelta.',
      },
      {
        id: 'c8-tw-6',
        direction: 'es-to-ru',
        prompt: '¡Que alguien pare la música, que viene la policía!',
        answer: 'Пусть кто-нибудь выключит музыку — едет полиция!',
        audioEs: '¡Que alguien pare la música, que viene la policía!',
      },
    ],
    filmStillTask: {
      image: charBabiPoolImg,
      alt: 'Babi saliendo del agua en la piscina iluminada de azul tras ser lanzada por Hache',
      title: 'Fotograma · El batido y el baño en la piscina',
      characterQuestion:
        'Observa la cara de Babi en el agua helada: ¿qué mezcla de emociones ves en este instante?',
      prompts: [
        'Describe la luz azul de la piscina, el vestido empapado y el contraste con la fiesta elegante.',
        '¿Qué opinas de que Hache la tire al agua como venganza por el batido diciendo «El daño ya está hecho»?',
        'Si estuvieras en el lugar de Babi, ¿qué le responderías cuando te ofrece una toalla con ironía?',
      ],
      lifeQuestion:
        '¿Has vivido alguna vez una broma pesada en una fiesta que se salió completamente de control? Cuéntanos la anécdota.',
      usefulWords: [
        'agua helada',
        'tirar el batido encima',
        'rabia e impotencia',
        'broma de mal gusto',
        'humillación pública',
        'vestido empapado',
      ],
      modelAnswer:
        'Babi aparece empapada en medio del agua helada, con una mezcla clara de sorpresa, rabia e impotencia. Lo que para Hache es una revancha graciosa por el batido, para ella supone una humillación delante de toda la fiesta.',
    },
  },

  'clip-9': {
    tabs: ['trueFalse', 'gapFill', 'dilemmaCards', 'stillCarousel'],
    trueFalse: [
      {
        id: 'c9-tf-1',
        statement: 'Chico confiesa que la llegada de esos chicos a la fiesta fue un montaje suyo.',
        isTrue: true,
        explanationEs: 'Verdadero: Admite que los llamó para causar un escándalo y poder estar con Babi, pero todo se descontroló.',
      },
      {
        id: 'c9-tf-2',
        statement: 'Los chicos de la pandilla respetan el coche del padre de Chico y lo dejan intacto.',
        isTrue: false,
        explanationEs: 'Falso: Saltan sobre él y destrozan el coche mientras Chico grita desesperado.',
      },
      {
        id: 'c9-tf-3',
        statement: 'Hache obliga a Chico a repetir que no volverá a estropear la fiesta a la gente que sabe divertirse.',
        isTrue: true,
        explanationEs: 'Verdadero: Lo acorrala por llamar a la policía e intentar darse a la fuga.',
      },
      {
        id: 'c9-tf-4',
        statement: 'Al final de la pelea, Chico espera a Babi para llevarla a casa a salvo.',
        isTrue: false,
        explanationEs: 'Falso: Chico entra en pánico, arranca el coche y se marcha dejándola sola de noche.',
      },
    ],
    gapFill: [
      {
        id: 'c9-gf-1',
        sentence: 'Chico le confiesa a Babi que todo lo que pasó en la fiesta fue ______.',
        options: ['un montaje', 'una matrícula', 'una agenda'],
        correct: 'un montaje',
        explanationEs: '«Un montaje» significa una situación preparada o fingida a propósito.',
      },
      {
        id: 'c9-gf-2',
        sentence: 'Hache le reprocha a Chico haber intentado ______ en el coche.',
        options: ['darse a la fuga', 'sacar matrícula', 'abrigarse bien'],
        correct: 'darse a la fuga',
        explanationEs: '«Darse a la fuga» significa escapar rápidamente del lugar de un incidente.',
      },
      {
        id: 'c9-gf-3',
        sentence: 'Babi le grita a Hache «¡______!» mientras intenta defender a Chico.',
        options: ['Déjalo en paz', 'Dame tu cinturón', 'Abrígate bien'],
        correct: 'Déjalo en paz',
        explanationEs: '«Dejar en paz a alguien» significa parar de molestar o agredir a esa persona.',
      },
      {
        id: 'c9-gf-4',
        sentence: 'Cuando Chico se marcha en coche, Hache comenta con ironía que él también se va ______.',
        options: ['despidiendo', 'resfriando', 'estudiando'],
        correct: 'despidiendo',
        explanationEs: '«Irse despidiendo» expresa que uno ya se dispone a marcharse.',
      },
    ],
    dilemmaCards: [
      {
        id: 'c9-dil-1',
        label: 'Dilema 1 · Un montaje que sale mal',
        situation:
          'Te enteras de que tu pareja organizó un montaje en una fiesta solo para llamar tu atención y todo acabó en destrozos.',
        choices: [
          'Le digo claramente que me parece muy irresponsable y pierdo la confianza.',
          'Intento escuchar sus explicaciones, pero le exijo que asuma los daños.',
          'Me alejo de esa situación y no vuelvo a quedar con esa persona.',
        ],
        followUp: '¿Hasta qué punto perdonarías una mentira hecha «por estar contigo»?',
      },
      {
        id: 'c9-dil-2',
        label: 'Dilema 2 · Abandonada de noche',
        situation:
          'Después de una pelea fuera de una fiesta, la persona que te había llevado entra en pánico y se marcha dejándote sola.',
        choices: [
          'Busco un lugar seguro e iluminado y llamo enseguida a mi familia o a un taxi.',
          'Aunque esté furiosa, pido ayuda a la única persona conocida que queda cerca.',
          'No perdonaría nunca que alguien me dejara tirada de noche.',
        ],
        followUp: '¿Se puede perdonar fácilmente que alguien te deje tirado en un momento difícil?',
      },
      {
        id: 'c9-dil-3',
        label: 'Dilema 3 · Frenar la violencia',
        situation:
          'Presencias una pelea muy tensa entre dos chicos y uno está acorralado.',
        choices: [
          'Llamo a emergencias y busco ayuda en lugar de meterme solo en medio.',
          'Intento calmar los ánimos hablando con firmeza desde una distancia segura.',
          'Me llevo a la persona afectada lejos de allí en cuanto hay oportunidad.',
        ],
        followUp: '¿Cómo se puede frenar una escalada de violencia sin ponerse en peligro?',
      },
    ],
    filmStillTask: {
      image: charBabiRoadImg,
      alt: 'Babi sola de noche en la carretera con el pelo mojado y gesto de enfado tras la huida de Chico',
      title: 'Fotograma nocturno · Sola tras la pelea',
      characterQuestion:
        'Mira a Babi en esta escena nocturna justo después de que Chico se marche: ¿qué transmite su rostro?',
      prompts: [
        'Describe su aspecto tras salir de la piscina y presenciar la pelea: el pelo húmedo, la noche y la tensión.',
        '¿Crees que en este momento siente más rabia contra Hache o decepción con Chico por haber huido?',
        '¿Cómo cambia la situación cuando ella pregunta «¿Y cómo vuelvo yo a casa?»?',
      ],
      lifeQuestion:
        '¿Recuerdas alguna noche en la que un plan salió completamente al revés y tuviste que improvisar para volver a casa?',
      usefulWords: [
        'dejar tirada',
        'pelo mojado',
        'rabia y decepción',
        'noche oscura',
        'darse a la fuga',
        'sentirse vulnerable',
      ],
      modelAnswer:
        'Con el pelo aún mojado y rodeada por la oscuridad, Babi refleja rabia, susto y una gran decepción. Acaba de descubrir que Chico armó un montaje y que, en el peor momento, huyó dejándola sola.',
    },
  },

  'clip-10': {
    tabs: ['sentenceLinks', 'whoSaidIt', 'translationWheel', 'stillCarousel'],
    sentenceLinks: [
      {
        id: 'c10-sl-1',
        left: 'Hache provoca a Babi antes de dejarla subir a la moto',
        rightId: 'c10-sr-1',
        right: 'diciéndole que mañana se arrepentiría de no haber sido coherente.',
      },
      {
        id: 'c10-sl-2',
        left: 'Durante el trayecto, Hache frena sorprendido porque',
        rightId: 'c10-sr-2',
        right: 'Babi le aprieta tan fuerte la chaqueta que casi se ahoga.',
      },
      {
        id: 'c10-sl-3',
        left: 'Babi se disculpa un poco avergonzada y confiesa',
        rightId: 'c10-sr-3',
        right: 'que nunca antes había montado en moto.',
      },
      {
        id: 'c10-sl-4',
        left: 'Al llegar a casa, Rafaela las descubre en la puerta',
        rightId: 'c10-sr-4',
        right: 'y castiga a Babi y a Daniela sin teléfono durante una semana.',
      },
      {
        id: 'c10-sl-5',
        left: 'Hache defiende a Babi con educación ante su madre',
        rightId: 'c10-sr-5',
        right: 'explicando que el otro chico la dejó tirada y no tenía otra opción.',
      },
    ],
    whoSaidIt: [
      {
        id: 'c10-ws-1',
        quote: '«Lo hago por ti: mañana te arrepentirías de no haber sido coherente.»',
        options: ['Hache', 'Pollo', 'Chico'],
        correct: 'Hache',
        contextEs: 'Hache ironiza con las palabras de Babi antes de aceptar llevarla en moto.',
      },
      {
        id: 'c10-ws-2',
        quote: '«Perdona, es que nunca había montado en moto.»',
        options: ['Babi', 'Katina', 'Daniela'],
        correct: 'Babi',
        contextEs: 'Babi explica por qué iba abrazada con tanta fuerza a Hache.',
      },
      {
        id: 'c10-ws-3',
        quote: '«No tenía otra opción, señora, de verdad. El chico que la llevaba la dejó tirada.»',
        options: ['Hache', 'Babi', 'Daniela'],
        correct: 'Hache',
        contextEs: 'Hache da la cara por Babi con respeto delante de Rafaela.',
      },
      {
        id: 'c10-ws-4',
        quote: '«¡Subid al coche! ¡Las dos sin teléfono durante una semana!»',
        options: ['Rafaela', 'Babi', 'Alicia'],
        correct: 'Rafaela',
        contextEs: 'La madre de Babi impone un castigo inmediato al verla llegar en moto.',
      },
    ],
    translationWheel: [
      {
        id: 'c10-tw-1',
        direction: 'ru-to-es',
        prompt: 'Разреши мне сесть на мотоцикл.',
        hintEs: 'déjame · subir · moto',
        answer: 'Déjame subir a la moto.',
        audioEs: 'Déjame subir a la moto.',
      },
      {
        id: 'c10-tw-2',
        direction: 'es-to-ru',
        prompt: 'Mañana te arrepentirías de no haber sido coherente.',
        answer: 'Завтра ты бы пожалела, что не была последовательной.',
        audioEs: 'Mañana te arrepentirías de no haber sido coherente.',
      },
      {
        id: 'c10-tw-3',
        direction: 'ru-to-es',
        prompt: 'Подожди, я задыхаюсь! Ты меня слишком сильно сжимаешь.',
        hintEs: 'espera · me ahogo · estás apretando demasiado',
        answer: 'Espera, que me ahogo. Me estás apretando demasiado.',
        audioEs: 'Espera, que me ahogo. Me estás apretando demasiado.',
      },
      {
        id: 'c10-tw-4',
        direction: 'es-to-ru',
        prompt: 'Perdona, es que nunca había montado en moto.',
        answer: 'Извини, просто я никогда раньше не ездила на мотоцикле.',
        audioEs: 'Perdona, es que nunca había montado en moto.',
      },
      {
        id: 'c10-tw-5',
        direction: 'ru-to-es',
        prompt: 'Парень, который её подвозил, бросил её, и ей пришлось поехать со мной.',
        hintEs: 'el chico que la llevaba · dejó tirada · tuvo que venir conmigo',
        answer: 'El chico que la llevaba la dejó tirada y tuvo que venir conmigo.',
        audioEs: 'El chico que la llevaba la dejó tirada y tuvo que venir conmigo.',
      },
      {
        id: 'c10-tw-6',
        direction: 'es-to-ru',
        prompt: '¡Las dos sin teléfono durante una semana!',
        answer: 'Обе без телефона на целую неделю!',
        audioEs: '¡Las dos sin teléfono durante una semana!',
      },
    ],
    filmStillTask: {
      image: charMotoNightImg,
      alt: 'Hache sonriendo mientras conduce su moto de noche con Babi abrazada detrás',
      title: 'Fotograma en movimiento · Primera vez en moto',
      characterQuestion:
        'Fíjate en la expresión de Hache y en cómo se agarra Babi detrás de él: ¿ha cambiado la tensión entre los dos?',
      prompts: [
        'Describe cómo se aferra Babi a Hache porque nunca había montado en moto y la sonrisa relajada de él.',
        '¿Por qué crees que a Hache le hace ilusión escuchar que es «el primero» en llevarla en moto?',
        '¿Qué te llama más la atención: su lado burlón en la carretera o su educación cuando habla con Rafaela?',
      ],
      lifeQuestion:
        '¿Recuerdas alguna «primera vez» (en moto, conduciendo o viajando) que te dio miedo al principio y luego disfrutaste?',
      usefulWords: [
        'abrazada con fuerza',
        'primera vez en moto',
        'bajar la guardia',
        'complicidad inesperada',
        'dar la cara',
        'castigo familiar',
      ],
      modelAnswer:
        'Durante el trayecto nocturno desaparece la hostilidad de la fiesta: Babi se aferra con nervios por ser su primera vez en moto y Hache sonríe cómplice al notar que baja la guardia.',
    },
  },

  'clip-11': {
    tabs: ['vocabMatch', 'orderEvents', 'dilemmaCards', 'stillCarousel'],
    b1Vocab: [
      {
        word: 'tener pinta de',
        definitionId: 'c11-d1',
        definition: 'Dar la impresión o parecer por el aspecto que algo es así (coloquial).',
        registerTag: 'coloquial',
      },
      {
        word: 'prestar dinero',
        definitionId: 'c11-d2',
        definition: 'Dejar dinero a alguien temporalmente con la idea de que lo devuelva.',
      },
      {
        word: 'cerrar un trato',
        definitionId: 'c11-d3',
        definition: 'Llegar a un acuerdo definitivo en un negocio o negociación.',
      },
      {
        word: 'estar sin blanca',
        definitionId: 'c11-d4',
        definition: 'No tener nada de dinero encima en ese momento (coloquial).',
        registerTag: 'coloquial',
      },
      {
        word: 'largarse',
        definitionId: 'c11-d5',
        definition: 'Marcharse o irse rápido de un lugar (coloquial).',
        registerTag: 'coloquial',
      },
      {
        word: 'la agenda',
        definitionId: 'c11-d6',
        definition: 'Cuaderno donde se apuntan horarios, clases, direcciones o citas.',
      },
    ],
    orderEvents: [
      {
        id: 'c11-ord-1',
        order: 1,
        text: 'Daniela le cuenta a Babi quién es Hugo Olivera y por qué sus amigas lo llaman Hache de «héroe».',
      },
      {
        id: 'c11-ord-2',
        order: 2,
        text: 'Hache interrumpe la llamada de negocios de su hermano Álex para pedirle prestados cuatrocientos euros.',
      },
      {
        id: 'c11-ord-3',
        order: 3,
        text: 'Hache y Pollo esperan delante del colegio de Katina, aunque Pollo está sin blanca.',
      },
      {
        id: 'c11-ord-4',
        order: 4,
        text: 'Katina y Babi salen del colegio, reconocen a los dos chicos y Babi confiesa lo de la piscina y el coche.',
      },
    ],
    dilemmaCards: [
      {
        id: 'c11-dil-1',
        label: 'Dilema 1 · Rumores y reputación',
        situation:
          'Todo tu instituto habla de alguien con fama de misterioso y rebelde, como Daniela habla de «Hache de héroe».',
        choices: [
          'No hago caso a los rumores y prefiero conocer a la persona por mí mismo.',
          'Me pica la curiosidad, pero mantengo cierta distancia al principio.',
          'Creo que los rumores suelen exagerar mucho la realidad.',
        ],
        followUp: '¿Por qué las leyendas de instituto suelen volver más interesante a alguien?',
      },
      {
        id: 'c11-dil-2',
        label: 'Dilema 2 · Prestar dinero a un hermano',
        situation:
          'Tu hermano entra cuando estás ocupado trabajando y te pide cuatrocientos euros sin explicar para qué.',
        choices: [
          'Antes de dejárselo, le pregunto seriamente en qué lío está metido.',
          'Se lo presto si veo que es urgente, pero acordamos cuándo me lo devolverá.',
          'Le digo que no puedo dárselo sin saber el motivo real.',
        ],
        followUp: '¿Te resulta fácil o incómodo prestar dinero a familiares o amigos?',
      },
      {
        id: 'c11-dil-3',
        label: 'Dilema 3 · Contárselo todo a tu mejor amiga',
        situation:
          'Te pasa algo enorme el fin de semana (como lo de la piscina) y no se lo has contado aún a tu mejor amiga.',
        choices: [
          'Se lo cuento todo al instante con lujo de detalles.',
          'Tardo un poco si me da vergüenza, aunque al final siempre lo confieso.',
          'Solo cuento lo que ya tengo claro en mi cabeza.',
        ],
        followUp: '¿Cómo reaccionas cuando tu mejor amigo se guarda una historia interesante?',
      },
    ],
    filmStillTask: {
      image: charBenchFriendsImg,
      alt: 'Pollo y Hache sentados juntos al sol delante del instituto esperando a las chicas',
      title: 'Fotograma de amistad · Hache y Pollo frente al colegio',
      characterQuestion:
        'Compara este fotograma luminoso con las escenas nocturnas: ¿qué lado de Hache y Pollo descubrimos aquí?',
      prompts: [
        'Describe su actitud relajada al sol mientras esperan a Katina a la salida del colegio.',
        '¿Qué te parece el descaro de Pollo al ir a comer con Katina estando «sin blanca»?',
        '¿En qué se diferencia la relación de Hache con Pollo frente a la que tiene con su hermano Álex?',
      ],
      lifeQuestion:
        '¿Tienes un amigo que siempre te arrastra a planes improvisados aunque no tenga un plan serio ni dinero en el bolsillo?',
      usefulWords: [
        'complicidad verdadera',
        'estar sin blanca',
        'luz cálida de día',
        'ropa desenfadada',
        'inseparables',
        'contraste entre hermanos',
      ],
      modelAnswer:
        'Bajo la luz del día, Hache y Pollo se muestran cercanos, bromistas y cómplices. Frente a la distancia seria con su hermano Álex, con Pollo Hache se relaja y se ríe con naturalidad.',
    },
  },

  'clip-12': {
    tabs: ['trueFalse', 'gapFill', 'translationWheel', 'stillCarousel'],
    trueFalse: [
      {
        id: 'c12-tf-1',
        statement: 'Katina rechaza ir a comer con Pollo porque sigue furiosa por los cincuenta euros.',
        isTrue: false,
        explanationEs: 'Falso: Katina acepta enseguida bromeando con que así recuperará parte de su dinero.',
      },
      {
        id: 'c12-tf-2',
        statement: 'Pollo dice que invita él, pero bromea con que en realidad paga Katina porque ayer gastó su dinero.',
        isTrue: true,
        explanationEs: 'Verdadero: Dice con total descaro «Ayer me gasté su dinero, así que es como si pagara ella».',
      },
      {
        id: 'c12-tf-3',
        statement: 'En casa de Hache, su madre está cenando con ellos y preguntándole por los estudios.',
        isTrue: false,
        explanationEs: 'Falso: Su padre responde fríamente que mamá está «de viaje, con una amiga», marcando la frialdad familiar.',
      },
      {
        id: 'c12-tf-4',
        statement: 'Babi le asegura a su madre Rafaela que sacará matrícula en física.',
        isTrue: true,
        explanationEs: 'Verdadero: Responde «Matrícula, seguro» cuando Rafaela le pregunta si sacará un ocho o más.',
      },
    ],
    gapFill: [
      {
        id: 'c12-gf-1',
        sentence: 'Babi le dice a Hache: «Pues ______ esa chica es mi mejor amiga».',
        options: ['resulta que', 'a lo mejor', 'en cambio'],
        correct: 'resulta que',
        explanationEs: '«Resulta que...» introduce un dato relevante o sorprendente que cambia la conversación.',
      },
      {
        id: 'c12-gf-2',
        sentence: 'Katina explica que va a comer con Pollo para ______ de su dinero.',
        options: ['recuperar parte', 'cerrar el trato', 'darse a la fuga'],
        correct: 'recuperar parte',
        explanationEs: '«Recuperar parte del dinero» significa recobrar algo de lo que perdiste o te quitaron.',
      },
      {
        id: 'c12-gf-3',
        sentence: 'Babi está segura de que va a sacar ______ en el examen de física.',
        options: ['matrícula', 'paga', 'toalla'],
        correct: 'matrícula',
        explanationEs: '«Matrícula (de honor)» es la calificación máxima en el sistema educativo español.',
      },
      {
        id: 'c12-gf-4',
        sentence: 'Rafaela le recuerda a su hija: «______ bien si sales, que hace mucho frío».',
        options: ['Abrígate', 'Lárgate', 'Despídete'],
        correct: 'Abrígate',
        explanationEs: '«Abrigarse bien» significa ponerse ropa de abrigo suficiente contra el frío.',
      },
    ],
    translationWheel: [
      {
        id: 'c12-tw-1',
        direction: 'ru-to-es',
        prompt: 'Оказывается, эта девушка — моя лучшая подруга.',
        hintEs: 'resulta que · esa chica · mejor amiga',
        answer: 'Pues resulta que esa chica es mi mejor amiga.',
        audioEs: 'Pues resulta que esa chica es mi mejor amiga.',
      },
      {
        id: 'c12-tw-2',
        direction: 'es-to-ru',
        prompt: 'Pero invita él, así recupero parte de mi dinero.',
        answer: 'Но угощает он, так я верну часть своих денег.',
        audioEs: 'Pero invita él, así recupero parte de mi dinero.',
      },
      {
        id: 'c12-tw-3',
        direction: 'ru-to-es',
        prompt: 'Вчера я потратил её деньги, так что это как будто платит она.',
        hintEs: 'ayer me gasté · su dinero · como si pagara ella',
        answer: 'Ayer me gasté su dinero, así que es como si pagara ella.',
        audioEs: 'Ayer me gasté su dinero, así que es como si pagara ella.',
      },
      {
        id: 'c12-tw-4',
        direction: 'es-to-ru',
        prompt: '¿Verdad que tú y yo nos dimos un baño de espuma ayer?',
        answer: 'Правда же, мы с тобой вчера приняли пенную ванну?',
        audioEs: '¿Verdad que tú y yo nos dimos un baño de espuma ayer?',
      },
      {
        id: 'c12-tw-5',
        direction: 'ru-to-es',
        prompt: 'Какую оценку ты получишь по физике — восьмёрку или выше?',
        hintEs: 'qué nota · vas a sacar · física · un ocho o más',
        answer: '¿Qué nota vas a sacar en física, un ocho o más?',
        audioEs: '¿Qué nota vas a sacar en física, un ocho o más?',
      },
      {
        id: 'c12-tw-6',
        direction: 'es-to-ru',
        prompt: 'Abrígate bien si sales, que hace mucho frío.',
        answer: 'Оденься потеплее, если пойдёшь на улицу, там очень холодно.',
        audioEs: 'Abrígate bien si sales, que hace mucho frío.',
      },
    ],
    filmStillTask: {
      image: charRafaelaImg,
      alt: 'Rafaela, la madre de Babi, hablando con gesto atento y exigente dentro de su casa',
      title: 'Fotograma familiar · Dos familias muy distintas',
      characterQuestion:
        'Piensa en la escena paralela de las dos casas: ¿qué diferencia la casa de Babi y Rafaela de la casa de Hache?',
      prompts: [
        'Describe el estilo cuidado de Rafaela y su atención constante hacia las notas y la ropa de Babi.',
        '¿Qué contraste crea la respuesta fría del padre de Hache («De viaje, con una amiga»)?',
        '¿Crees que la exigencia de Rafaela protege a Babi o la presiona demasiado para ser perfecta?',
      ],
      lifeQuestion:
        '¿Qué peso tenían las notas y el ambiente familiar en tu adolescencia? ¿Preferías normas claras o más independencia?',
      usefulWords: [
        'exigencia académica',
        'sacar matrícula',
        'frialdad emocional',
        'madre ausente',
        'controladora pero atenta',
        'expectativas altas',
      ],
      modelAnswer:
        'La película contrapone dos extremos: en casa de Hache hay silencio y una madre ausente, mientras Rafaela está encima de cada detalle de Babi, desde sacar matrícula en física hasta abrigarse al salir.',
    },
  },

  'clip-13': {
    tabs: ['vocabMatch', 'sentenceLinks', 'whoSaidIt', 'stillCarousel'],
    b1Vocab: [
      {
        word: 'tener el móvil apagado',
        definitionId: 'c13-d1',
        definition: 'Llevar el teléfono desconectado sin poder recibir llamadas ni mensajes.',
      },
      {
        word: 'ponerse rojo como un tomate',
        definitionId: 'c13-d2',
        definition: 'Sonrojarse intensamente por vergüenza, nervios o emoción.',
        registerTag: 'coloquial',
      },
      {
        word: 'ser chulo',
        definitionId: 'c13-d3',
        definition: 'Comportarse con arrogancia, prepotencia o exceso de seguridad (coloquial).',
        registerTag: 'coloquial',
      },
      {
        word: 'estar loco por alguien',
        definitionId: 'c13-d4',
        definition: 'Estar perdidamente enamorado de una persona.',
      },
      {
        word: 'los análisis',
        definitionId: 'c13-d5',
        definition: 'Pruebas médicas de laboratorio (por ejemplo, análisis de sangre).',
      },
      {
        word: 'carrera siamesa',
        definitionId: 'c13-d6',
        definition: 'Competición arriesgada en moto donde piloto y acompañante van atados o muy pegados.',
      },
    ],
    sentenceLinks: [
      {
        id: 'c13-sl-1',
        left: 'Babi busca a Katina en el puerto porque su madre llamó',
        rightId: 'c13-sr-1',
        right: 'y Babi la cubrió diciendo que estaba dormida para los análisis de mañana.',
      },
      {
        id: 'c13-sl-2',
        left: 'Babi le advierte a Hache que no será tan chulo delante del juez',
        rightId: 'c13-sr-2',
        right: 'porque declaró que fue él quien le rompió la nariz al señor Santamaría.',
      },
      {
        id: 'c13-sl-3',
        left: 'Hache responde convencido de que no irá a la cárcel',
        rightId: 'c13-sr-3',
        right: 'porque el día del juicio Babi estará loca por él y lo salvará.',
      },
      {
        id: 'c13-sl-4',
        left: 'Cuando Babi rechaza correr con Hache y Mara sube a su moto',
        rightId: 'c13-sr-4',
        right: 'Babi le pide el cinturón a Katina para aceptar también el desafío.',
      },
    ],
    whoSaidIt: [
      {
        id: 'c13-ws-1',
        quote: '«¿Por qué tienes el móvil apagado? Ha llamado tu madre. Le dije que estabas dormida.»',
        options: ['Babi', 'Katina', 'Mara'],
        correct: 'Babi',
        contextEs: 'Babi avisa a Katina en el puerto de que su madre pasa a recogerla a las siete.',
      },
      {
        id: 'c13-ws-2',
        quote: '«No serás tan chulo delante del juez. Dije que fuiste tú quien le rompió la nariz al señor Santamaría.»',
        options: ['Babi', 'Katina', 'Rafaela'],
        correct: 'Babi',
        contextEs: 'Babi intenta frenar la chulería de Hache recordándole la denuncia pendiente.',
      },
      {
        id: 'c13-ws-3',
        quote: '«Para entonces estarás tan loca por mí que harás cualquier cosa por salvarme.»',
        options: ['Hache', 'Pollo', 'Chico'],
        correct: 'Hache',
        contextEs: 'Hache responde con total seguridad a la amenaza de ir a la cárcel.',
      },
      {
        id: 'c13-ws-4',
        quote: '«Dame tu cinturón. — ¡Babi, no! ¿Estás loca? ¡No lo hagas!»',
        options: ['Babi y Katina', 'Mara y Hache', 'Pollo y Hache'],
        correct: 'Babi y Katina',
        contextEs: 'Babi toma una decisión impulsiva al ver que Mara sube a la moto de Hache.',
      },
    ],
    filmStillTask: {
      image: charHacheMaraImg,
      alt: 'Hache y Mara juntos sobre la moto en las carreras del puerto antes de arrancar',
      title: 'Fotograma de rivalidad · Las carreras en el puerto',
      characterQuestion:
        'Observa a Mara subiendo detrás de Hache justo cuando Babi le acaba de decir «Nunca»: ¿qué provoca esta imagen en Babi?',
      prompts: [
        'Describe la seguridad de Mara sobre la moto, el ambiente nocturno del puerto y la reacción impulsiva de Babi.',
        '¿Por qué crees que Babi le pide el cinturón a Katina pese al peligro de la carrera?',
        '¿Qué te parece la apuesta chula de Hache al asegurar que Babi lo salvará el día del juicio?',
      ],
      lifeQuestion:
        '¿Alguna vez los celos o el orgullo te empujaron a hacer algo impulsivo que normalmente nunca harías?',
      usefulWords: [
        'orgullo y celos',
        'decisión impulsiva',
        'carrera peligrosa',
        'actitud desafiante',
        'triángulo tenso',
        'ponerse rojo como un tomate',
      ],
      modelAnswer:
        'Ver a Mara subir sin dudar a la moto de Hache despierta los celos y el orgullo de Babi. Aunque acaba de amenazarlo con el juicio, se deja llevar por el impulso y pide el cinturón a Katina para aceptar el reto.',
    },
  },
};

