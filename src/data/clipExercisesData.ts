import charBabiKatinaImg from '../assets/images/p5_char_babi_katina.jpg';
import charDanielaBabiImg from '../assets/images/p5_char_daniela_babi.jpg';
import charGangImg from '../assets/images/p5_char_gang.jpg';
import charHacheImg from '../assets/images/p5_char_hache.jpg';
import charPolloImg from '../assets/images/p5_char_pollo.jpg';
import hacheStreetImg from '../assets/images/p6_q3_hache_street.jpg';

export interface B1MatchPair {
  word: string;
  definitionId: string;
  definition: string;
  registerTag?: string;
}

export interface SentenceLinkPair {
  id: string;
  left: string;
  rightId: string;
  right: string;
}

export interface TranslationWheelPrompt {
  id: string;
  direction: 'ru-to-es' | 'es-to-ru';
  prompt: string;
  answer: string;
  hintEs?: string;
  audioEs: string;
}

export interface FilmStillTask {
  image: string;
  alt: string;
  title: string;
  characterQuestion: string;
  prompts: readonly string[];
  lifeQuestion: string;
  usefulWords: readonly string[];
  modelAnswer: string;
}

export interface ClipExerciseBundle {
  clipId: string;
  b1Vocab?: readonly B1MatchPair[];
  sentenceLinks: readonly SentenceLinkPair[];
  translationWheel: readonly TranslationWheelPrompt[];
  filmStillTask: FilmStillTask;
}

