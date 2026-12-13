import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Columns2,
  Compass,
  Film,
  Headphones,
  MessageSquare,
  MessageSquareQuote,
  PenLine,
  Puzzle,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Users,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { useMemo, useState } from 'react';
import { CLIP_EXERCISES } from '../data/clipExercisesData';
import { CLIP_EXTENDED_EXERCISES } from '../data/clipExercisesExtended';
import {
  SCENE_RICH_DRILLS,
  type RichExerciseTabKey,
} from '../data/clipRichDrills';
import type { ClipQuestion } from '../data/pageFiveData';
import { AudioButton } from './AudioButton';
import { ClickableText, type ClickedWordPayload } from './ClickableText';
import { ClipOneVocabExercises } from './ClipOneVocabExercises';
import { ClipQuestionsWheel } from './ClipQuestionsWheel';
import {
  BuildSentenceDrill,
  FlipCardsDrill,
  ListenChooseDrill,
  ReactionModelsDrill,
  ReactionQuizDrill,
  ReactionScenariosDrill,
  SituationFlipDrill,
  SortColumnsDrill,
  SpotErrorDrill,
  VocabMatchRuDrill,
  WordBankClozeDrill,
} from './RichExerciseWidgets';
import { SpinWheel, type WheelSegment } from './SpinWheel';

const PAIR_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'] as const;

type VerticalBlockKey = RichExerciseTabKey | 'reactionQuiz' | 'questionsWheel';

const BLOCK_META: Record<
  VerticalBlockKey,
  { title: string; icon: ReactNode }
> = {
  clip1Vocab: {
    title: 'Vocabulario del juicio',
    icon: <BookOpen className="h-4 w-4 text-sky-600" aria-hidden="true" />,
  },
  vocabMatch: {
    title: '',
    icon: <BookOpen className="h-4 w-4 text-sky-600" aria-hidden="true" />,
  },
  vocabMatchRu: {
    title: '',
    icon: <BookOpen className="h-4 w-4 text-sky-600" aria-hidden="true" />,
  },
  flipCards: {
    title: 'Vocabulario',
    icon: <RefreshCw className="h-4 w-4 text-sky-600" aria-hidden="true" />,
  },
  wordBankCloze: {
    title: '',
    icon: <PenLine className="h-4 w-4 text-sky-600" aria-hidden="true" />,
  },
  spotError: {
    title: 'Corrige el error',
    icon: <AlertCircle className="h-4 w-4 text-amber-600" aria-hidden="true" />,
  },
  buildSentence: {
    title: 'Construye la frase',
    icon: <Puzzle className="h-4 w-4 text-sky-600" aria-hidden="true" />,
  },
  sortColumns: {
    title: 'Clasifica las expresiones',
    icon: <Columns2 className="h-4 w-4 text-sky-600" aria-hidden="true" />,
  },
  situationFlip: {
    title: '¿Qué dirías tú?',
    icon: (
      <MessageSquareQuote className="h-4 w-4 text-sky-600" aria-hidden="true" />
    ),
  },
  listenChoose: {
    title: '¿Qué has oído?',
    icon: <Headphones className="h-4 w-4 text-sky-600" aria-hidden="true" />,
  },
  reactionModels: {
    title: '¿Cómo reaccionan distintas personas?',
    icon: <Users className="h-4 w-4 text-sky-600" aria-hidden="true" />,
  },
  reactionQuiz: {
    title: 'Práctica rápida · ¿Qué reacción encaja mejor?',
    icon: <CheckCircle2 className="h-4 w-4 text-sky-600" aria-hidden="true" />,
  },
  reactionScenarios: {
    title: 'Y tú, ¿cómo reaccionarías?',
    icon: (
      <MessageSquareQuote className="h-4 w-4 text-sky-600" aria-hidden="true" />
    ),
  },
  translationWheel: {
    title: 'Ruleta de traducción',
    icon: <Compass className="h-4 w-4 text-sky-600" aria-hidden="true" />,
  },
  dilemmaCards: {
    title: '¿Qué harías tú?',
    icon: <Sparkles className="h-4 w-4 text-amber-600" aria-hidden="true" />,
  },
  questionsWheel: {
    title: 'Preguntas sobre esta escena',
    icon: <MessageSquare className="h-4 w-4 text-sky-600" aria-hidden="true" />,
  },
  stillCarousel: {
    title: 'Fotograma de la escena',
    icon: <Film className="h-4 w-4 text-sky-600" aria-hidden="true" />,
  },
};

