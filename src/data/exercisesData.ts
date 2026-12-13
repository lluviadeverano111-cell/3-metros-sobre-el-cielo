import capsulaImg from '../assets/images/word_capsula_1794611121511.jpg';
import espiralImg from '../assets/images/word_espiral_1794611121831.jpg';
import hundirImg from '../assets/images/word_hundir_1794611122198.jpg';
import tormentaImg from '../assets/images/word_tormenta_1794611120353.jpg';

export interface VisualExerciseItem {
  id: string;
  image: string;
  alt: string;
  clueSentence: string;
  correctWord: string;
  options: readonly string[];
  explanation: string;
}

export interface MatchingWordItem {
  word: string;
  pos: string;
  definitionId: string;
}

export interface MatchingDefinitionItem {
  id: string;
  text: string;
}

export interface SentenceBuilderItem {
  id: string;
  prompt: string;
  tokens: readonly string[];
  correctSentence: string;
  hintWord: string;
}

export interface GrammarPoint {
  id: string;
  title: string;
  level: string;
  summary: string;
  example: string;
}

export interface GrammarQuizItem {
  id: number;
  sentence: string;
  options: readonly string[];
  correctOption: string;
  explanation: string;
}

export const TARGET_WORDS: readonly string[] = [
  'adorar',
  'hundir',
  'odiar',
  'jurar',
  'infierno',
  'corriente',
  'circular',
  'cápsula',
  'tormenta',
  'espiral',
];

export const VISUAL_EXERCISES: readonly VisualExerciseItem[] = [
  {
    id: 'vis-tormenta',
    image: tormentaImg,
    alt: 'Nubes de arena y viento girando sobre el desierto al atardecer',
    clueSentence: 'Tu cabeza es una ______ de arena que no deja de girar.',
    correctWord: 'tormenta',
    options: ['tormenta', 'cápsula', 'corriente', 'espiral'],
    explanation:
      '«Tormenta» significa tempestad fuerte de viento, lluvia o arena.',
  },
  {
    id: 'vis-espiral',
    image: espiralImg,
    alt: 'Escalera de caracol vista desde arriba con curvas concéntricas',
    clueSentence: 'Cada noche se vuelve una ______ sin principio ni final.',
    correctWord: 'espiral',
    options: ['espiral', 'tormenta', 'infierno', 'cápsula'],
    explanation:
      '«Espiral» describe una curva que da vueltas alrededor de un centro, o una situación repetitiva difícil de frenar.',
  },
  {
    id: 'vis-capsula',
    image: capsulaImg,
    alt: 'Pequeña nave o vehículo cerrado de cristal y metal flotando en el espacio',
    clueSentence: 'Para viajar a otros planetas, te di una ______ especial.',
    correctWord: 'cápsula',
    options: ['cápsula', 'corriente', 'tormenta', 'circular'],
    explanation:
      '«Cápsula» es un recipiente cerrado o cabina espacial diseñada para proteger o transportar algo.',
  },
  {
    id: 'vis-hundir',
    image: hundirImg,
    alt: 'Pequeño barco de madera sumergiéndose entre olas oscuras',
    clueSentence: 'Ese ángel negro nos puede ______ a los dos bajo el agua.',
    correctWord: 'hundir',
    options: ['hundir', 'jurar', 'adorar', 'odiar'],
    explanation:
      '«Hundir» significa hacer que algo baje hasta el fondo o provocar una caída emocional.',
  },
];

