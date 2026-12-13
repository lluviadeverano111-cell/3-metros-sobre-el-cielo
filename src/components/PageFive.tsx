import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Headphones,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import skyCloudsHeroImg from '../assets/images/sky_clouds_hero_1797164352011.jpg';
import { SurfaceThemeContext } from '../context/ThemeContext';
import { lookupWord } from '../data/dictionary';
import { PAGE_FIVE_VIDEOS } from '../data/pageFiveData';
import {
  CLIP_IDIOMS,
  CLIP_LISTENING_TASKS,
  CLIP_MATCH_DEFINITIONS,
  CLIP_MATCH_WORDS,
  CLIP_TRANSLATION_ITEMS,
  IDIOM_QUIZ,
} from '../data/pageFiveExercisesData';
import { AudioButton } from './AudioButton';
import { ClickableText, type ClickedWordPayload } from './ClickableText';
import { ClipExercisesPanel } from './ClipExercisesPanel';
import { WordCard, type SelectedWord } from './WordCard';

const PAIR_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K'] as const;

function SoftCloudDivider() {
  return (
    <div
      aria-hidden="true"
      className="flex items-center justify-center gap-4 py-2 text-sky-200"
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-sky-200/80 to-sky-200" />
      <svg
        width="44"
        height="22"
        viewBox="0 0 44 22"
        fill="none"
        className="shrink-0 text-sky-200"
      >
        <path
          d="M11 19H34C38.4 19 42 15.8 42 11.8C42 8.2 39 5.2 35.1 4.9C33.8 2 30.6 0 26.8 0C22.4 0 18.7 2.8 17.8 6.6C16.9 6.2 15.8 6 14.7 6C10.5 6 7.2 9.1 7.2 13C4.3 13.4 2 15.6 2 18.2C2 18.6 2.4 19 2.9 19H11Z"
          fill="currentColor"
          opacity="0.7"
        />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-sky-200/80 to-sky-200" />
    </div>
  );
}

