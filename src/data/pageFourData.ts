export interface ComparisonDifference {
  title: string;
  text: string;
}

export interface ComparisonQuizItem {
  id: number;
  statement: string;
  answer: 'parodia' | 'original' | 'ambos';
  explanation: string;
}

export const VIDEO_ATTACHMENT_SRC =
  '/assets/aistudio/video_2026-11-13_10-31-46_b1edbbef.mp4';

export const PAGE_FOUR_PROMPT =
  '¿En qué se diferencia este vídeo de la escena original de la película «Tres metros sobre el cielo»?';

export const PAGE_FOUR_GUIDE =
  'Observa los personajes, el ambiente de la discoteca, el baile bajo el foco y compara qué cambia y qué permanece igual.';

export const COMPARISON_CONNECTORS: readonly string[] = [
  'A diferencia de la escena original,',
  'En lugar de los actores,',
  'Mientras que en la película...',
];

export const KEY_DIFFERENCES: readonly ComparisonDifference[] = [
  {
    title: 'Los protagonistas son gatos',
    text: 'En lugar de Mario Casas (Hache) y María Valverde (Babi), los papeles principales los interpretan dos gatos: un gato blanco con gorra en el balcón y un gato dorado en la pista.',
  },
  {
    title: 'El tono humorístico frente al drama',
    text: 'En la película, este reencuentro en la discoteca tiene mucha tensión dramática y romántica; en cambio, el vídeo convierte la escena en una parodia cómica y tierna.',
  },
  {
    title: 'El baile bajo el foco',
    text: 'En la versión original, Babi baila con naturalidad entre la multitud mientras Hache la observa desde arriba; aquí, el gato dorado se sostiene sobre dos patas en el centro del foco rodeado de personas.',
  },
  {
    title: 'Lo que se mantiene igual',
    text: 'Se conservan la canción «La tormenta de arena» de Dorian, la iluminación azul y cálida de la discoteca, el plano desde la barandilla superior y el foco blanco sobre la pista.',
  },
];

export const COMPARISON_QUIZ: readonly ComparisonQuizItem[] = [
  {
    id: 1,
    statement:
      'Un gato blanco con gorra negra y ojos de distinto color observa desde la barandilla.',
    answer: 'parodia',
    explanation:
      'En el vídeo parodia, el gato blanco ocupa el lugar de Hache en el piso superior.',
  },
  {
    id: 2,
    statement:
      'Hache y Babi intercambian miradas llenas de tensión emocional en medio de la noche.',
    answer: 'original',
    explanation:
      'La escena original de la película destaca por su intensidad dramática y romántica entre los dos protagonistas.',
  },
  {
    id: 3,
    statement:
      'Suena la canción «La tormenta de arena» de Dorian en una discoteca oscura con foco central.',
    answer: 'ambos',
    explanation:
      'Tanto la película original como la parodia comparten exactamente la misma música y puesta en escena lumínica.',
  },
  {
    id: 4,
    statement:
      'Quien baila bajo el foco blanco se mantiene de pie sobre dos patas delante del público.',
    answer: 'parodia',
    explanation:
      'Ese detalle cómico del gato dorado bailando erguido pertenece exclusivamente al vídeo parodia.',
  },
];