const STILL_SLIDE_LABELS = [
  'Primera impresión',
  'Aspecto y escena',
  'Carácter y actitud',
  'En su lugar',
  'Tu experiencia',
] as const;

function deterministicShuffle<T>(items: readonly T[], seed: number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = (i * 5 + seed * 3 + 1) % (i + 1);
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

interface ClipExercisesPanelProps {
  clipId: string;
  clipNumber: string;
  questions: readonly ClipQuestion[];
  selectedWordId: string | null;
  onWordClick: (payload: ClickedWordPayload) => void;
}

export function ClipExercisesPanel({
  clipId,
  clipNumber,
  questions,
  selectedWordId,
  onWordClick,
}: ClipExercisesPanelProps) {
  const baseBundle = CLIP_EXERCISES[clipId];
  const extBundle = CLIP_EXTENDED_EXERCISES[clipId];
  const richBundle = SCENE_RICH_DRILLS[clipId];

  const baseTabs: readonly RichExerciseTabKey[] = richBundle?.tabs ?? [
    'vocabMatch',
    'translationWheel',
    'stillCarousel',
  ];

  // Build ordered vertical exercise stack: lexical/interactive drills -> (reactionQuiz after reactionModels) -> questions wheel -> film still
  const verticalBlocks: VerticalBlockKey[] = useMemo(() => {
    const hasStill = baseTabs.includes('stillCarousel');
    const hasReactionQuiz = Boolean(
      richBundle?.reactionModels?.miniQuiz &&
        richBundle.reactionModels.miniQuiz.length > 0
    );
    const list: VerticalBlockKey[] = [];
    for (const tab of baseTabs) {
      if (tab === 'stillCarousel') continue;
      list.push(tab);
      if (tab === 'reactionModels' && hasReactionQuiz) {
        list.push('reactionQuiz');
      }
    }
    if (questions.length > 0) {
      list.push('questionsWheel');
    }
    if (hasStill) {
      list.push('stillCarousel');
    }
    return list;
  }, [baseTabs, questions.length, richBundle]);

  const b1Vocab = extBundle?.b1Vocab ?? baseBundle?.b1Vocab ?? [];
  const translationWheel =
    extBundle?.translationWheel ?? baseBundle?.translationWheel ?? [];
  const filmStillTask = extBundle?.filmStillTask ?? baseBundle?.filmStillTask;
  const dilemmaCards = extBundle?.dilemmaCards ?? [];

  // B1 Vocab match state
  const [activeVocabWord, setActiveVocabWord] = useState<string | null>(null);
  const [vocabPairs, setVocabPairs] = useState<Record<string, string>>({});
  const [vocabChecked, setVocabChecked] = useState(false);

  // Translation wheel state
  const [wheelIndex, setWheelIndex] = useState(0);
  const [shownWheelHints, setShownWheelHints] = useState<
    Record<string, boolean>
  >({});
  const [shownWheelAnswers, setShownWheelAnswers] = useState<
    Record<string, boolean>
  >({});
  const [doneWheelIds, setDoneWheelIds] = useState<Set<string>>(
    () => new Set()
  );

  // Dilemma carousel state
  const [dilemmaSlide, setDilemmaSlide] = useState(0);
  const [dilemmaChoices, setDilemmaChoices] = useState<Record<string, string>>(
    {}
  );

  // Film still carousel state (1 question at a time, zero textarea)
  const [stillSlide, setStillSlide] = useState(0);
  const [showStillWords, setShowStillWords] = useState(false);
  const [showStillModel, setShowStillModel] = useState(false);

  const seed = Number.parseInt(clipNumber, 10) || 1;

  const shuffledVocabDefs = useMemo(
    () => (b1Vocab.length > 0 ? deterministicShuffle(b1Vocab, seed + 2) : []),
    [b1Vocab, seed]
  );

  const stillSlides = useMemo(() => {
    if (!filmStillTask) return [];
    const slides: { label: string; question: string }[] = [
      {
        label: STILL_SLIDE_LABELS[0],
        question: filmStillTask.characterQuestion,
      },
    ];
    filmStillTask.prompts.forEach((p, idx) => {
      slides.push({
        label: STILL_SLIDE_LABELS[idx + 1] ?? `Pregunta ${idx + 2}`,
        question: p,
      });
    });
    slides.push({
      label: STILL_SLIDE_LABELS[4],
      question: filmStillTask.lifeQuestion,
    });
    return slides;
  }, [filmStillTask]);

  if (!baseBundle && !extBundle && !richBundle && questions.length === 0) {
    return null;
  }

  const handleVocabDefClick = (defId: string) => {
    if (!activeVocabWord) {
      const existingWord = Object.entries(vocabPairs).find(
        ([, val]) => val === defId
      )?.[0];
      if (existingWord) {
        setVocabPairs((prev) => {
          const next = { ...prev };
          delete next[existingWord];
          return next;
        });
        setVocabChecked(false);
      }
      return;
    }

    setVocabPairs((prev) => {
      const next = { ...prev };
      for (const [w, d] of Object.entries(next)) {
        if (d === defId && w !== activeVocabWord) delete next[w];
      }
      next[activeVocabWord] = defId;
      return next;
    });
    setActiveVocabWord(null);
    setVocabChecked(false);
  };

  const toggleWheelDone = (id: string) => {
    setDoneWheelIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const vocabCount = Object.keys(vocabPairs).length;
  const vocabCorrectCount = b1Vocab.reduce(
    (acc, item) => (vocabPairs[item.word] === item.definitionId ? acc + 1 : acc),
    0
  );

  const wheelSegments: WheelSegment[] = translationWheel.map((item, idx) => ({
    id: item.id,
    shortLabel: `${idx + 1}`,
    badgeText: item.direction === 'ru-to-es' ? 'RU→ES' : 'ES→RU',
  }));
  const activeWheelItem =
    translationWheel[wheelIndex] ?? translationWheel[0] ?? null;

  const activeStillSlide = stillSlides[stillSlide] ?? stillSlides[0] ?? null;
  const activeDilemma = dilemmaCards[dilemmaSlide] ?? dilemmaCards[0] ?? null;

  const renderBlockContent = (blockKey: VerticalBlockKey): ReactNode => {
    switch (blockKey) {
      case 'clip1Vocab':
        return (
          <ClipOneVocabExercises
            selectedWordId={selectedWordId}
            onWordClick={onWordClick}
            embedded
          />
        );

      case 'flipCards':
        return richBundle?.flipCards ? (
          <FlipCardsDrill
            items={richBundle.flipCards}
            selectedWordId={selectedWordId}
            onWordClick={onWordClick}
          />
        ) : null;

      case 'wordBankCloze':
        return richBundle?.wordBankCloze ? (
          <WordBankClozeDrill
            data={richBundle.wordBankCloze}
            seed={seed}
            selectedWordId={selectedWordId}
            onWordClick={onWordClick}
          />
        ) : null;

      case 'spotError':
        return richBundle?.spotError ? (
          <SpotErrorDrill
            items={richBundle.spotError}
            selectedWordId={selectedWordId}
            onWordClick={onWordClick}
          />
        ) : null;

      case 'buildSentence':
        return richBundle?.buildSentence ? (
          <BuildSentenceDrill
            items={richBundle.buildSentence}
            seed={seed}
            selectedWordId={selectedWordId}
            onWordClick={onWordClick}
          />
        ) : null;

      case 'sortColumns':
        return richBundle?.sortColumns ? (
          <SortColumnsDrill data={richBundle.sortColumns} seed={seed} />
        ) : null;

      case 'situationFlip':
        return richBundle?.situationFlip ? (
          <SituationFlipDrill
            items={richBundle.situationFlip}
            selectedWordId={selectedWordId}
            onWordClick={onWordClick}
          />
        ) : null;

      case 'vocabMatchRu':
        return richBundle?.vocabMatchRu ? (
          <VocabMatchRuDrill items={richBundle.vocabMatchRu} seed={seed} />
        ) : null;

      case 'listenChoose':
        return richBundle?.listenChoose ? (
          <ListenChooseDrill
            items={richBundle.listenChoose}
            selectedWordId={selectedWordId}
            onWordClick={onWordClick}
          />
        ) : null;

      case 'reactionModels':
        return richBundle?.reactionModels ? (
          <ReactionModelsDrill
            data={richBundle.reactionModels}
            selectedWordId={selectedWordId}
            onWordClick={onWordClick}
          />
        ) : null;

      case 'reactionQuiz':
        return richBundle?.reactionModels?.miniQuiz?.length ? (
          <ReactionQuizDrill
            items={richBundle.reactionModels.miniQuiz}
            selectedWordId={selectedWordId}
            onWordClick={onWordClick}
          />
        ) : null;

      case 'reactionScenarios':
        return richBundle?.reactionScenarios ? (
          <ReactionScenariosDrill
            items={richBundle.reactionScenarios}
            selectedWordId={selectedWordId}
            onWordClick={onWordClick}
          />
        ) : null;

      case 'questionsWheel':
        return questions.length > 0 ? (
          <ClipQuestionsWheel
            clipId={clipId}
            questions={questions}
            selectedWordId={selectedWordId}
            onWordClick={onWordClick}
            embedded
          />
        ) : null;

      case 'vocabMatch':
        if (b1Vocab.length === 0) return null;
        return (
          <div className="space-y-4">
            {vocabCount > 0 && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setVocabPairs({});
                    setActiveVocabWord(null);
                    setVocabChecked(false);
                  }}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-medium text-sky-800 transition-colors hover:bg-sky-100 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reiniciar
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,260px)_minmax(0,1fr)]">
              <div className="space-y-2">
                {b1Vocab.map((item, idx) => {
                  const letter = PAIR_LETTERS[idx];
                  const isActive = activeVocabWord === item.word;
                  const pairedDef = vocabPairs[item.word];
                  const isOk = vocabChecked && pairedDef === item.definitionId;
                  const isBad =
                    vocabChecked &&
                    Boolean(pairedDef) &&
                    pairedDef !== item.definitionId;

                  let style =
                    'border-sky-100 bg-sky-50/40 hover:border-sky-300';
                  if (isActive) {
                    style =
                      'border-sky-500 bg-sky-100/80 ring-1 ring-sky-400/40';
                  } else if (isOk) {
                    style = 'border-emerald-300 bg-emerald-50';
                  } else if (isBad) {
                    style = 'border-rose-300 bg-rose-50';
                  } else if (pairedDef) {
                    style = 'border-sky-300 bg-sky-50';
                  }

                  return (
                    <div
                      key={item.word}
                      className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 transition-colors ${style}`}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setActiveVocabWord((prev) =>
                            prev === item.word ? null : item.word
                          )
                        }
                        className="flex flex-1 items-center gap-2.5 text-left cursor-pointer"
                      >
                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-sky-100 text-xs font-semibold text-sky-800">
                          {letter}
                        </span>
                        <span className="text-sm font-medium text-slate-800">
                          {item.word}
                          {item.registerTag && (
                            <span className="ml-1.5 text-[11px] font-normal text-amber-700">
                              ({item.registerTag})
                            </span>
                          )}
                        </span>
                      </button>
                      <AudioButton text={item.word} compact />
                    </div>
                  );
                })}
              </div>

              <div className="space-y-2">
                {shuffledVocabDefs.map((defItem) => {
                  const pairedWord =
                    Object.entries(vocabPairs).find(
                      ([, dId]) => dId === defItem.definitionId
                    )?.[0] ?? null;
                  const pairedIdx = pairedWord
                    ? b1Vocab.findIndex((w) => w.word === pairedWord)
                    : -1;
                  const letter =
                    pairedIdx >= 0 ? PAIR_LETTERS[pairedIdx] : null;
                  const isOk =
                    vocabChecked &&
                    Boolean(pairedWord) &&
                    pairedWord === defItem.word;
                  const isBad =
                    vocabChecked &&
                    Boolean(pairedWord) &&
                    pairedWord !== defItem.word;

                  let style = 'border-sky-100 bg-white hover:border-sky-300';
                  if (isOk) {
                    style = 'border-emerald-300 bg-emerald-50';
                  } else if (isBad) {
                    style = 'border-rose-300 bg-rose-50';
                  } else if (pairedWord) {
                    style = 'border-sky-300 bg-sky-50/70';
                  }

                  return (
                    <div
                      key={defItem.definitionId}
                      className={`flex items-start justify-between gap-2.5 rounded-xl border px-3.5 py-2.5 transition-colors ${style}`}
                    >
                      <button
                        type="button"
                        onClick={() => handleVocabDefClick(defItem.definitionId)}
                        className="flex flex-1 items-start gap-2.5 text-left cursor-pointer"
                      >
                        <span
                          className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-semibold ${
                            letter
                              ? 'bg-sky-600 text-white'
                              : 'border border-sky-200 bg-sky-50 text-slate-400'
                          }`}
                        >
                          {letter ?? '·'}
                        </span>
                        <span className="text-sm leading-relaxed text-slate-700">
                          {defItem.definition}
                        </span>
                      </button>
                      <AudioButton text={defItem.definition} compact />
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                disabled={vocabCount === 0}
                onClick={() => setVocabChecked(true)}
                className="min-h-[40px] rounded-xl bg-sky-600 px-5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer sm:text-sm"
              >
                Comprobar ({vocabCount}/{b1Vocab.length})
              </button>
              {vocabChecked && (
                <p className="text-sm font-medium text-sky-800">
                  Has acertado {vocabCorrectCount} de {b1Vocab.length}.
                </p>
              )}
            </div>
          </div>
        );

      case 'translationWheel':
        if (!activeWheelItem) return null;
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
              <SpinWheel
                segments={wheelSegments}
                selectedIndex={wheelIndex}
                completedIds={doneWheelIds}
                buttonLabel="Girar ruleta de frases"
                onSelectIndex={(idx) => setWheelIndex(idx)}
              />

              <div className="space-y-4 rounded-2xl border border-sky-100 bg-sky-50/55 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-wide text-sky-700">
                    {activeWheelItem.direction === 'ru-to-es'
                      ? `Frase ${wheelIndex + 1} · Traduce al español (RU → ES)`
                      : `Frase ${wheelIndex + 1} · Traduce al ruso (ES → RU)`}
                  </span>

                  <button
                    type="button"
                    onClick={() => toggleWheelDone(activeWheelItem.id)}
                    className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      doneWheelIds.has(activeWheelItem.id)
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                        : 'border-sky-200 bg-white text-slate-600 hover:bg-sky-50'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {doneWheelIds.has(activeWheelItem.id)
                        ? 'Traducida'
                        : 'Marcar hecha'}
                    </span>
                  </button>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <p className="flex-1 text-base font-medium leading-relaxed text-slate-900 sm:text-lg">
                    {activeWheelItem.direction === 'es-to-ru' ? (
                      <ClickableText
                        text={activeWheelItem.prompt}
                        idPrefix={`${activeWheelItem.id}-p`}
                        selectedId={selectedWordId}
                        onWordClick={onWordClick}
                      />
                    ) : (
                      activeWheelItem.prompt
                    )}
                  </p>
                  {activeWheelItem.direction === 'es-to-ru' && (
                    <AudioButton text={activeWheelItem.audioEs} compact />
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  {activeWheelItem.hintEs && (
                    <button
                      type="button"
                      onClick={() =>
                        setShownWheelHints((prev) => ({
                          ...prev,
                          [activeWheelItem.id]: !prev[activeWheelItem.id],
                        }))
                      }
                      className="min-h-[36px] rounded-lg border border-sky-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-sky-50 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {shownWheelHints[activeWheelItem.id]
                        ? 'Ocultar pistas'
                        : 'Ver palabras clave'}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      setShownWheelAnswers((prev) => ({
                        ...prev,
                        [activeWheelItem.id]: !prev[activeWheelItem.id],
                      }))
                    }
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50/90 px-3 py-1 text-xs font-medium text-amber-800 transition-colors hover:bg-amber-100/80 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>
                      {shownWheelAnswers[activeWheelItem.id]
                        ? 'Ocultar traducción'
                        : 'Ver traducción modelo'}
                    </span>
                    {shownWheelAnswers[activeWheelItem.id] ? (
                      <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {shownWheelHints[activeWheelItem.id] &&
                  activeWheelItem.hintEs && (
                    <p className="rounded-xl border border-sky-100 bg-white px-3.5 py-2 text-xs text-sky-800">
                      <ClickableText
                        text={activeWheelItem.hintEs}
                        idPrefix={`${activeWheelItem.id}-h`}
                        selectedId={selectedWordId}
                        onWordClick={onWordClick}
                      />
                    </p>
                  )}

                {shownWheelAnswers[activeWheelItem.id] && (
                  <div className="flex items-start justify-between gap-3 rounded-xl border border-emerald-200 bg-white px-4 py-3 text-sm leading-relaxed text-emerald-900">
                    <p>
                      {activeWheelItem.direction === 'ru-to-es' ? (
                        <ClickableText
                          text={activeWheelItem.answer}
                          idPrefix={`${activeWheelItem.id}-a`}
                          selectedId={selectedWordId}
                          onWordClick={onWordClick}
                        />
                      ) : (
                        activeWheelItem.answer
                      )}
                    </p>
                    <AudioButton text={activeWheelItem.audioEs} compact />
                  </div>
                )}
              </div>
            </div>
          </div>
        );

      case 'dilemmaCards':
        if (!activeDilemma) return null;
        return (
          <div className="space-y-4">
            <div className="flex justify-end">
              <span className="text-xs font-semibold text-sky-700 tabular-nums">
                {dilemmaSlide + 1} / {dilemmaCards.length}
              </span>
            </div>

            <div className="space-y-4 rounded-2xl border border-sky-100 bg-sky-50/45 p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1.5">
                  <span className="text-xs font-semibold tracking-wide text-sky-700">
                    {activeDilemma.label}
                  </span>
                  <p className="text-base font-medium leading-relaxed text-slate-900 sm:text-lg">
                    <ClickableText
                      text={activeDilemma.situation}
                      idPrefix={`${activeDilemma.id}-sit`}
                      selectedId={selectedWordId}
                      onWordClick={onWordClick}
                    />
                  </p>
                </div>
                <AudioButton text={activeDilemma.situation} compact />
              </div>

              <div className="space-y-2">
                {activeDilemma.choices.map((choice) => {
                  const isPicked = dilemmaChoices[activeDilemma.id] === choice;
                  return (
                    <button
                      key={choice}
                      type="button"
                      onClick={() =>
                        setDilemmaChoices((prev) => ({
                          ...prev,
                          [activeDilemma.id]: choice,
                        }))
                      }
                      className={`block w-full rounded-xl border px-4 py-3 text-left text-sm leading-relaxed transition-colors cursor-pointer ${
                        isPicked
                          ? 'border-sky-500 bg-sky-100/80 text-sky-950 font-medium'
                          : 'border-sky-200 bg-white text-slate-700 hover:border-sky-400 hover:bg-sky-50/70'
                      }`}
                    >
                      {choice}
                    </button>
                  );
                })}
              </div>

              {dilemmaChoices[activeDilemma.id] && (
                <div className="flex items-start justify-between gap-3 rounded-xl border border-emerald-200 bg-white px-4 py-3">
                  <div className="flex items-start gap-2 text-sm leading-relaxed text-emerald-900">
                    <Sparkles
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <p>
                      <ClickableText
                        text={activeDilemma.followUp}
                        idPrefix={`${activeDilemma.id}-fu`}
                        selectedId={selectedWordId}
                        onWordClick={onWordClick}
                      />
                    </p>
                  </div>
                  <AudioButton text={activeDilemma.followUp} compact />
                </div>
              )}
            </div>

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={dilemmaSlide === 0}
                onClick={() => setDilemmaSlide((s) => Math.max(0, s - 1))}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-sky-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-sky-50 disabled:cursor-not-allowed disabled:opacity-35 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Anterior
              </button>

              <div className="flex items-center gap-1.5">
                {dilemmaCards.map((d, idx) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setDilemmaSlide(idx)}
                    aria-label={`Ir a tarjeta ${idx + 1}`}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      idx === dilemmaSlide
                        ? 'w-7 bg-sky-600'
                        : 'w-2.5 bg-sky-200 hover:bg-sky-400'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                disabled={dilemmaSlide >= dilemmaCards.length - 1}
                onClick={() =>
                  setDilemmaSlide((s) =>
                    Math.min(dilemmaCards.length - 1, s + 1)
                  )
                }
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-sky-300 bg-sky-50 px-3.5 py-1.5 text-xs font-medium text-sky-800 transition-colors hover:bg-sky-100 disabled:cursor-not-allowed disabled:opacity-35 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Siguiente
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        );

      case 'stillCarousel':
        if (!filmStillTask || !activeStillSlide) return null;
        return (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-medium text-slate-500 sm:text-sm">
                {filmStillTask.title}
              </p>
              <span className="text-xs font-semibold text-sky-700 tabular-nums">
                Pregunta {stillSlide + 1} de {stillSlides.length}
              </span>
            </div>

            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
              <div className="overflow-hidden rounded-2xl border border-sky-200/80 bg-sky-50 shadow-[0_10px_28px_rgba(37,99,166,0.1)]">
                <img
                  src={filmStillTask.image}
                  alt={filmStillTask.alt}
                  referrerPolicy="no-referrer"
                  className="aspect-[12/5] w-full object-cover object-center"
                />
              </div>

              <div className="flex flex-col justify-between gap-5 rounded-2xl border border-sky-100 bg-sky-50/55 p-5">
                <div className="space-y-3">
                  <span className="inline-block text-xs font-semibold tracking-wide text-sky-700">
                    {stillSlide + 1}/{stillSlides.length} ·{' '}
                    {activeStillSlide.label}
                  </span>

                  <div className="flex items-start justify-between gap-3">
                    <p className="flex-1 text-base font-medium leading-relaxed text-slate-900 sm:text-lg">
                      <ClickableText
                        text={activeStillSlide.question}
                        idPrefix={`${clipId}-slide-${stillSlide}`}
                        selectedId={selectedWordId}
                        onWordClick={onWordClick}
                      />
                    </p>
                    <AudioButton text={activeStillSlide.question} compact />
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-sky-100 pt-4">
                  <button
                    type="button"
                    disabled={stillSlide === 0}
                    onClick={() => setStillSlide((s) => Math.max(0, s - 1))}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-sky-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-sky-50 disabled:cursor-not-allowed disabled:opacity-35 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    Anterior
                  </button>

                  <div className="flex items-center gap-1.5">
                    {stillSlides.map((sl, idx) => (
                      <button
                        key={sl.label}
                        type="button"
                        onClick={() => setStillSlide(idx)}
                        aria-label={`Pregunta ${idx + 1}: ${sl.label}`}
                        className={`h-2.5 rounded-full transition-all cursor-pointer ${
                          idx === stillSlide
                            ? 'w-7 bg-sky-600'
                            : 'w-2.5 bg-sky-200 hover:bg-sky-400'
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    disabled={stillSlide >= stillSlides.length - 1}
                    onClick={() =>
                      setStillSlide((s) =>
                        Math.min(stillSlides.length - 1, s + 1)
                      )
                    }
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-sky-300 bg-sky-50 px-3 py-1.5 text-xs font-medium text-sky-800 transition-colors hover:bg-sky-100 disabled:cursor-not-allowed disabled:opacity-35 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Siguiente
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-3 border-t border-sky-100 pt-4">
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowStillWords((v) => !v)}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-sky-50 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>
                    {showStillWords
                      ? 'Ocultar palabras de apoyo'
                      : 'Palabras de apoyo para hablar'}
                  </span>
                  {showStillWords ? (
                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setShowStillModel((v) => !v)}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50/90 px-3 py-1 text-xs font-medium text-amber-800 transition-colors hover:bg-amber-100/80 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>
                    {showStillModel
                      ? 'Ocultar ejemplo de descripción'
                      : 'Ver ejemplo de descripción'}
                  </span>
                  {showStillModel ? (
                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>

              {showStillWords && (
                <div className="flex flex-wrap gap-2 rounded-xl border border-sky-100 bg-sky-50/50 p-3.5">
                  {filmStillTask.usefulWords.map((word) => (
                    <span
                      key={word}
                      className="rounded-lg border border-sky-200 bg-white px-2.5 py-1 text-xs text-slate-700"
                    >
                      <ClickableText
                        text={word}
                        idPrefix={`${clipId}-uw-${word}`}
                        selectedId={selectedWordId}
                        onWordClick={onWordClick}
                      />
                    </span>
                  ))}
                </div>
              )}

              {showStillModel && (
                <div className="flex items-start justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/40 px-4 py-3 text-sm leading-relaxed text-slate-700">
                  <p>
                    <ClickableText
                      text={filmStillTask.modelAnswer}
                      idPrefix={`${clipId}-still-model`}
                      selectedId={selectedWordId}
                      onWordClick={onWordClick}
                    />
                  </p>
                  <AudioButton text={filmStillTask.modelAnswer} compact />
                </div>
              )}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="animate-page-enter space-y-6 pt-2">
      {verticalBlocks.map((blockKey, idx) => {
        const content = renderBlockContent(blockKey);
        if (!content) return null;
        const meta = BLOCK_META[blockKey];
        const headingTitle =
          blockKey === 'reactionQuiz'
            ? (richBundle?.reactionModels?.miniQuizTitleEs ?? meta.title)
            : meta.title;

        return (
          <section
            key={blockKey}
            className="rounded-2xl border border-sky-200/80 bg-white p-5 shadow-[0_8px_28px_rgba(37,99,166,0.06)] sm:p-6"
          >
            {headingTitle ? (
              <div className="mb-5 flex items-center gap-3 border-b border-sky-100 pb-3.5">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sm font-bold text-sky-700 tabular-nums">
                  {idx + 1}
                </span>
                <div className="flex items-center gap-2">
                  {meta.icon}
                  <h3 className="font-display text-lg font-semibold text-slate-900 sm:text-xl">
                    {headingTitle}
                  </h3>
                </div>
              </div>
            ) : (
              <div className="mb-4">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-sky-50 text-sm font-bold text-sky-700 tabular-nums">
                  {idx + 1}
                </span>
              </div>
            )}

            {content}
          </section>
        );
      })}
    </div>
  );
}
