import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import barcelonaViaductImg from '../assets/images/barcelona_viaduct_night_1794591363277.jpg';
import { lookupWord } from '../data/dictionary';
import {
  COMPARISON_CONNECTORS,
  COMPARISON_QUIZ,
  KEY_DIFFERENCES,
  PAGE_FOUR_GUIDE,
  PAGE_FOUR_PROMPT,
  VIDEO_ATTACHMENT_SRC,
} from '../data/pageFourData';
import { AudioButton } from './AudioButton';
import { ClickableText, type ClickedWordPayload } from './ClickableText';
import { WordCard, type SelectedWord } from './WordCard';

type QuizChoice = 'parodia' | 'original' | 'ambos';

const QUIZ_OPTIONS: readonly { id: QuizChoice; label: string }[] = [
  { id: 'parodia', label: 'Vídeo parodia' },
  { id: 'original', label: 'Película original' },
  { id: 'ambos', label: 'En ambos' },
];

export function PageFour() {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [selectedWord, setSelectedWord] = useState<SelectedWord | null>(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [showDifferences, setShowDifferences] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, QuizChoice>>(
    {}
  );

  const handleWordClick = (payload: ClickedWordPayload) => {
    setSelectedWord((prev) =>
      prev?.id === payload.id
        ? null
        : {
            ...payload,
            entry: lookupWord(payload.rawWord),
            contextLabel: 'En la actividad',
          }
    );
  };

  const insertConnector = (connector: string) => {
    setUserAnswer((prev) => {
      const trimmed = prev.trimEnd();
      if (!trimmed) return `${connector} `;
      return `${trimmed}\n${connector} `;
    });
  };

  const answeredCount = Object.keys(quizAnswers).length;
  const correctCount = COMPARISON_QUIZ.reduce((acc, q) => {
    return quizAnswers[q.id] === q.answer ? acc + 1 : acc;
  }, 0);

  const selectedWordId = selectedWord?.id ?? null;

  return (
    <article className="w-full">
      <header className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#0b1324] via-[#131d33] to-[#2a1b11]">
        {!heroImgFailed && (
          <img
            src={barcelonaViaductImg}
            alt="Ambiente nocturno de Barcelona"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="absolute inset-0 h-full w-full object-cover object-center opacity-50"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0f1420] via-[#0f1420]/75 to-[#080b12]/50"
        />

        <div className="relative mx-auto w-full max-w-5xl px-5 pb-10 pt-20 sm:px-10 sm:pb-12 sm:pt-28">
          <h1 className="font-display text-balance text-3xl font-semibold tracking-tight text-[#f8f5ee] drop-shadow-sm sm:text-5xl">
            La escena de la discoteca
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed tracking-[0.01em] text-slate-200/90 sm:text-base">
            <ClickableText
              text="Mira este vídeo y compáralo con la escena original de la película. Pulsa cualquier palabra para ver su traducción."
              idPrefix="p4-sub"
              selectedId={selectedWordId}
              onWordClick={handleWordClick}
            />
          </p>
        </div>
      </header>

      <div className="mx-auto w-full max-w-5xl space-y-14 px-5 py-8 sm:px-10 sm:py-12">
        {/* Video + Comparison Task */}
        <section
          aria-labelledby="p4-task-heading"
          className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-10"
        >
          <div className="mx-auto w-full max-w-[320px]">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-black shadow-[0_16px_42px_rgba(0,0,0,0.55)]">
              <video
                src={VIDEO_ATTACHMENT_SRC}
                controls
                playsInline
                preload="metadata"
                aria-label="Vídeo parodia de la escena de la discoteca"
                className="aspect-[9/16] w-full bg-black object-cover"
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-3 border-b border-white/10 pb-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h2
                  id="p4-task-heading"
                  className="font-display flex-1 text-2xl font-medium tracking-tight text-[#f4f1ea] sm:text-3xl"
                >
                  <ClickableText
                    text={PAGE_FOUR_PROMPT}
                    idPrefix="p4-prompt"
                    selectedId={selectedWordId}
                    onWordClick={handleWordClick}
                  />
                </h2>
                <AudioButton text={`${PAGE_FOUR_PROMPT} ${PAGE_FOUR_GUIDE}`} />
              </div>

              <p className="text-sm leading-relaxed tracking-[0.01em] text-slate-300 sm:text-base">
                <ClickableText
                  text={PAGE_FOUR_GUIDE}
                  idPrefix="p4-guide"
                  selectedId={selectedWordId}
                  onWordClick={handleWordClick}
                />
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {COMPARISON_CONNECTORS.map((connector) => (
                  <button
                    key={connector}
                    type="button"
                    onClick={() => insertConnector(connector)}
                    className="min-h-[34px] rounded-md border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-amber-200 transition-colors hover:bg-white/10 cursor-pointer"
                  >
                    + {connector}
                  </button>
                ))}
              </div>

              <textarea
                rows={4}
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder="Escribe aquí las diferencias que ves entre el vídeo y la película..."
                className="w-full rounded-xl border border-white/15 bg-[#0b0f18] px-4 py-3 text-sm leading-relaxed text-[#f4f1ea] placeholder:text-slate-500 focus:border-amber-300/70 focus:outline-none sm:text-base"
              />

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowDifferences((prev) => !prev)}
                  aria-expanded={showDifferences}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-amber-300 px-4 py-2 text-xs font-medium text-[#090c14] transition-colors hover:bg-amber-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>
                    {showDifferences
                      ? 'Ocultar diferencias'
                      : 'Ver diferencias clave'}
                  </span>
                  {showDifferences ? (
                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {showDifferences && (
              <div className="animate-page-enter space-y-3 rounded-xl border border-white/10 bg-[#141a28] p-5">
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
                  <span className="text-xs font-medium tracking-wide text-amber-300">
                    Diferencias principales
                  </span>
                  <AudioButton
                    text={KEY_DIFFERENCES.map(
                      (d) => `${d.title}. ${d.text}`
                    ).join(' ')}
                    compact
                  />
                </div>

                <div className="divide-y divide-white/10">
                  {KEY_DIFFERENCES.map((diff, idx) => (
                    <div
                      key={diff.title}
                      className="py-3.5 first:pt-1 last:pb-0 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-semibold text-amber-200">
                          <span className="mr-1.5 text-amber-400/80 tabular-nums">
                            0{idx + 1}.
                          </span>
                          <ClickableText
                            text={diff.title}
                            idPrefix={`p4-diff-t-${idx}`}
                            selectedId={selectedWordId}
                            onWordClick={handleWordClick}
                          />
                        </h3>
                        <AudioButton
                          text={`${diff.title}. ${diff.text}`}
                          compact
                        />
                      </div>
                      <p className="text-sm leading-relaxed text-slate-300">
                        <ClickableText
                          text={diff.text}
                          idPrefix={`p4-diff-b-${idx}`}
                          selectedId={selectedWordId}
                          onWordClick={handleWordClick}
                        />
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Quick comparison check */}
        <section
          aria-labelledby="p4-quiz-heading"
          className="border-t border-white/15 pt-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <h2
                id="p4-quiz-heading"
                className="font-display text-2xl font-medium tracking-tight text-[#f4f1ea]"
              >
                <ClickableText
                  text="Compara los detalles"
                  idPrefix="p4-quiz-h"
                  selectedId={selectedWordId}
                  onWordClick={handleWordClick}
                />
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                <ClickableText
                  text="Indica si cada detalle pertenece al vídeo parodia, a la película original o a ambos."
                  idPrefix="p4-quiz-sub"
                  selectedId={selectedWordId}
                  onWordClick={handleWordClick}
                />
              </p>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-amber-300 tabular-nums">
                Aciertos: {correctCount} / {COMPARISON_QUIZ.length}
              </span>
              {answeredCount > 0 && (
                <button
                  type="button"
                  onClick={() => setQuizAnswers({})}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reiniciar
                </button>
              )}
            </div>
          </div>

          <div className="divide-y divide-white/10">
            {COMPARISON_QUIZ.map((q) => {
              const chosen = quizAnswers[q.id];
              const isCorrect = chosen === q.answer;

              return (
                <div key={q.id} className="py-6 space-y-3.5">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between lg:gap-8">
                    <div className="flex flex-1 items-start gap-3">
                      <p className="max-w-2xl text-base leading-relaxed text-slate-100">
                        <span className="mr-2 font-medium text-amber-400/80 tabular-nums">
                          0{q.id}.
                        </span>
                        <ClickableText
                          text={q.statement}
                          idPrefix={`p4-q-${q.id}`}
                          selectedId={selectedWordId}
                          onWordClick={handleWordClick}
                        />
                      </p>
                      <AudioButton text={q.statement} compact />
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {QUIZ_OPTIONS.map((opt) => {
                        const isPicked = chosen === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() =>
                              setQuizAnswers((prev) => ({
                                ...prev,
                                [q.id]: opt.id,
                              }))
                            }
                            aria-pressed={isPicked}
                            className={`min-h-[38px] rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              isPicked
                                ? 'border-amber-300 bg-amber-300 text-[#090c14]'
                                : 'border-white/15 bg-white/5 text-slate-200 hover:bg-white/10 hover:text-white'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {chosen && (
                    <div
                      className={`flex items-start justify-between gap-3 rounded-lg border px-4 py-3 text-sm leading-relaxed ${
                        isCorrect
                          ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200'
                          : 'border-rose-400/30 bg-rose-500/10 text-rose-200'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        {isCorrect ? (
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                            aria-hidden="true"
                          />
                        ) : (
                          <XCircle
                            className="mt-0.5 h-4 w-4 shrink-0 text-rose-400"
                            aria-hidden="true"
                          />
                        )}
                        <div>
                          <span className="font-semibold">
                            {isCorrect ? 'Correcto.' : 'Incorrecto.'}
                          </span>{' '}
                          <ClickableText
                            text={q.explanation}
                            idPrefix={`p4-exp-${q.id}`}
                            selectedId={selectedWordId}
                            onWordClick={handleWordClick}
                          />
                        </div>
                      </div>
                      <AudioButton text={q.explanation} compact />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {selectedWord && (
        <WordCard
          selected={selectedWord}
          onClose={() => setSelectedWord(null)}
        />
      )}
    </article>
  );
}