export const MATCHING_WORDS: readonly MatchingWordItem[] = [
  { word: 'adorar', pos: 'Verbo', definitionId: 'def-adorar' },
  { word: 'hundir', pos: 'Verbo', definitionId: 'def-hundir' },
  { word: 'odiar', pos: 'Verbo', definitionId: 'def-odiar' },
  { word: 'jurar', pos: 'Verbo', definitionId: 'def-jurar' },
  { word: 'infierno', pos: 'Sustantivo', definitionId: 'def-infierno' },
  { word: 'corriente', pos: 'Sustantivo / Adjetivo', definitionId: 'def-corriente' },
  { word: 'circular', pos: 'Adjetivo / Verbo', definitionId: 'def-circular' },
  { word: 'cápsula', pos: 'Sustantivo', definitionId: 'def-capsula' },
  { word: 'tormenta', pos: 'Sustantivo', definitionId: 'def-tormenta' },
  { word: 'espiral', pos: 'Sustantivo / Adjetivo', definitionId: 'def-espiral' },
];

export const MATCHING_DEFINITIONS: readonly MatchingDefinitionItem[] = [
  {
    id: 'def-capsula',
    text: 'Cabina pequeña o envoltura cerrada usada en el espacio o en medicina.',
  },
  {
    id: 'def-jurar',
    text: 'Prometer algo con total firmeza poniendo la palabra o el honor por delante.',
  },
  {
    id: 'def-corriente',
    text: 'Movimiento continuo de agua, aire o electricidad; también significa normal o habitual.',
  },
  {
    id: 'def-espiral',
    text: 'Línea curva que gira en círculos cada vez más cerrados o abiertos.',
  },
  {
    id: 'def-adorar',
    text: 'Sentir un cariño, amor o admiración muy profundos por alguien o algo.',
  },
  {
    id: 'def-infierno',
    text: 'Lugar simbólico de gran sufrimiento o tormento en la cultura y literatura.',
  },
  {
    id: 'def-tormenta',
    text: 'Fenómeno atmosférico violento con viento intenso, lluvia o arena.',
  },
  {
    id: 'def-circular',
    text: 'Que tiene forma de círculo; como verbo, moverse o desplazarse por una vía.',
  },
  {
    id: 'def-odiar',
    text: 'Sentir un rechazo extremo o aversión intensa hacia alguien o algo.',
  },
  {
    id: 'def-hundir',
    text: 'Sumergir algo hasta el fondo o hacer que alguien pierda el ánimo.',
  },
];

export const SENTENCE_BUILDERS: readonly SentenceBuilderItem[] = [
  {
    id: 'sb-1',
    prompt: 'Ordena las palabras para expresar una promesa en pasado o condicional:',
    tokens: ['Me', 'juras', 'que', 'cambiarías', 'por', 'mí.'],
    correctSentence: 'Me juras que cambiarías por mí.',
    hintWord: 'jurar',
  },
  {
    id: 'sb-2',
    prompt: 'Forma una oración sobre sentimientos contradictorios:',
    tokens: ['No', 'puedo', 'adorar', 'y', 'odiar', 'a', 'la', 'vez.'],
    correctSentence: 'No puedo adorar y odiar a la vez.',
    hintWord: 'adorar / odiar',
  },
  {
    id: 'sb-3',
    prompt: 'Construye una metáfora sobre una noche difícil:',
    tokens: ['Cada', 'noche', 'se', 'convierte', 'en', 'una', 'espiral.'],
    correctSentence: 'Cada noche se convierte en una espiral.',
    hintWord: 'espiral',
  },
  {
    id: 'sb-4',
    prompt: 'Ordena la frase sobre el viaje espacial de la canción:',
    tokens: ['Viajamos', 'en', 'una', 'cápsula', 'por', 'corrientes', 'circulares.'],
    correctSentence: 'Viajamos en una cápsula por corrientes circulares.',
    hintWord: 'cápsula / corriente / circular',
  },
  {
    id: 'sb-5',
    prompt: 'Forma una oración con valor transitivo:',
    tokens: ['La', 'tormenta', 'puede', 'hundir', 'nuestro', 'barco.'],
    correctSentence: 'La tormenta puede hundir nuestro barco.',
    hintWord: 'tormenta / hundir',
  },
];