export const CLIP_EXERCISES: Record<string, ClipExerciseBundle> = {
  'clip-1': {
    clipId: 'clip-1',
    sentenceLinks: [
      {
        id: 'c1-sl-1',
        left: 'La jueza conmuta la pena de cárcel por una multa',
        rightId: 'c1-sr-1',
        right: 'porque Hugo carece de antecedentes penales.',
      },
      {
        id: 'c1-sl-2',
        left: 'El abogado le advierte que debe tener cuidado',
        rightId: 'c1-sr-2',
        right: 'ya que reincidir significa entrar en prisión.',
      },
      {
        id: 'c1-sl-3',
        left: 'La víctima declara ante el tribunal',
        rightId: 'c1-sr-3',
        right: 'que el acusado la golpeó violentamente.',
      },
      {
        id: 'c1-sl-4',
        left: 'Hache se siente atrapado en el juzgado',
        rightId: 'c1-sr-4',
        right: 'y solo quiere salir a toda hostia de allí.',
      },
      {
        id: 'c1-sl-5',
        left: 'Su madre no asiste a la sesión del juicio',
        rightId: 'c1-sr-5',
        right: 'porque, según su padre, está de viaje.',
      },
    ],
    translationWheel: [
      {
        id: 'c1-tw-1',
        direction: 'ru-to-es',
        prompt: 'Начиная с этого момента тебе нужно быть осторожным с любым жестоким происшествием.',
        hintEs: 'A partir de ahora · tener cuidado · suceso violento',
        answer: 'A partir de ahora debes tener cuidado con cualquier suceso violento.',
        audioEs: 'A partir de ahora debes tener cuidado con cualquier suceso violento.',
      },
      {
        id: 'c1-tw-2',
        direction: 'es-to-ru',
        prompt: 'Este tribunal declara al acusado culpable de un delito de agresión.',
        answer: 'Этот суд признаёт обвиняемого виновным в преступлении — нападении.',
        audioEs: 'Este tribunal declara al acusado culpable de un delito de agresión.',
      },
      {
        id: 'c1-tw-3',
        direction: 'ru-to-es',
        prompt: 'Он даже не хочет быть самим собой и мечтает убежать пулей.',
        hintEs: 'ni siquiera · ser él mismo · salir a toda hostia / corriendo',
        answer: 'Ni siquiera quiere ser él mismo y solo desea salir corriendo.',
        audioEs: 'Ni siquiera quiere ser él mismo y solo desea salir corriendo.',
      },
      {
        id: 'c1-tw-4',
        direction: 'es-to-ru',
        prompt: 'La pena de cárcel será conmutada por una multa de seis mil euros.',
        answer: 'Тюремный срок будет заменён штрафом в шесть тысяч евро.',
        audioEs: 'La pena de cárcel será conmutada por una multa de seis mil euros.',
      },
      {
        id: 'c1-tw-5',
        direction: 'ru-to-es',
        prompt: 'Ты вообще понимаешь, что происходит? Мама сейчас в поездке.',
        hintEs: 'enterarse · estar de viaje',
        answer: '¿Te estás enterando de lo que pasa? Mamá está de viaje.',
        audioEs: '¿Te estás enterando de lo que pasa? Mamá está de viaje.',
      },
      {
        id: 'c1-tw-6',
        direction: 'es-to-ru',
        prompt: 'Estás de pie en algún lado y te das cuenta de que no quieres estar ahí.',
        answer: 'Ты стоишь где-то и вдруг осознаёшь, что не хочешь там находиться.',
        audioEs: 'Estás de pie en algún lado y te das cuenta de que no quieres estar ahí.',
      },
    ],
    filmStillTask: {
      image: charHacheImg,
      alt: 'Primer plano de Hache en el juzgado con expresión seria y tensa',
      title: 'Retrato del fotograma · Hache en el juicio',
      characterQuestion:
        '¿Quién crees que es este chico si solo ves esta foto sin conocer la película?',
      prompts: [
        'Describe su aspecto físico y su expresión en este fotograma (mirada, ropa, actitud).',
        '¿Cómo imaginas su carácter: tranquilo, impulsivo, orgulloso o vulnerable?',
        '¿Por qué crees que parece tan distante mientras escucha la sentencia?',
      ],
      lifeQuestion:
        'Y en tu vida real: ¿alguna vez has tenido que guardar la calma en una situación muy tensa donde por dentro querías explotar? Cuéntalo.',
      usefulWords: [
        'mirada intensa',
        'gesto serio',
        'chico impulsivo',
        'carácter rebelde',
        'parece orgulloso',
        'por dentro está tenso',
      ],
      modelAnswer:
        'En este fotograma Hache lleva una chaqueta oscura sobre una camiseta blanca y tiene una mirada fija, seria y desafiante. Por su expresión parece un joven impulsivo, orgulloso y cerrado emocionalmente, aunque también transmite rabia contenida y cansancio.',
    },
  },

  'clip-2': {
    clipId: 'clip-2',
    b1Vocab: [
      {
        word: 'de repente',
        definitionId: 'c2-d1',
        definition: 'De forma súbita e inesperada, sin previo aviso.',
      },
      {
        word: 'accionarse',
        definitionId: 'c2-d2',
        definition: 'Ponerse en marcha o activarse un mecanismo o un cambio interior.',
      },
      {
        word: 'atasco',
        definitionId: 'c2-d3',
        definition: 'Retención de coches que bloquea la circulación en una calle o carretera.',
      },
      {
        word: 'a partir de ahí',
        definitionId: 'c2-d4',
        definition: 'Desde ese instante concreto en adelante.',
      },
      {
        word: 'volver a + infinitivo',
        definitionId: 'c2-d5',
        definition: 'Repetir una acción o regresar a un estado anterior («снова»).',
      },
      {
        word: 'flechazo',
        definitionId: 'c2-d6',
        definition: 'Enamoramiento súbito a primera vista al cruzar una mirada.',
      },
    ],
    sentenceLinks: [
      {
        id: 'c2-sl-1',
        left: 'De repente ocurre algo inesperado',
        rightId: 'c2-sr-1',
        right: 'y notas que las cosas van a cambiar para siempre.',
      },
      {
        id: 'c2-sl-2',
        left: 'Mientras los coches están parados en el atasco,',
        rightId: 'c2-sr-2',
        right: 'Hache se detiene con su moto junto a la ventanilla.',
      },
      {
        id: 'c2-sl-3',
        left: 'Aunque Babi le llama la atención enseguida,',
        rightId: 'c2-sr-3',
        right: 'él decide provocarla gritándole «¡Fea!».',
      },
      {
        id: 'c2-sl-4',
        left: 'A partir de ese preciso momento,',
        rightId: 'c2-sr-4',
        right: 'sus vidas ya no volverán a ser lo mismo.',
      },
    ],
    translationWheel: [
      {
        id: 'c2-tw-1',
        direction: 'ru-to-es',
        prompt: 'И вдруг это происходит: внутри что-то включается, и ты понимаешь, что всё изменится.',
        hintEs: 'de repente · ocurrir · accionarse · cambiar',
        answer: 'Y de repente ocurre: algo se acciona y sabes que todo va a cambiar.',
        audioEs: 'Y de repente ocurre: algo se acciona y sabes que todo va a cambiar.',
      },
      {
        id: 'c2-tw-2',
        direction: 'es-to-ru',
        prompt: 'A partir de ahí, las cosas ya no volverán a ser lo mismo. Nunca.',
        answer: 'С того момента всё уже никогда не будет прежним. Никогда.',
        audioEs: 'A partir de ahí, las cosas ya no volverán a ser lo mismo. Nunca.',
      },
      {
        id: 'c2-tw-3',
        direction: 'ru-to-es',
        prompt: 'В пробке мотоциклист останавливается рядом с её машиной и улыбается.',
        hintEs: 'en el atasco · detenerse · junto a · sonreír',
        answer: 'En el atasco, el motorista se detiene junto a su coche y sonríe.',
        audioEs: 'En el atasco, el motorista se detiene junto a su coche y sonríe.',
      },
      {
        id: 'c2-tw-4',
        direction: 'es-to-ru',
        prompt: 'Cuando ocurre de verdad, lo sabes en ese mismo instante.',
        answer: 'Когда это действительно происходит, ты знаешь это в то же самое мгновение.',
        audioEs: 'Cuando ocurre de verdad, lo sabes en ese mismo instante.',
      },
      {
        id: 'c2-tw-5',
        direction: 'ru-to-es',
        prompt: 'Он кричит ей «Некрасивая!», чтобы привлечь её внимание.',
        hintEs: 'gritar · fea · llamar la atención',
        answer: 'Él le grita «¡Fea!» para llamar su atención.',
        audioEs: 'Él le grita «¡Fea!» para llamar su atención.',
      },
      {
        id: 'c2-tw-6',
        direction: 'es-to-ru',
        prompt: 'Algo se acciona cuando cruzas la mirada con un desconocido en la calle.',
        answer: 'Что-то срабатывает внутри, когда ты встречаешься взглядом с незнакомцем на улице.',
        audioEs: 'Algo se acciona cuando cruzas la mirada con un desconocido en la calle.',
      },
    ],
    filmStillTask: {
      image: hacheStreetImg,
      alt: 'Hache sonriendo en su moto en medio del tráfico urbano',
      title: 'Fotograma en la calle · Una sonrisa provocadora',
      characterQuestion:
        'Compara esta imagen con la del juicio: ¿cómo cambia la actitud de Hache cuando está en la calle sobre su moto?',
      prompts: [
        'Describe su expresión, su sonrisa y qué emoción transmite aquí.',
        '¿Te parece alguien simpático y atrevido, o más bien chulo y provocador?',
        '¿Qué crees que está pensando exactamente en este segundo?',
      ],
      lifeQuestion:
        '¿Alguna vez una coincidencia o un encuentro casual en el transporte o en la calle te alegró el día o cambió tus planes? Cuéntanos esa historia.',
      usefulWords: [
        'sonrisa pícara',
        'actitud atrevida',
        'chulo y seguro',
        'se siente libre',
        'en la moto cambia',
        'busca provocar',
      ],
      modelAnswer:
        'En la calle sobre su moto, Hache parece otra persona: ha desaparecido la tensión del juzgado y ahora muestra una sonrisa pícara, segura y algo chula. Se nota que en la moto se siente libre y con ganas de provocar.',
    },
  },

  'clip-3': {
    clipId: 'clip-3',
    b1Vocab: [
      {
        word: 'tocarle a alguien',
        definitionId: 'c3-d1',
        definition: 'Llegar el turno de una persona para hablar, responder o hacer algo.',
      },
      {
        word: 'quedarse fuera',
        definitionId: 'c3-d2',
        definition: 'No poder entrar en un lugar o no participar por llegar tarde.',
      },
      {
        word: 'selectividad',
        definitionId: 'c3-d3',
        definition: 'Exámenes oficiales al final del bachillerato en España para entrar en la universidad.',
      },
      {
        word: 'enrollarse',
        definitionId: 'c3-d4',
        definition: 'Besarse o tener un romance pasajero sin compromiso formal (coloquial).',
      },
      {
        word: 'fiarse de alguien',
        definitionId: 'c3-d5',
        definition: 'Tener confianza en una persona y creer lo que dice.',
      },
      {
        word: 'tener malas pintas',
        definitionId: 'c3-d6',
        definition: 'Tener un aspecto descuidado o rebelde que despierta desconfianza.',
      },
    ],
    sentenceLinks: [
      {
        id: 'c3-sl-1',
        left: 'Como una alumna llega tarde y se queda fuera,',
        rightId: 'c3-sr-1',
        right: 'a Babi le toca traducir la frase de latín.',
      },
      {
        id: 'c3-sl-2',
        left: 'La profesora exige mucha disciplina en clase',
        rightId: 'c3-sr-2',
        right: 'para que las alumnas aprueben la selectividad.',
      },
      {
        id: 'c3-sl-3',
        left: 'Que os hayáis enrollado un par de veces',
        rightId: 'c3-sr-3',
        right: 'no quiere decir que estéis saliendo en serio.',
      },
      {
        id: 'c3-sl-4',
        left: 'La amiga de Mara le aconseja que no se fíe',
        rightId: 'c3-sr-4',
        right: 'porque sus amigos tienen unas pintas muy sospechosas.',
      },
    ],
    translationWheel: [
      {
        id: 'c3-tw-1',
        direction: 'ru-to-es',
        prompt: 'Ой, сейчас очередь дойдёт до меня! Закройте тетради на столе.',
        hintEs: 'me va a tocar a mí · cuadernos cerrados · encima de la mesa',
        answer: '¡Que me va a tocar a mí! Cuadernos cerrados encima de la mesa.',
        audioEs: '¡Que me va a tocar a mí! Cuadernos cerrados encima de la mesa.',
      },
      {
        id: 'c3-tw-2',
        direction: 'es-to-ru',
        prompt: 'Mucho va a tener que estudiar usted para la selectividad.',
        answer: 'Вам придётся очень много учиться ради вступительных экзаменов в университет.',
        audioEs: 'Mucho va a tener que estudiar usted para la selectividad.',
      },
      {
        id: 'c3-tw-3',
        direction: 'ru-to-es',
        prompt: 'То, что вы пару раз поцеловались, не значит, что вы встречаетесь.',
        hintEs: 'enrollarse · un par de veces · no quiere decir que · salir',
        answer: 'Que os hayáis enrollado un par de veces no quiere decir que estéis saliendo.',
        audioEs: 'Que os hayáis enrollado un par de veces no quiere decir que estéis saliendo.',
      },
      {
        id: 'c3-tw-4',
        direction: 'es-to-ru',
        prompt: '¿Y tú te crees que te puedes fiar de sus amigos? Mira qué pintas.',
        answer: 'И ты думаешь, что можешь доверять его друзьям? Посмотри на их видок!',
        audioEs: '¿Y tú te crees que te puedes fiar de sus amigos? Mira qué pintas.',
      },
      {
        id: 'c3-tw-5',
        direction: 'ru-to-es',
        prompt: 'Ну и при чём тут это? Кроме того, он мне никогда не звонит.',
        hintEs: 'qué tiene que ver · además · nunca llama',
        answer: '¿Y eso qué tiene que ver? Además, él nunca me llama.',
        audioEs: '¿Y eso qué tiene que ver? Además, él nunca me llama.',
      },
      {
        id: 'c3-tw-6',
        direction: 'es-to-ru',
        prompt: '¿Se puede? Perdón por llegar tarde, profesora.',
        answer: 'Можно войти? Извините за опоздание, преподаватель.',
        audioEs: '¿Se puede? Perdón por llegar tarde, profesora.',
      },
    ],
    filmStillTask: {
      image: charBabiKatinaImg,
      alt: 'Babi y Katina con uniforme escolar sonriendo en clase',
      title: 'Fotograma en el instituto · Babi y sus compañeras',
      characterQuestion:
        '¿Quién crees que es la chica de la derecha que sonríe y qué tipo de estudiante te parece?',
      prompts: [
        'Describe cómo van vestidas las chicas y qué te dice su ropa sobre el colegio.',
        '¿Qué carácter te transmite la chica sonriente: responsable, alegre, perfeccionista o traviesa?',
        '¿Cómo crees que es la amistad entre estas compañeras de clase?',
      ],
      lifeQuestion:
        'Recuerda tu etapa en el colegio o instituto: ¿tenías un grupo inseparable de amigos? ¿Alguna vez te confiscaron el móvil o te llamaron la atención en clase?',
      usefulWords: [
        'uniforme escolar',
        'camisa blanca y corbata',
        'pelo ondulado',
        'sonrisa amable',
        'parece educada',
        'ambiente estricto',
      ],
      modelAnswer:
        'Llevan camisa blanca y corbata de uniforme, lo que muestra un colegio privado y tradicional. Babi, con el pelo largo y ondulado y una sonrisa luminosa, parece una alumna educada, aplicada y cercana con sus amigas.',
    },
  },

  'clip-4': {
    clipId: 'clip-4',
    b1Vocab: [
      {
        word: 'quedar bien / mejor',
        definitionId: 'c4-d1',
        definition: 'Sentar bien una prenda de ropa o un accesorio a alguien.',
      },
      {
        word: 'echar (años)',
        definitionId: 'c4-d2',
        definition: 'Calcular a ojo la edad que aparenta tener una persona.',
      },
      {
        word: 'estar a punto de',
        definitionId: 'c4-d3',
        definition: 'Faltar muy poco tiempo para que ocurra algo.',
      },
      {
        word: 'arreglo',
        definitionId: 'c4-d4',
        definition: 'Reparación de un vehículo o de un objeto estropeado.',
      },
      {
        word: 'a este paso',
        definitionId: 'c4-d5',
        definition: 'Si la situación continúa al mismo ritmo actual.',
      },
      {
        word: 'cuenta atrás',
        definitionId: 'c4-d6',
        definition: 'Recuento descendente (tres, dos, uno) antes de empezar un reto.',
      },
    ],
    sentenceLinks: [
      {
        id: 'c4-sl-1',
        left: 'Daniela se maquilla delante del espejo',
        rightId: 'c4-sr-1',
        right: 'y le pregunta a Babi cuántos años le echa.',
      },
      {
        id: 'c4-sl-2',
        left: 'Pollo le pide cuatrocientos euros a Hache',
        rightId: 'c4-sr-2',
        right: 'porque necesita pagar el arreglo de la moto.',
      },
      {
        id: 'c4-sl-3',
        left: 'A este paso, Pollo teme',
        rightId: 'c4-sr-3',
        right: 'que no va a sacar nunca su moto del taller.',
      },
      {
        id: 'c4-sl-4',
        left: 'Hache reúne a todos en la marquesina',
        rightId: 'c4-sr-4',
        right: 'y empieza la cuenta atrás para las apuestas.',
      },
    ],
    translationWheel: [
      {
        id: 'c4-tw-1',
        direction: 'ru-to-es',
        prompt: 'Поменяй галстук, этот тебе идёт гораздо больше.',
        hintEs: 'cambiarse la corbata · quedar mejor',
        answer: 'Cámbiate la corbata, esta te queda mucho mejor.',
        audioEs: 'Cámbiate la corbata, esta te queda mucho mejor.',
      },
      {
        id: 'c4-tw-2',
        direction: 'es-to-ru',
        prompt: 'Así pintada, ¿cuántos años me echas? — Por lo menos quince.',
        answer: 'С таким макияжем сколько лет ты мне дашь? — Как минимум пятнадцать.',
        audioEs: 'Así pintada, ¿cuántos años me echas? Por lo menos quince.',
      },
      {
        id: 'c4-tw-3',
        direction: 'ru-to-es',
        prompt: 'Мне вот-вот исполнится шестнадцать, а ты всё ещё шутишь!',
        hintEs: 'estar a punto de · cumplir dieciséis · bromear',
        answer: 'Estoy a punto de cumplir dieciséis y tú sigues bromeando.',
        audioEs: 'Estoy a punto de cumplir dieciséis y tú sigues bromeando.',
      },
      {
        id: 'c4-tw-4',
        direction: 'es-to-ru',
        prompt: 'Sabes que no te lo pediría si no fuese importante.',
        answer: 'Ты же знаешь, я бы не просил тебя об этом, если бы это не было важно.',
        audioEs: 'Sabes que no te lo pediría si no fuese importante.',
      },
      {
        id: 'c4-tw-5',
        direction: 'ru-to-es',
        prompt: 'Такими темпами я никогда не заберу мотоцикл из мастерской.',
        hintEs: 'a este paso · sacar · moto · taller',
        answer: 'A este paso no voy a sacar nunca la moto del taller.',
        audioEs: 'A este paso no voy a sacar nunca la moto del taller.',
      },
      {
        id: 'c4-tw-6',
        direction: 'es-to-ru',
        prompt: '¡Estad listos, no perdáis la cuenta atrás! ¡Tres, dos, uno, ya!',
        answer: 'Будьте готовы, не пропустите обратный отсчёт! Три, два, один, поехали!',
        audioEs: '¡Estad listos, no perdáis la cuenta atrás! ¡Tres, dos, uno, ya!',
      },
    ],
    filmStillTask: {
      image: charDanielaBabiImg,
      alt: 'Daniela maquillándose frente al espejo mientras Babi sonríe a su lado',
      title: 'Fotograma en casa · Hermanas antes de salir',
      characterQuestion:
        '¿Qué relación crees que tienen estas dos chicas al ver este fotograma y cómo es cada una?',
      prompts: [
        'Describe lo que están haciendo y cómo se nota la diferencia de edad entre ellas.',
        '¿Qué rasgos de carácter muestra la hermana pequeña y cuáles la mayor?',
        '¿Quién crees que manda más en casa de esta familia?',
      ],
      lifeQuestion:
        '¿Tienes hermanos o primos cercanos? Cuéntanos algún recuerdo divertido de prepararos juntos para una fiesta o un evento familiar.',
      usefulWords: [
        'complicidad',
        'hermana menor',
        'se maquilla',
        'quiere parecer mayor',
        'ambiente cálido',
        'se ríen juntas',
      ],
      modelAnswer:
        'Se nota enseguida que son hermanas con mucha complicidad: Daniela se pinta los labios con ilusión para parecer mayor antes de la fiesta, mientras Babi la observa sonriendo con cariño y un toque de humor protector.',
    },
  },

  'clip-5': {
    clipId: 'clip-5',
    b1Vocab: [
      {
        word: 'dejar de + infinitivo',
        definitionId: 'c5-d1',
        definition: 'Interrumpir o parar una acción que se estaba haciendo.',
      },
      {
        word: 'enseguida',
        definitionId: 'c5-d2',
        definition: 'Inmediatamente, al instante, sin esperar.',
      },
      {
        word: 'apetecer',
        definitionId: 'c5-d3',
        definition: 'Tener ganas de hacer o tomar algo («хотеться»).',
      },
      {
        word: 'ocurrirse',
        definitionId: 'c5-d4',
        definition: 'Venir una idea a la mente, a menudo con sorpresa («¿Cómo se te ocurre?»).',
      },
      {
        word: 'un muermo',
        definitionId: 'c5-d5',
        definition: 'Expresión coloquial para algo o alguien extremadamente aburrido.',
      },
      {
        word: 'al fondo',
        definitionId: 'c5-d6',
        definition: 'En la parte más alejada del interior de una sala o un lugar.',
      },
    ],
    sentenceLinks: [
      {
        id: 'c5-sl-1',
        left: 'Babi le pide a su hermana que deje de mirar',
        rightId: 'c5-sr-1',
        right: 'como si buscara desesperadamente a alguien.',
      },
      {
        id: 'c5-sl-2',
        left: 'El amigo casi no reconoce a Daniela',
        rightId: 'c5-sr-2',
        right: 'porque va muy maquillada para la fiesta.',
      },
      {
        id: 'c5-sl-3',
        left: 'Katina decidió marcharse de la otra fiesta',
        rightId: 'c5-sr-3',
        right: 'porque estaba llena de raros y era un muermo.',
      },
      {
        id: 'c5-sl-4',
        left: 'Alicia les señala dónde están las bebidas',
        rightId: 'c5-sr-4',
        right: 'y Katina arrastra a Babi al escuchar su canción favorita.',
      },
    ],
    translationWheel: [
      {
        id: 'c5-tw-1',
        direction: 'ru-to-es',
        prompt: 'Перестань смотреть так, будто отчаянно кого-то ищешь.',
        hintEs: 'dejar de mirar · como si buscaras · desesperadamente',
        answer: 'Deja de mirar como si buscaras desesperadamente a alguien.',
        audioEs: 'Deja de mirar como si buscaras desesperadamente a alguien.',
      },
      {
        id: 'c5-tw-2',
        direction: 'es-to-ru',
        prompt: 'Vas tan maquillada que no te había conocido. ¿Te apetece tomar algo?',
        answer: 'Ты так накрашена, что я тебя не узнал. Хочешь выпить чего-нибудь?',
        audioEs: 'Vas tan maquillada que no te había conocido. ¿Te apetece tomar algo?',
      },
      {
        id: 'c5-tw-3',
        direction: 'ru-to-es',
        prompt: 'Как тебе вообще в голову пришло заявиться сюда в таком виде?',
        hintEs: 'cómo se te ocurre · aparecer así',
        answer: '¿Cómo se te ocurre aparecer así?',
        audioEs: '¿Cómo se te ocurre aparecer así?',
      },
      {
        id: 'c5-tw-4',
        direction: 'es-to-ru',
        prompt: 'Tenía otra fiesta, pero estaba llena de raros. Un muermo.',
        answer: 'У меня была другая вечеринка, но там были одни странные типы. Сплошная скука.',
        audioEs: 'Tenía otra fiesta, pero estaba llena de raros. Un muermo.',
      },
      {
        id: 'c5-tw-5',
        direction: 'ru-to-es',
        prompt: 'Я сказала одному парню, который тоже скучал, чтобы он меня подвёз.',
        hintEs: 'le dije a uno · aburrirse · que me trajera',
        answer: 'Le dije a uno que también se aburría que me trajera.',
        audioEs: 'Le dije a uno que también se aburría que me trajera.',
      },
      {
        id: 'c5-tw-6',
        direction: 'es-to-ru',
        prompt: 'Ahí al fondo están las bebidas y fuera hay una barra.',
        answer: 'Там в глубине стоят напитки, а снаружи есть барная стойка.',
        audioEs: 'Ahí al fondo están las bebidas y fuera hay una barra.',
      },
    ],
    filmStillTask: {
      image: charPolloImg,
      alt: 'Pollo sonriendo con naturalidad con chaqueta verde en un ambiente cálido',
      title: 'Fotograma de personaje · ¿Cómo es Pollo?',
      characterQuestion:
        'Observa la sonrisa y la postura de Pollo: ¿quién crees que es este personaje en el grupo de amigos?',
      prompts: [
        'Describe su aspecto físico y su manera de vestir.',
        '¿Qué carácter transmite: leal, divertido, impulsivo o líder del grupo?',
        '¿Crees que es una buena influencia o una mala influencia para Hache?',
      ],
      lifeQuestion:
        '¿Tienes algún amigo muy espontáneo que siempre te convence para ir a planes improvisados (como Katina o Pollo)? Cuéntanos una anécdota.',
      usefulWords: [
        'sonrisa abierta',
        'aspecto cercano',
        'amigo leal',
        'espontáneo y gracioso',
        'buen compañero',
        'le gustan los retos',
      ],
      modelAnswer:
        'Pollo tiene un aspecto más cálido y cercano que Hache: su sonrisa abierta y su postura relajada transmiten simpatía, humor y lealtad. Parece el amigo inseparable que siempre anima al grupo a buscar planes y aventuras.',
    },
  },

  'clip-6': {
    clipId: 'clip-6',
    b1Vocab: [
      {
        word: 'zona alta',
        definitionId: 'c6-d1',
        definition: 'Barrios residenciales más ricos y exclusivos de una ciudad (en Barcelona, Sarrià-Pedralbes).',
      },
      {
        word: 'pijos',
        definitionId: 'c6-d2',
        definition: 'Palabra coloquial en España para jóvenes adinerados con estilo presumido.',
      },
      {
        word: 'pasar de algo',
        definitionId: 'c6-d3',
        definition: 'No tener ningún interés en algo o negarse a participar (coloquial).',
      },
      {
        word: 'llevar + tiempo + gerundio',
        definitionId: 'c6-d4',
        definition: 'Perífrasis B1 para expresar cuánto tiempo dura una acción que sigue activa.',
      },
      {
        word: 'estropear',
        definitionId: 'c6-d5',
        definition: 'Arruinar o echar a perder un momento, un plan o un objeto.',
      },
      {
        word: 'hija única',
        definitionId: 'c6-d6',
        definition: 'Persona que no tiene ni hermanos ni hermanas.',
      },
    ],
    sentenceLinks: [
      {
        id: 'c6-sl-1',
        left: 'Cuando Pollo menciona una fiesta privada en la zona alta,',
        rightId: 'c6-sr-1',
        right: 'Hache responde al principio que pasa de fiestas de pijos.',
      },
      {
        id: 'c6-sl-2',
        left: 'Babi lleva varios días intentando perdonar a Chico,',
        rightId: 'c6-sr-2',
        right: 'pero no encuentra una buena razón y no le sale.',
      },
      {
        id: 'c6-sl-3',
        left: 'Chico dice «típico de las mujeres»',
        rightId: 'c6-sr-3',
        right: 'y ese comentario es justo lo que lo estropea todo.',
      },
      {
        id: 'c6-sl-4',
        left: 'Alicia descubre enseguida el engaño de los chicos',
        rightId: 'c6-sr-4',
        right: 'porque ella es hija única y no tiene ningún hermano.',
      },
    ],
    translationWheel: [
      {
        id: 'c6-tw-1',
        direction: 'ru-to-es',
        prompt: 'Эй, чувак, сегодня закрытая вечеринка в богатом районе. — Мажоров?',
        hintEs: 'oye, tío · fiesta privada · zona alta · de pijos',
        answer: 'Oye, tío, hay una fiesta privada en la zona alta. — ¿De pijos?',
        audioEs: 'Oye, tío, hay una fiesta privada en la zona alta. ¿De pijos?',
      },
      {
        id: 'c6-tw-2',
        direction: 'es-to-ru',
        prompt: 'Paso de fiestas de pijos, prefiero quedarme aquí con la moto.',
        answer: 'Плевать я хотел на мажорские тусовки, лучше останусь здесь с мотоциклом.',
        audioEs: 'Paso de fiestas de pijos, prefiero quedarme aquí con la moto.',
      },
      {
        id: 'c6-tw-3',
        direction: 'ru-to-es',
        prompt: 'Я уже несколько дней пытаюсь найти причину, чтобы простить тебя, и у меня не получается.',
        hintEs: 'llevar varios días · intentando · razón · perdonarte · no me sale',
        answer: 'Llevo varios días intentando encontrar la razón para perdonarte y no me sale.',
        audioEs: 'Llevo varios días intentando encontrar la razón para perdonarte y no me sale.',
      },
      {
        id: 'c6-tw-4',
        direction: 'es-to-ru',
        prompt: '¿Ves? Ese «típico» es justo lo que lo estropea todo.',
        answer: 'Видишь? Вот это «типично» как раз и портит всё.',
        audioEs: '¿Ves? Ese típico es justo lo que lo estropea todo.',
      },
      {
        id: 'c6-tw-5',
        direction: 'ru-to-es',
        prompt: 'Звонил твой брат, сказал, что придёт с парой друзей. — Но я же единственный ребёнок!',
        hintEs: 'ha llamado · un par de amigos · pero si yo soy hija única',
        answer: 'Ha llamado tu hermano, dice que viene con un par de amigos. — ¡Pero si yo soy hija única!',
        audioEs: 'Ha llamado tu hermano, dice que viene con un par de amigos. ¡Pero si yo soy hija única!',
      },
      {
        id: 'c6-tw-6',
        direction: 'es-to-ru',
        prompt: '¿Qué tengo que hacer para que me perdones de una vez?',
        answer: 'Что мне нужно сделать, чтобы ты меня наконец простила?',
        audioEs: '¿Qué tengo que hacer para que me perdones de una vez?',
      },
    ],
    filmStillTask: {
      image: charGangImg,
      alt: 'Grupo de amigos de Hache riendo con gestos desafiantes en la entrada de la fiesta',
      title: 'Fotograma del grupo · Invitados sin invitación',
      characterQuestion:
        'Mira las caras y los gestos de esta pandilla frente a la puerta: ¿qué sensación te dan?',
      prompts: [
        'Describe la ropa, las expresiones y el lenguaje corporal del grupo.',
        '¿Qué palabras usarías para describir su carácter en este momento?',
        'Si fueras Alicia y los vieras detrás del cristal, ¿les abrirías la puerta?',
      ],
      lifeQuestion:
        '¿Alguna vez alguien arruinó una reunión o una fiesta a la que fuiste, o apareció alguien totalmente inesperado? Cuenta qué pasó.',
      usefulWords: [
        'gestos burlones',
        'ropa oscura y callejera',
        'actitud provocadora',
        'buscan llamar la atención',
        'no inspiran confianza',
        'en grupo se sienten fuertes',
      ],
      modelAnswer:
        'El grupo viste con ropa oscura, gorros y chaquetas urbanas, y se ríe con gestos burlones y desafiantes. En pandilla se muestran seguros y provocadores, buscando incomodar a los invitados de la fiesta.',
    },
  },

  'clip-7': {
    clipId: 'clip-7',
    b1Vocab: [
      {
        word: 'adelantarse a alguien',
        definitionId: 'c7-d1',
        definition: 'Llegar antes que otra persona o hacer algo antes que ella.',
      },
      {
        word: 'hurgar',
        definitionId: 'c7-d2',
        definition: 'Remover o buscar dentro de un bolso, bolsillo o cajón sin permiso.',
      },
      {
        word: 'paga semanal',
        definitionId: 'c7-d3',
        definition: 'Dinero que los padres entregan cada semana a sus hijos adolescentes.',
      },
      {
        word: 'pasar hambre',
        definitionId: 'c7-d4',
        definition: 'Quedarse sin comer o sin dinero suficiente para comida.',
      },
      {
        word: 'media neurona',
        definitionId: 'c7-d5',
        definition: 'Burla irónica para decir que alguien actúa con poca inteligencia.',
      },
      {
        word: 'escoltar',
        definitionId: 'c7-d6',
        definition: 'Acompañar a alguien de cerca protegiéndolo, como a una persona importante.',
      },
    ],
    sentenceLinks: [
      {
        id: 'c7-sl-1',
        left: 'Katina no puede coger su propio bolso',
        rightId: 'c7-sr-1',
        right: 'porque Pollo se le ha adelantado y está hurgando dentro.',
      },
      {
        id: 'c7-sl-2',
        left: 'Pollo se queda con el billete de cincuenta euros',
        rightId: 'c7-sr-2',
        right: 'y le propone a Katina pasar a recogerla mañana para invitarla a comer.',
      },
      {
        id: 'c7-sl-3',
        left: 'Katina rechaza la invitación con sarcasmo',
        rightId: 'c7-sr-3',
        right: 'diciendo que cuando paga ella prefiere elegir a su acompañante.',
      },
      {
        id: 'c7-sl-4',
        left: 'Al final de la escena, Babi se da cuenta',
        rightId: 'c7-sr-4',
        right: 'de que Hache es el mismo chico que le gritó «fea» en el atasco.',
      },
    ],
    translationWheel: [
      {
        id: 'c7-tw-1',
        direction: 'ru-to-es',
        prompt: 'Разве мама тебе не говорила, что нельзя рыться в сумочке у девушек?',
        hintEs: 'no te ha dicho · hurgar · bolso · señoritas',
        answer: '¿A ti no te ha dicho tu madre que no se hurga en el bolso de las señoritas?',
        audioEs: '¿A ti no te ha dicho tu madre que no se hurga en el bolso de las señoritas?',
      },
      {
        id: 'c7-tw-2',
        direction: 'es-to-ru',
        prompt: 'Cuando pago yo, me gusta elegir a mi acompañante.',
        answer: 'Когда плачу я, мне нравится самой выбирать своего спутника.',
        audioEs: 'Cuando pago yo, me gusta elegir a mi acompañante.',
      },
      {
        id: 'c7-tw-3',
        direction: 'ru-to-es',
        prompt: 'Ни я не смеюсь над твоими шутками, ни ты не поймёшь мои. Пол-извилины!',
        hintEs: 'ni yo me río · tuyos · entender · míos · media neurona',
        answer: 'Ni yo me río con los tuyos ni tú vas a entender los míos. Media neurona.',
        audioEs: 'Ni yo me río con los tuyos ni tú vas a entender los míos. Media neurona.',
      },
      {
        id: 'c7-tw-4',
        direction: 'es-to-ru',
        prompt: 'Si quieres, mañana te paso a recoger y te invito a comer.',
        answer: 'Если хочешь, завтра я за тобой заеду и приглашу тебя пообедать.',
        audioEs: 'Si quieres, mañana te paso a recoger y te invito a comer.',
      },
      {
        id: 'c7-tw-5',
        direction: 'ru-to-es',
        prompt: 'А, так это ты не переставал кричать глупости сегодня утром?',
        hintEs: 'eras tú · no parabas de gritar · estupideces · esta mañana',
        answer: 'Ah, ¿eras tú el que no parabas de gritar estupideces esta mañana?',
        audioEs: 'Ah, ¿eras tú el que no parabas de gritar estupideces esta mañana?',
      },
      {
        id: 'c7-tw-6',
        direction: 'es-to-ru',
        prompt: 'Pues pasaré hambre toda la semana por tu culpa.',
        answer: 'Ну что ж, буду голодать всю неделю по твоей вине.',
        audioEs: 'Pues pasaré hambre toda la semana por tu culpa.',
      },
    ],
    filmStillTask: {
      image: charPolloImg,
      alt: 'Pollo sonriendo con descaro en la fiesta tras ser sorprendido por Katina',
      title: 'Katina y Pollo en la fiesta',
      characterQuestion:
        'Fíjate en la actitud de Pollo y en cómo le responde Katina cuando lo pilla hurgando en su bolso: ¿qué impresión te da cada uno al principio?',
      prompts: [
        'Al principio Katina reacciona con dureza e ironía: ¿qué notas en su tono y en su manera de hablarle?',
        'Aunque se siente algo incómoda por la situación, no tiembla delante de Pollo: ¿qué dice eso sobre su carácter?',
        '¿Por qué crees que Pollo responde con bromas y chistes en lugar de enfadarse o marcharse?',
      ],
      lifeQuestion:
        '¿Alguna vez te sentiste incómodo ante una broma pesada, pero mantuviste la firmeza y no te dejaste intimidar? Cuéntalo en español.',
      usefulWords: [
        'reacciona con dureza',
        'algo incómoda',
        'no tiembla delante de él',
        'no se deja intimidar',
        'descarado e irónico',
        'mantiene la firmeza',
      ],
      modelAnswer:
        'En esta escena Pollo actúa con descaro y sonrisa burlona, pero Katina le contesta con dureza e ironía desde el primer segundo. Aunque la situación resulta algo incómoda, ella no tiembla delante de él ni se deja intimidar.',
    },
  },
};