export function PageFive() {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [selectedWord, setSelectedWord] = useState<SelectedWord | null>(null);

  // Per-clip UI state: unified single toggle for exercises + questions
  const [collapsedTranscripts, setCollapsedTranscripts] = useState<
    Record<string, boolean>
  >({});
  const [openClipExercises, setOpenClipExercises] = useState<
    Record<string, boolean>
  >({});

  // Idiom quiz state
  const [idiomAnswers, setIdiomAnswers] = useState<Record<number, string>>({});

  // Matching exercise state
  const [activeMatchWord, setActiveMatchWord] = useState<string | null>(null);
  const [wordPairs, setWordPairs] = useState<Record<string, string>>({});
  const [matchingChecked, setMatchingChecked] = useState(false);

  // Translation exercise state
  const [shownHints, setShownHints] = useState<Record<string, boolean>>({});
  const [shownModels, setShownModels] = useState<Record<string, boolean>>({});
  const [esToRuAnswers, setEsToRuAnswers] = useState<Record<string, string>>(
    {}
  );

  // Listening comprehension state
  const [listeningAnswers, setListeningAnswers] = useState<
    Record<string, string>
  >({});
  const [shownAudioScripts, setShownAudioScripts] = useState<
    Record<string, boolean>
  >({});

  const handleWordClick = (payload: ClickedWordPayload) => {
    setSelectedWord((prev) =>
      prev?.id === payload.id
        ? null
        : {
            ...payload,
            entry: lookupWord(payload.rawWord),
            contextLabel: 'En la escena',
          }
    );
  };

  const toggleTranscript = (clipId: string) => {
    setCollapsedTranscripts((prev) => ({
      ...prev,
      [clipId]: !prev[clipId],
    }));
  };

  const toggleClipExercises = (clipId: string) => {
    setOpenClipExercises((prev) => ({
      ...prev,
      [clipId]: !prev[clipId],
    }));
  };

  const handleDefinitionClick = (defId: string) => {
    if (!activeMatchWord) {
      const existingWord = Object.entries(wordPairs).find(
        ([, val]) => val === defId
      )?.[0];
      if (existingWord) {
        setWordPairs((prev) => {
          const next = { ...prev };
          delete next[existingWord];
          return next;
        });
        setMatchingChecked(false);
      }
      return;
    }

    setWordPairs((prev) => {
      const next = { ...prev };
      for (const [w, d] of Object.entries(next)) {
        if (d === defId && w !== activeMatchWord) {
          delete next[w];
        }
      }
      next[activeMatchWord] = defId;
      return next;
    });
    setActiveMatchWord(null);
    setMatchingChecked(false);
  };

  const matchingCount = Object.keys(wordPairs).length;
  const matchingCorrectCount = CLIP_MATCH_WORDS.reduce((acc, item) => {
    return wordPairs[item.word] === item.definitionId ? acc + 1 : acc;
  }, 0);

  const ruToEsItems = CLIP_TRANSLATION_ITEMS.filter(
    (item) => item.direction === 'ru-to-es'
  );
  const esToRuItems = CLIP_TRANSLATION_ITEMS.filter(
    (item) => item.direction === 'es-to-ru'
  );

  const selectedWordId = selectedWord?.id ?? null;

  return (
    <SurfaceThemeContext.Provider value="sky">
      <article className="w-full text-slate-800">
        {/* Sunlit Barcelona Sky & Clouds Hero */}
        <header className="relative overflow-hidden border-b border-sky-200/75 bg-gradient-to-b from-[#cfe8fb] via-[#e4f2fd] to-[#f8fbff]">
          {!heroImgFailed && (
            <img
              src={skyCloudsHeroImg}
              alt="Cielo luminoso con nubes suaves sobre Barcelona"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="absolute inset-0 h-full w-full object-cover object-center opacity-85"
            />
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-white/55 via-sky-50/45 to-[#fafdff]"
          />

          {/* Soft decorative cloud puffs in hero corners */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 72"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-0 left-0 h-10 w-full text-[#fafdff] sm:h-12"
          >
            <path
              d="M0,72 L0,44 C70,44 95,20 175,26 C245,31 275,48 355,40 C435,32 475,12 565,24 C645,34 690,50 780,38 C860,26 910,14 995,28 C1065,40 1125,46 1200,32 L1200,72 Z"
              fill="currentColor"
            />
          </svg>

          <div className="relative mx-auto w-full max-w-5xl px-5 pb-14 pt-16 sm:px-10 sm:pb-16 sm:pt-24">
            <p className="text-xs font-semibold tracking-wide text-sky-800/90 sm:text-sm">
              Tres metros sobre el cielo · Escenas paso a paso
            </p>
            <h1 className="font-display mt-2 text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              Escenas de la película
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-700 sm:text-base">
              <ClickableText
                text="Mira los fragmentos de «Tres metros sobre el cielo», lee cada transcripción y abre los ejercicios interactivos y las preguntas justo debajo de cada escena."
                idPrefix="p5-sub"
                selectedId={selectedWordId}
                onWordClick={handleWordClick}
              />
            </p>
          </div>
        </header>

        <div className="mx-auto w-full max-w-5xl space-y-16 px-5 py-8 sm:px-10 sm:py-12">
          {/* Videos + transcripts + unified vertical exercises toggle */}
          <section
            aria-label="Vídeos, transcripciones y ejercicios"
            className="space-y-12"
          >
            {PAGE_FIVE_VIDEOS.map((clip, clipIdx) => {
              const isCollapsed = Boolean(collapsedTranscripts[clip.id]);
              const areExercisesOpen = Boolean(openClipExercises[clip.id]);
              const fullTranscriptText = clip.transcript
                .map((line) => line.text)
                .join(' ');

              return (
                <div key={clip.id} className="space-y-6">
                  {clipIdx > 0 && <SoftCloudDivider />}

                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                        <span className="mr-2.5 text-sky-600 tabular-nums">
                          {clip.number}.
                        </span>
                        <ClickableText
                          text={clip.title}
                          idPrefix={`${clip.id}-title`}
                          selectedId={selectedWordId}
                          onWordClick={handleWordClick}
                        />
                      </h2>

                      <AudioButton text={fullTranscriptText} />
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-sky-200/80 bg-slate-900 shadow-[0_14px_38px_rgba(37,99,166,0.12)]">
                      <div className="aspect-video w-full">
                        <iframe
                          className="h-full w-full"
                          src={`https://www.youtube-nocookie.com/embed/${clip.youtubeId}?rel=0`}
                          title={`Tres metros sobre el cielo — ${clip.title}`}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          referrerPolicy="strict-origin-when-cross-origin"
                          allowFullScreen
                        />
                      </div>
                    </div>

                    {/* Transcript card */}
                    <div className="rounded-2xl border border-sky-200/80 bg-white shadow-[0_8px_24px_rgba(37,99,166,0.05)]">
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-100 px-5 py-3.5">
                        <span className="text-xs font-semibold tracking-wide text-sky-700">
                          Transcripción del vídeo
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleTranscript(clip.id)}
                          aria-expanded={!isCollapsed}
                          className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50/80 px-3 py-1 text-xs font-medium text-sky-800 transition-colors hover:bg-sky-100 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>
                            {isCollapsed
                              ? 'Mostrar transcripción'
                              : 'Ocultar transcripción'}
                          </span>
                          {isCollapsed ? (
                            <ChevronDown
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          ) : (
                            <ChevronUp
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      </div>

                      {!isCollapsed && (
                        <div className="divide-y divide-sky-100/80 px-5 py-1.5">
                          {clip.transcript.map((line, lIdx) => (
                            <div
                              key={lIdx}
                              className="flex items-start justify-between gap-4 py-3"
                            >
                              <p className="flex-1 text-sm leading-relaxed text-slate-700 sm:text-base">
                                <span className="mr-2 font-semibold text-sky-700">
                                  {line.speaker}:
                                </span>
                                <ClickableText
                                  text={line.text}
                                  idPrefix={`${clip.id}-l-${lIdx}`}
                                  selectedId={selectedWordId}
                                  onWordClick={handleWordClick}
                                />
                              </p>
                              <AudioButton text={line.text} compact />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Single unified button for exercises + scene questions (stacked vertically when opened) */}
                    <div className="space-y-4">
                      <button
                        type="button"
                        onClick={() => toggleClipExercises(clip.id)}
                        aria-expanded={areExercisesOpen}
                        className={`inline-flex min-h-[44px] items-center gap-2.5 rounded-xl border px-5 py-2.5 text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                          areExercisesOpen
                            ? 'border-sky-600 bg-sky-600 text-white shadow-[0_8px_22px_rgba(2,132,199,0.22)] hover:bg-sky-700'
                            : 'border-sky-300 bg-gradient-to-r from-sky-50 to-white text-sky-900 shadow-xs hover:border-sky-400 hover:from-sky-100/80 hover:to-sky-50'
                        }`}
                      >
                        <BookOpen className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {areExercisesOpen
                            ? 'Ocultar ejercicios y preguntas de esta escena'
                            : 'Abrir ejercicios y preguntas de esta escena'}
                        </span>
                        {areExercisesOpen ? (
                          <ChevronUp className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>

                      {areExercisesOpen && (
                        <ClipExercisesPanel
                          clipId={clip.id}
                          clipNumber={clip.number}
                          questions={clip.questions}
                          selectedWordId={selectedWordId}
                          onWordClick={handleWordClick}
                        />
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </section>

          <SoftCloudDivider />

          {/* GENERAL PRACTICE WORKSHOP AROUND THE SCENES */}
          <div className="space-y-16 pt-2">
            {/* 01. Idiomatic expressions + mini-quiz */}
            <section aria-labelledby="p5-idioms-heading" className="space-y-7">
              <div className="border-b border-sky-200/80 pb-3">
                <h2
                  id="p5-idioms-heading"
                  className="font-display text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
                >
                  <span className="mr-2.5 text-sky-600 tabular-nums">01.</span>
                  Expresiones idiomáticas y coloquiales
                </h2>
                <p className="mt-1.5 text-sm text-slate-500">
                  Repasa las expresiones reales que aparecen en las escenas de
                  la película y practica cómo usarlas en contexto.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {CLIP_IDIOMS.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between gap-3 rounded-2xl border border-sky-200/80 bg-white p-5 shadow-[0_6px_20px_rgba(37,99,166,0.05)]"
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="text-xs font-semibold text-sky-600">
                            {item.clipRef}
                          </span>
                          <h3 className="font-display mt-0.5 text-lg font-semibold text-slate-900">
                            <ClickableText
                              text={item.expression}
                              idPrefix={`${item.id}-expr`}
                              selectedId={selectedWordId}
                              onWordClick={handleWordClick}
                            />
                          </h3>
                        </div>
                        <AudioButton text={item.expression} compact />
                      </div>

                      <p className="text-sm font-medium text-sky-800">
                        {item.translationRu}
                      </p>
                      <p className="text-xs leading-relaxed text-slate-500">
                        {item.nuanceRu}
                      </p>
                    </div>

                    <div className="flex items-start justify-between gap-2.5 rounded-xl border border-sky-100 bg-sky-50/55 px-3.5 py-2.5">
                      <p className="text-sm leading-relaxed text-slate-700">
                        <ClickableText
                          text={item.exampleEs}
                          idPrefix={`${item.id}-ex`}
                          selectedId={selectedWordId}
                          onWordClick={handleWordClick}
                        />
                      </p>
                      <AudioButton text={item.exampleEs} compact />
                    </div>
                  </div>
                ))}
              </div>

              {/* Idiom fill-in-the-blank practice */}
              <div className="rounded-2xl border border-sky-200/80 bg-white p-5 shadow-[0_8px_24px_rgba(37,99,166,0.05)] sm:p-6">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-slate-900">
                      Práctica: completa con la expresión adecuada
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Elige la expresión de las escenas que mejor encaja en cada
                      oración.
                    </p>
                  </div>
                  {Object.keys(idiomAnswers).length > 0 && (
                    <button
                      type="button"
                      onClick={() => setIdiomAnswers({})}
                      className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-medium text-sky-800 transition-colors hover:bg-sky-100 cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Reiniciar
                    </button>
                  )}
                </div>

                <div className="space-y-3.5">
                  {IDIOM_QUIZ.map((q) => {
                    const chosen = idiomAnswers[q.id];
                    const isCorrect = chosen === q.correct;
                    const completedSentence = q.sentence.replace(
                      '______',
                      q.correct
                    );

                    return (
                      <div
                        key={q.id}
                        className="rounded-xl border border-sky-100 bg-sky-50/40 p-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <p className="text-sm leading-relaxed text-slate-800 sm:text-base">
                            <span className="mr-2 font-semibold text-sky-600 tabular-nums">
                              {q.id}.
                            </span>
                            <ClickableText
                              text={q.sentence}
                              idPrefix={`p5-iq-${q.id}`}
                              selectedId={selectedWordId}
                              onWordClick={handleWordClick}
                            />
                          </p>
                          <AudioButton text={completedSentence} compact />
                        </div>

                        <div className="mt-3 flex flex-wrap gap-2">
                          {q.options.map((opt) => {
                            const isSelected = chosen === opt;
                            let style =
                              'border-sky-200 bg-white text-slate-700 hover:border-sky-400 hover:bg-sky-50';
                            if (chosen) {
                              if (opt === q.correct) {
                                style =
                                  'border-emerald-400 bg-emerald-50 text-emerald-800 font-semibold';
                              } else if (isSelected) {
                                style =
                                  'border-rose-400 bg-rose-50 text-rose-800';
                              }
                            }
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() =>
                                  setIdiomAnswers((prev) => ({
                                    ...prev,
                                    [q.id]: opt,
                                  }))
                                }
                                className={`min-h-[36px] rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer sm:text-sm ${style}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>

                        {chosen && (
                          <div className="mt-3 flex items-start gap-2 text-xs leading-relaxed">
                            {isCorrect ? (
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                                aria-hidden="true"
                              />
                            ) : (
                              <XCircle
                                className="mt-0.5 h-4 w-4 shrink-0 text-rose-600"
                                aria-hidden="true"
                              />
                            )}
                            <span
                              className={
                                isCorrect ? 'text-emerald-800' : 'text-rose-800'
                              }
                            >
                              {q.explanationRu}
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* 02. Matching exercise */}
            <section aria-labelledby="p5-match-heading" className="space-y-6">
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-sky-200/80 pb-3">
                <div>
                  <h2
                    id="p5-match-heading"
                    className="font-display text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
                  >
                    <span className="mr-2.5 text-sky-600 tabular-nums">
                      02.
                    </span>
                    Une las palabras de las escenas con su significado
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-500">
                    Selecciona una palabra de la izquierda y luego pulsa su
                    definición correspondiente a la derecha.
                  </p>
                </div>
                {matchingCount > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setWordPairs({});
                      setActiveMatchWord(null);
                      setMatchingChecked(false);
                    }}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-medium text-sky-800 transition-colors hover:bg-sky-100 cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Reiniciar
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,280px)_minmax(0,1fr)]">
                <div className="space-y-2.5">
                  {CLIP_MATCH_WORDS.map((item, idx) => {
                    const letter = PAIR_LETTERS[idx];
                    const isActive = activeMatchWord === item.word;
                    const pairedDefId = wordPairs[item.word];
                    const isCorrectPair =
                      matchingChecked && pairedDefId === item.definitionId;
                    const isWrongPair =
                      matchingChecked &&
                      Boolean(pairedDefId) &&
                      pairedDefId !== item.definitionId;

                    let borderClass =
                      'border-sky-100 bg-white hover:border-sky-300';
                    if (isActive) {
                      borderClass =
                        'border-sky-500 bg-sky-100/75 ring-1 ring-sky-400/40';
                    } else if (isCorrectPair) {
                      borderClass = 'border-emerald-300 bg-emerald-50';
                    } else if (isWrongPair) {
                      borderClass = 'border-rose-300 bg-rose-50';
                    } else if (pairedDefId) {
                      borderClass = 'border-sky-300 bg-sky-50/70';
                    }

                    return (
                      <div
                        key={item.word}
                        className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 transition-colors ${borderClass}`}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setActiveMatchWord((prev) =>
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
                          </span>
                        </button>
                        <AudioButton text={item.word} compact />
                      </div>
                    );
                  })}
                </div>

                <div className="space-y-2.5">
                  {CLIP_MATCH_DEFINITIONS.map((def) => {
                    const pairedWordEntry = Object.entries(wordPairs).find(
                      ([, dId]) => dId === def.id
                    );
                    const pairedWord = pairedWordEntry?.[0] ?? null;
                    const pairedIdx = pairedWord
                      ? CLIP_MATCH_WORDS.findIndex((w) => w.word === pairedWord)
                      : -1;
                    const pairedLetter =
                      pairedIdx >= 0 ? PAIR_LETTERS[pairedIdx] : null;
                    const expectedWord = CLIP_MATCH_WORDS.find(
                      (w) => w.definitionId === def.id
                    )?.word;
                    const isCorrect =
                      matchingChecked &&
                      Boolean(pairedWord) &&
                      pairedWord === expectedWord;
                    const isWrong =
                      matchingChecked &&
                      Boolean(pairedWord) &&
                      pairedWord !== expectedWord;

                    let defClass =
                      'border-sky-100 bg-white hover:border-sky-300';
                    if (isCorrect) {
                      defClass = 'border-emerald-300 bg-emerald-50';
                    } else if (isWrong) {
                      defClass = 'border-rose-300 bg-rose-50';
                    } else if (pairedWord) {
                      defClass = 'border-sky-300 bg-sky-50/70';
                    }

                    return (
                      <div
                        key={def.id}
                        className={`flex items-start justify-between gap-3 rounded-xl border px-4 py-3 transition-colors ${defClass}`}
                      >
                        <button
                          type="button"
                          onClick={() => handleDefinitionClick(def.id)}
                          className="flex flex-1 items-start gap-3 text-left cursor-pointer"
                        >
                          <span
                            className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-semibold ${
                              pairedLetter
                                ? 'bg-sky-600 text-white'
                                : 'border border-sky-200 bg-sky-50 text-slate-400'
                            }`}
                          >
                            {pairedLetter ?? '·'}
                          </span>
                          <span className="text-sm leading-relaxed text-slate-700">
                            {def.text}
                          </span>
                        </button>
                        <AudioButton text={def.text} compact />
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  disabled={matchingCount === 0}
                  onClick={() => setMatchingChecked(true)}
                  className="min-h-[40px] rounded-xl bg-sky-600 px-5 py-2 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
                >
                  Comprobar respuestas ({matchingCount}/{CLIP_MATCH_WORDS.length})
                </button>

                {matchingChecked && (
                  <p className="text-sm font-medium text-sky-800">
                    Has acertado {matchingCorrectCount} de{' '}
                    {CLIP_MATCH_WORDS.length}.
                  </p>
                )}
              </div>
            </section>

            {/* 03. Translation workshop */}
            <section aria-labelledby="p5-trans-heading" className="space-y-8">
              <div className="border-b border-sky-200/80 pb-3">
                <h2
                  id="p5-trans-heading"
                  className="font-display text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
                >
                  <span className="mr-2.5 text-sky-600 tabular-nums">03.</span>
                  Práctica de traducción
                </h2>
                <p className="mt-1.5 text-sm text-slate-500">
                  Traduce frases en voz alta usando el vocabulario de los
                  fragmentos y comprueba cómo suenan en español natural.
                </p>
              </div>

              {/* Part A: Russian -> Spanish (clean oral cards, zero textarea clutter) */}
              <div className="space-y-4">
                <h3 className="font-display text-xl font-semibold text-sky-800">
                  A. Traduce al español en voz alta
                </h3>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {ruToEsItems.map((item, idx) => {
                    const isHintShown = Boolean(shownHints[item.id]);
                    const isModelShown = Boolean(shownModels[item.id]);

                    return (
                      <div
                        key={item.id}
                        className="flex flex-col justify-between gap-3 rounded-2xl border border-sky-200/80 bg-white p-5 shadow-[0_6px_18px_rgba(37,99,166,0.05)]"
                      >
                        <p className="text-sm font-medium leading-relaxed text-slate-900 sm:text-base">
                          <span className="mr-2 font-semibold text-sky-600 tabular-nums">
                            {idx + 1}.
                          </span>
                          {item.source}
                        </p>

                        <div className="space-y-2.5">
                          <div className="flex flex-wrap gap-2">
                            {item.hintEs && (
                              <button
                                type="button"
                                onClick={() =>
                                  setShownHints((prev) => ({
                                    ...prev,
                                    [item.id]: !prev[item.id],
                                  }))
                                }
                                className="min-h-[34px] rounded-lg border border-sky-200 bg-sky-50/80 px-3 py-1 text-xs font-medium text-sky-800 transition-colors hover:bg-sky-100 cursor-pointer"
                              >
                                {isHintShown
                                  ? 'Ocultar pistas'
                                  : 'Ver palabras clave'}
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() =>
                                setShownModels((prev) => ({
                                  ...prev,
                                  [item.id]: !prev[item.id],
                                }))
                              }
                              className="min-h-[34px] rounded-lg border border-amber-200 bg-amber-50/90 px-3 py-1 text-xs font-medium text-amber-800 transition-colors hover:bg-amber-100/80 cursor-pointer"
                            >
                              {isModelShown
                                ? 'Ocultar modelo'
                                : 'Comprobar traducción'}
                            </button>
                          </div>

                          {isHintShown && item.hintEs && (
                            <p className="rounded-xl border border-sky-100 bg-sky-50/55 px-3 py-2 text-xs text-sky-800">
                              {item.hintEs}
                            </p>
                          )}

                          {isModelShown && (
                            <div className="flex items-start justify-between gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50/50 px-3.5 py-2.5 text-sm text-emerald-900">
                              <p>
                                <ClickableText
                                  text={item.modelTranslation}
                                  idPrefix={`${item.id}-model`}
                                  selectedId={selectedWordId}
                                  onWordClick={handleWordClick}
                                />
                              </p>
                              <AudioButton text={item.audioEs} compact />
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Part B: Idiomatic Spanish -> Russian */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-display text-xl font-semibold text-sky-800">
                    B. Elige la traducción más natural al ruso
                  </h3>
                  {Object.keys(esToRuAnswers).length > 0 && (
                    <button
                      type="button"
                      onClick={() => setEsToRuAnswers({})}
                      className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-medium text-sky-800 transition-colors hover:bg-sky-100 cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Reiniciar
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {esToRuItems.map((item, idx) => {
                    const chosen = esToRuAnswers[item.id];

                    return (
                      <div
                        key={item.id}
                        className="space-y-3 rounded-2xl border border-sky-200/80 bg-white p-5 shadow-[0_6px_18px_rgba(37,99,166,0.05)]"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <p className="text-sm font-medium leading-relaxed text-slate-900 sm:text-base">
                            <span className="mr-2 font-semibold text-sky-600 tabular-nums">
                              {idx + 1}.
                            </span>
                            <ClickableText
                              text={item.source}
                              idPrefix={`${item.id}-src`}
                              selectedId={selectedWordId}
                              onWordClick={handleWordClick}
                            />
                          </p>
                          <AudioButton text={item.audioEs} compact />
                        </div>

                        <div className="space-y-2">
                          {item.optionsRu?.map((option) => {
                            const isSelected = chosen === option;
                            const isCorrectOpt =
                              option === item.correctOptionRu;
                            let style =
                              'border-sky-100 bg-sky-50/40 text-slate-700 hover:border-sky-300';
                            if (chosen) {
                              if (isCorrectOpt) {
                                style =
                                  'border-emerald-400 bg-emerald-50 text-emerald-900 font-medium';
                              } else if (isSelected) {
                                style =
                                  'border-rose-400 bg-rose-50 text-rose-800';
                              }
                            }
                            return (
                              <button
                                key={option}
                                type="button"
                                onClick={() =>
                                  setEsToRuAnswers((prev) => ({
                                    ...prev,
                                    [item.id]: option,
                                  }))
                                }
                                className={`block w-full rounded-xl border px-3.5 py-2.5 text-left text-xs leading-relaxed transition-colors cursor-pointer sm:text-sm ${style}`}
                              >
                                {option}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* 04. Audio listening comprehension */}
            <section aria-labelledby="p5-audio-heading" className="space-y-6">
              <div className="border-b border-sky-200/80 pb-3">
                <h2
                  id="p5-audio-heading"
                  className="font-display text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
                >
                  <span className="mr-2.5 text-sky-600 tabular-nums">04.</span>
                  Comprensión auditiva sobre las escenas
                </h2>
                <p className="mt-1.5 text-sm text-slate-500">
                  Escucha primero cada audio con las palabras clave de los
                  vídeos, responde a las preguntas y abre la transcripción solo
                  al final.
                </p>
              </div>

              <div className="space-y-6">
                {CLIP_LISTENING_TASKS.map((task) => {
                  const isScriptShown = Boolean(shownAudioScripts[task.id]);

                  return (
                    <div
                      key={task.id}
                      className="rounded-2xl border border-sky-200/80 bg-white p-5 shadow-[0_8px_24px_rgba(37,99,166,0.05)] sm:p-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-sky-100 pb-4">
                        <div className="flex items-start gap-3">
                          <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-sky-600">
                            <Headphones
                              className="h-4 w-4"
                              aria-hidden="true"
                            />
                          </span>
                          <div>
                            <h3 className="font-display text-xl font-semibold text-slate-900">
                              <span className="mr-2 text-sky-600 tabular-nums">
                                {task.number}.
                              </span>
                              <ClickableText
                                text={task.title}
                                idPrefix={`${task.id}-title`}
                                selectedId={selectedWordId}
                                onWordClick={handleWordClick}
                              />
                            </h3>
                            <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                              {task.subtitle}
                            </p>
                          </div>
                        </div>

                        <AudioButton text={task.audioScript} />
                      </div>

                      <div className="mt-5 space-y-5">
                        {task.questions.map((q, qIdx) => {
                          const chosen = listeningAnswers[q.id];
                          return (
                            <div key={q.id} className="space-y-2.5">
                              <p className="text-sm font-medium text-slate-900 sm:text-base">
                                <span className="mr-2 font-semibold text-sky-600 tabular-nums">
                                  {qIdx + 1}.
                                </span>
                                <ClickableText
                                  text={q.question}
                                  idPrefix={`${q.id}-q`}
                                  selectedId={selectedWordId}
                                  onWordClick={handleWordClick}
                                />
                              </p>
                              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                                {q.options.map((opt) => {
                                  const isSelected = chosen === opt;
                                  const isCorrectOpt = opt === q.correct;
                                  let style =
                                    'border-sky-100 bg-sky-50/40 text-slate-700 hover:border-sky-300';
                                  if (chosen) {
                                    if (isCorrectOpt) {
                                      style =
                                        'border-emerald-400 bg-emerald-50 text-emerald-900 font-medium';
                                    } else if (isSelected) {
                                      style =
                                        'border-rose-400 bg-rose-50 text-rose-800';
                                    }
                                  }
                                  return (
                                    <button
                                      key={opt}
                                      type="button"
                                      onClick={() =>
                                        setListeningAnswers((prev) => ({
                                          ...prev,
                                          [q.id]: opt,
                                        }))
                                      }
                                      className={`rounded-xl border px-3.5 py-2.5 text-left text-xs leading-relaxed transition-colors cursor-pointer sm:text-sm ${style}`}
                                    >
                                      {opt}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div className="mt-5 border-t border-sky-100 pt-4">
                        <button
                          type="button"
                          onClick={() =>
                            setShownAudioScripts((prev) => ({
                              ...prev,
                              [task.id]: !prev[task.id],
                            }))
                          }
                          aria-expanded={isScriptShown}
                          className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50/80 px-3.5 py-1 text-xs font-medium text-sky-800 transition-colors hover:bg-sky-100 cursor-pointer"
                        >
                          <span>
                            {isScriptShown
                              ? 'Ocultar transcripción del audio'
                              : 'Ver transcripción del audio'}
                          </span>
                          {isScriptShown ? (
                            <ChevronUp
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          ) : (
                            <ChevronDown
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          )}
                        </button>

                        {isScriptShown && (
                          <div className="animate-page-enter mt-3 rounded-xl border border-sky-100 bg-sky-50/45 p-4 text-sm leading-relaxed text-slate-700">
                            <ClickableText
                              text={task.audioScript}
                              idPrefix={`${task.id}-script`}
                              selectedId={selectedWordId}
                              onWordClick={handleWordClick}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        </div>

        {selectedWord && (
          <WordCard
            selected={selectedWord}
            onClose={() => setSelectedWord(null)}
          />
        )}
      </article>
    </SurfaceThemeContext.Provider>
  );
}