export const GRAMMAR_POINTS: readonly GrammarPoint[] = [
  {
    id: 'gr-condicional',
    title: '«Jurar que» + условное наклонение (Condicional simple)',
    level: 'B1',
    summary:
      'Когда человек даёт обещание или говорит о будущем действии с оттенком гипотезы и сомнения, после «jurar que» используется простое условное наклонение — Condicional simple («cambiarías») или будущее время («cambiarás»). В песне фраза «Me juras que cambiarías» передаёт сомнение: герой не уверен, что обещание действительно будет выполнено.',
    example: 'Me juras que cambiarías si te diera otra oportunidad.',
  },
  {
    id: 'gr-hundir',
    title: 'Переходный глагол «hundir» и возвратный «hundirse»',
    level: 'B1',
    summary:
      'Глагол «hundir» без возвратной частицы «se» является переходным и требует прямого дополнения: кто-то или что-то топит кого-то («Ese secreto nos hunde» — «Этот секрет тянет нас ко дну»). Возвратная форма «hundirse» показывает, что сам субъект погружается на дно или впадает в тяжёлое состояние («Me hundo en la tristeza»).',
    example: 'El miedo nos hunde, pero no quiero hundirme contigo.',
  },
  {
    id: 'gr-polisemia',
    title: 'Разные части речи у слов «corriente» и «circular»',
    level: 'B1',
    summary:
      'В испанском языке слово «corriente» может быть существительным женского рода («una corriente de aire», «corrientes circulares» — поток, течение) и неизменяемым по роду прилагательным («un día corriente» — обычный день). Слово «circular» также бывает и прилагательным («una plaza circular» — круглая площадь), и глаголом 1-го спряжения («circular en moto por Barcelona» — ездить по городу).',
    example: 'Las motos suelen circular rápido por esa avenida circular.',
  },
  {
    id: 'gr-sentimientos',
    title: '«Adorar» и «odiar» + инфинитив или Subjuntivo',
    level: 'B1',
    summary:
      'Глаголы сильных чувств «adorar» (обожать) и «odiar» (ненавидеть) на уровне B1 требуют разной конструкции. Если субъект один, после них ставится инфинитив («Odio caer otra vez» — «Ненавижу снова падать»). Если же подлежащие разные, после «que» обязательно употребляется Presente de Subjuntivo («Odio que mientas»; «Adoro que llegues a tiempo»).',
    example: 'Odio que vuelvas a caer en los mismos errores.',
  },
];

export const GRAMMAR_QUIZ: readonly GrammarQuizItem[] = [
  {
    id: 1,
    sentence: 'En la canción dice «Me juras que ______», expresando una promesa poco segura.',
    options: ['cambiarías', 'cambiaste', 'cambia'],
    correctOption: 'cambiarías',
    explanation:
      'Простое условное наклонение («cambiarías») здесь передаёт гипотетическое обещание с оттенком сомнения.',
  },
  {
    id: 2,
    sentence: 'Después de la discusión, Hache ______ en sus propios pensamientos.',
    options: ['se hundió', 'hundió a', 'hundirse'],
    correctOption: 'se hundió',
    explanation:
      'Когда действие направлено на самого субъекта (внутреннее погружение в мысли), используется возвратная форма «hundirse» → «se hundió».',
  },
  {
    id: 3,
    sentence: 'Odio que tú ______ siempre en el mismo problema.',
    options: ['caigas', 'caes', 'caer'],
    correctOption: 'caigas',
    explanation:
      'При двух разных подлежащих («yo» odio / «tú» caes) после глаголов эмоций с «que» обязательно ставится сослагательное наклонение Subjuntivo («caigas»).',
  },
  {
    id: 4,
    sentence: 'En «Por Barcelona está prohibido circular a más de cincuenta kilómetros por hora», la palabra «circular» es ______.',
    options: ['un verbo', 'un sustantivo', 'un adverbio'],
    correctOption: 'un verbo',
    explanation:
      'В этом контексте слово «circular» выступает в роли глагола со значением «ездить, двигаться по дороге».',
  },
];
