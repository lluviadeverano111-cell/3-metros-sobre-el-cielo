import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CloudSun,
  Eye,
  EyeOff,
  Headphones,
  MessageCircle,
  RefreshCw,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import type {
  BuildSentenceItem,
  FlipCardItem,
  ListenChooseItem,
  ReactionModelQuizItem,
  ReactionModelsData,
  ReactionScenarioItem,
  SituationFlipItem,
  SortColumnsData,
  SpotErrorItem,
  VocabMatchRuItem,
  WordBankClozeData,
} from '../data/clipRichDrills';
import { AudioButton } from './AudioButton';
import { ClickableText, type ClickedWordPayload } from './ClickableText';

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

interface SharedWordProps {
  selectedWordId: string | null;
  onWordClick: (payload: ClickedWordPayload) => void;
}

// ============================================================================
// 1. FLIP CARDS DE VOCABULARIO (Tarjetas giratorias ES ⇄ RU)
// ============================================================================
export function FlipCardsDrill({
  items,
  selectedWordId,
  onWordClick,
}: SharedWordProps & { items: readonly FlipCardItem[] }) {
  const [direction, setDirection] = useState<'es-ru' | 'ru-es'>('es-ru');
  const [flippedIds, setFlippedIds] = useState<Set<string>>(() => new Set());
  const [learnedIds, setLearnedIds] = useState<Set<string>>(() => new Set());

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleLearned = (id: string) => {
    setLearnedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-end gap-2.5">
          <div className="inline-flex rounded-lg border border-sky-200 bg-sky-50/80 p-0.5 text-xs">
            <button
              type="button"
              onClick={() => {
                setDirection('es-ru');
                setFlippedIds(new Set());
              }}
              className={`rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                direction === 'es-ru'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-sky-900'
              }`}
            >
              ES → RU
            </button>
            <button
              type="button"
              onClick={() => {
                setDirection('ru-es');
                setFlippedIds(new Set());
              }}
              className={`rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                direction === 'ru-es'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-sky-900'
              }`}
            >
              RU → ES
            </button>
          </div>

          <span className="text-xs font-medium text-emerald-700 tabular-nums">
            {learnedIds.size}/{items.length}
          </span>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        {items.map((card) => {
          const isFlipped = flippedIds.has(card.id);
          const isLearned = learnedIds.has(card.id);
          const showSpanishFront =
            (direction === 'es-ru' && !isFlipped) ||
            (direction === 'ru-es' && isFlipped);

          return (
            <div
              key={card.id}
              onClick={() => toggleFlip(card.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleFlip(card.id);
                }
              }}
              className={`group flex min-h-[158px] flex-col justify-between gap-3 rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                isLearned
                  ? 'border-emerald-300 bg-emerald-50/60'
                  : isFlipped
                    ? 'border-sky-300 bg-sky-50/75'
                    : 'border-sky-100 bg-gradient-to-br from-white to-sky-50/40 hover:border-sky-300'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-[11px] font-semibold tracking-wide text-sky-700">
                  {isFlipped ? 'Reverso · Ejemplo' : 'Pulsa para girar'}
                  {card.registerTag ? ` · ${card.registerTag}` : ''}
                </span>
                <div
                  className="flex items-center gap-1.5"
                  onClick={(e) => e.stopPropagation()}
                >
                  {showSpanishFront && <AudioButton text={card.es} compact />}
                  <button
                    type="button"
                    onClick={() => toggleLearned(card.id)}
                    aria-label={
                      isLearned
                        ? 'Quitar de aprendidas'
                        : 'Marcar como aprendida'
                    }
                    className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                      isLearned
                        ? 'border-emerald-400 bg-emerald-100 text-emerald-700'
                        : 'border-sky-200 bg-white text-slate-400 hover:text-emerald-600'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {!isFlipped ? (
                <div className="my-auto py-2">
                  <p className="font-display text-xl font-semibold text-slate-900">
                    {direction === 'es-ru' ? card.es : card.ru}
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <p className="font-display text-lg font-semibold text-sky-800">
                    {direction === 'es-ru' ? card.ru : card.es}
                  </p>
                  <div
                    className="flex items-start justify-between gap-2 rounded-xl border border-sky-100 bg-white px-3 py-2 text-xs leading-relaxed text-slate-700"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <p>
                      <ClickableText
                        text={card.exampleEs}
                        idPrefix={`${card.id}-ex`}
                        selectedId={selectedWordId}
                        onWordClick={onWordClick}
                      />
                    </p>
                    <AudioButton text={card.exampleEs} compact />
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between text-[11px] text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <RefreshCw className="h-3 w-3" aria-hidden="true" />
                  {isFlipped ? 'Volver al frente' : 'Ver traducción y frase'}
                </span>
                {isLearned && (
                  <span className="font-medium text-emerald-700">
                    Aprendida
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// 2. WORD BANK CLOZE (Rellena el texto con banco de palabras)
// ============================================================================
export function WordBankClozeDrill({
  data,
  seed,
  selectedWordId,
  onWordClick,
}: SharedWordProps & { data: WordBankClozeData; seed: number }) {
  const [filled, setFilled] = useState<Record<number, string>>({});
  const [activeSlot, setActiveSlot] = useState<number>(0);
  const [checked, setChecked] = useState(false);

  const bankWords = useMemo(() => {
    const all = [...data.answers, ...(data.extraDistractors ?? [])];
    return deterministicShuffle(all, seed + 11);
  }, [data, seed]);

  const segments = useMemo(() => data.template.split(/(\{\{\d+\}\})/g), [data]);

  const usedWords = new Set(Object.values(filled));
  const filledCount = Object.keys(filled).length;
  const correctCount = data.answers.reduce(
    (acc, ans, idx) => (filled[idx] === ans ? acc + 1 : acc),
    0
  );

  const completeParagraphEs = useMemo(() => {
    let out = data.template;
    data.answers.forEach((ans, idx) => {
      out = out.replace(`{{${idx}}}`, ans);
    });
    return out;
  }, [data]);

  const handleBankWordClick = (word: string) => {
    if (usedWords.has(word)) return;
    setChecked(false);

    let target = activeSlot;
    if (filled[target] !== undefined) {
      const firstEmpty = data.answers.findIndex((_, i) => filled[i] === undefined);
      if (firstEmpty === -1) return;
      target = firstEmpty;
    }

    const nextFilled = { ...filled, [target]: word };
    setFilled(nextFilled);

    const nextEmpty = data.answers.findIndex(
      (_, i) => nextFilled[i] === undefined
    );
    if (nextEmpty !== -1) setActiveSlot(nextEmpty);
  };

  const handleSlotClick = (slotIdx: number) => {
    setChecked(false);
    if (filled[slotIdx] !== undefined) {
      setFilled((prev) => {
        const next = { ...prev };
        delete next[slotIdx];
        return next;
      });
    }
    setActiveSlot(slotIdx);
  };

  return (
    <div className="space-y-4">
      {/* Inline interactive paragraph */}
      <div className="rounded-2xl border border-sky-100 bg-sky-50/45 p-5">
        <div className="mb-3 flex items-center justify-end gap-2">
          <AudioButton text={completeParagraphEs} compact />
          {filledCount > 0 && (
            <button
              type="button"
              onClick={() => {
                setFilled({});
                setActiveSlot(0);
                setChecked(false);
              }}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3 py-1 text-xs font-medium text-sky-800 transition-colors hover:bg-sky-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reiniciar
            </button>
          )}
        </div>
        <div className="text-base leading-[2.25] text-slate-800 sm:text-lg">
          {segments.map((part, i) => {
            const match = part.match(/^\{\{(\d+)\}\}$/);
            if (!match) {
              return (
                <ClickableText
                  key={i}
                  text={part}
                  idPrefix={`wb-${seed}-${i}`}
                  selectedId={selectedWordId}
                  onWordClick={onWordClick}
                />
              );
            }

            const slotIdx = Number(match[1]);
            const placed = filled[slotIdx];
            const isTargeted = activeSlot === slotIdx && !placed;
            const isOk = checked && placed === data.answers[slotIdx];
            const isBad = checked && placed && placed !== data.answers[slotIdx];

            let slotStyle =
              'border-sky-300 bg-white text-slate-400 hover:border-sky-500';
            if (isTargeted) {
              slotStyle =
                'border-sky-500 bg-sky-100 text-sky-900 ring-2 ring-sky-300/60';
            } else if (isOk) {
              slotStyle = 'border-emerald-400 bg-emerald-50 text-emerald-800';
            } else if (isBad) {
              slotStyle = 'border-rose-400 bg-rose-50 text-rose-800';
            } else if (placed) {
              slotStyle = 'border-sky-400 bg-sky-100/75 text-sky-900';
            }

            return (
              <button
                key={i}
                type="button"
                onClick={() => handleSlotClick(slotIdx)}
                title={
                  placed
                    ? 'Pulsa para devolver'
                    : `Hueco ${slotIdx + 1}`
                }
                className={`mx-1 inline-flex min-w-[92px] items-center justify-center rounded-lg border px-2.5 py-0.5 align-baseline text-sm font-semibold transition-colors cursor-pointer sm:text-base ${slotStyle}`}
              >
                {placed ?? `${slotIdx + 1}. _____`}
              </button>
            );
          })}
        </div>
      </div>

      {/* Word buttons directly below text */}
      <div className="flex flex-wrap gap-2">
        {bankWords.map((word) => {
          const isUsed = usedWords.has(word);
          return (
            <button
              key={word}
              type="button"
              disabled={isUsed}
              onClick={() => handleBankWordClick(word)}
              className={`min-h-[38px] rounded-xl border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                isUsed
                  ? 'border-slate-100 bg-slate-50 text-slate-300 line-through cursor-not-allowed'
                  : 'border-sky-200 bg-sky-50/70 text-slate-800 hover:border-sky-400 hover:bg-sky-100 cursor-pointer'
              }`}
            >
              {word}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          disabled={filledCount === 0}
          onClick={() => setChecked(true)}
          className="min-h-[40px] rounded-xl bg-sky-600 px-5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer sm:text-sm"
        >
          Comprobar texto ({filledCount}/{data.answers.length})
        </button>

        {checked && (
          <p className="text-sm font-medium text-sky-800">
            {correctCount === data.answers.length
              ? '¡Perfecto! Todos los huecos encajan sin ningún error.'
              : `Has acertado ${correctCount} de ${data.answers.length}. Pulsa los huecos en rojo para corregirlos.`}
          </p>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 3. SPOT & FIX THE ERROR (Corrige el error / Ловушка B1)
// ============================================================================
export function SpotErrorDrill({
  items,
  selectedWordId,
  onWordClick,
}: SharedWordProps & { items: readonly SpotErrorItem[] }) {
  const [answers, setAnswers] = useState<Record<string, string>>({});

  return (
    <div className="space-y-4">
      {Object.keys(answers).length > 0 && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-medium text-sky-800 transition-colors hover:bg-sky-100 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reiniciar
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {items.map((item, idx) => {
          const chosen = answers[item.id];
          const isCorrect = chosen === item.correct;
          const parts = item.wrongSentence.split(item.wrongFragment);

          return (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-3.5 rounded-2xl border border-sky-100 bg-sky-50/40 p-4"
            >
              <div className="flex items-start justify-between gap-2.5">
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-wide text-amber-700">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Trampa {idx + 1}
                  </span>
                  {isCorrect ? (
                    <p className="text-sm font-medium leading-relaxed text-emerald-900">
                      <ClickableText
                        text={item.correctSentence}
                        idPrefix={`${item.id}-ok`}
                        selectedId={selectedWordId}
                        onWordClick={onWordClick}
                      />
                    </p>
                  ) : (
                    <p className="text-sm leading-relaxed text-slate-800">
                      {parts[0]}
                      <span className="rounded bg-rose-100 px-1.5 py-0.5 font-semibold text-rose-800 underline decoration-rose-400 decoration-dashed underline-offset-4">
                        {item.wrongFragment}
                      </span>
                      {parts[1] ?? ''}
                    </p>
                  )}
                </div>
                <AudioButton text={item.correctSentence} compact />
              </div>

              <div className="flex flex-wrap gap-2">
                {item.options.map((opt) => {
                  const isPicked = chosen === opt;
                  let style =
                    'border-sky-200 bg-white text-slate-700 hover:border-sky-400 hover:bg-sky-50';
                  if (chosen) {
                    if (opt === item.correct) {
                      style =
                        'border-emerald-400 bg-emerald-50 text-emerald-800 font-semibold';
                    } else if (isPicked) {
                      style = 'border-rose-400 bg-rose-50 text-rose-800';
                    }
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [item.id]: opt }))
                      }
                      className={`min-h-[34px] rounded-lg border px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {chosen && (
                <div className="flex items-start gap-2 rounded-xl border border-sky-100 bg-white px-3 py-2 text-xs leading-relaxed">
                  {isCorrect ? (
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                  ) : (
                    <XCircle
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600"
                      aria-hidden="true"
                    />
                  )}
                  <span
                    className={isCorrect ? 'text-emerald-800' : 'text-rose-800'}
                  >
                    <ClickableText
                      text={item.explanationEs}
                      idPrefix={`${item.id}-exp`}
                      selectedId={selectedWordId}
                      onWordClick={onWordClick}
                    />
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// 4. BUILD THE SENTENCE (Construye la frase · 1 tarjeta a la vez)
// ============================================================================
export function BuildSentenceDrill({
  items,
  seed,
  selectedWordId,
  onWordClick,
}: SharedWordProps & { items: readonly BuildSentenceItem[]; seed: number }) {
  const [slide, setSlide] = useState(0);
  const [placedBySlide, setPlacedBySlide] = useState<Record<string, number[]>>(
    {}
  );
  const [checkedBySlide, setCheckedBySlide] = useState<Record<string, boolean>>(
    {}
  );
  const [revealedBySlide, setRevealedBySlide] = useState<
    Record<string, boolean>
  >({});

  const current = items[slide] ?? items[0];

  const shuffledIndices = useMemo(() => {
    const idxs = current.chunks.map((_, i) => i);
    const shuf = deterministicShuffle(idxs, seed + slide * 7 + 3);
    if (shuf.every((v, i) => v === i) && shuf.length > 1) {
      return [shuf[1], shuf[0], ...shuf.slice(2)];
    }
    return shuf;
  }, [current, seed, slide]);

  const placed = placedBySlide[current.id] ?? [];
  const isChecked = Boolean(checkedBySlide[current.id]);
  const isRevealed = Boolean(revealedBySlide[current.id]);

  const assembledText = placed.map((idx) => current.chunks[idx]).join(' ');
  const isExactMatch =
    placed.length === current.chunks.length &&
    assembledText === current.correctSentence;

  const addChunk = (chunkIdx: number) => {
    if (placed.includes(chunkIdx)) return;
    setCheckedBySlide((prev) => ({ ...prev, [current.id]: false }));
    setPlacedBySlide((prev) => ({
      ...prev,
      [current.id]: [...(prev[current.id] ?? []), chunkIdx],
    }));
  };

  const removeChunk = (chunkIdx: number) => {
    setCheckedBySlide((prev) => ({ ...prev, [current.id]: false }));
    setPlacedBySlide((prev) => ({
      ...prev,
      [current.id]: (prev[current.id] ?? []).filter((i) => i !== chunkIdx),
    }));
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <span className="text-xs font-semibold text-sky-700 tabular-nums">
          {slide + 1} / {items.length}
        </span>
      </div>

      <div className="space-y-4 rounded-2xl border border-sky-100 bg-sky-50/45 p-5">
        <div className="flex items-start justify-between gap-3">
          <p className="text-sm font-medium leading-relaxed text-slate-900 sm:text-base">
            {current.hintRu}
          </p>
          <AudioButton text={current.correctSentence} compact />
        </div>

        {/* Assembly tray */}
        <div
          className={`flex min-h-[60px] flex-wrap items-center gap-2 rounded-xl border border-dashed p-3 transition-colors ${
            isChecked
              ? isExactMatch
                ? 'border-emerald-400 bg-emerald-50/80'
                : 'border-rose-400 bg-rose-50/80'
              : 'border-sky-300 bg-white'
          }`}
        >
          {placed.length === 0 ? (
            <span className="text-xs text-slate-400">
              Pulsa las fichas de abajo para montar la oración aquí...
            </span>
          ) : (
            placed.map((chunkIdx) => (
              <button
                key={chunkIdx}
                type="button"
                onClick={() => removeChunk(chunkIdx)}
                className="min-h-[34px] rounded-lg border border-sky-400 bg-sky-100/80 px-3 py-1 text-sm font-medium text-sky-950 transition-colors hover:border-rose-400 hover:bg-rose-50 cursor-pointer"
              >
                {current.chunks[chunkIdx]}
              </button>
            ))
          )}
        </div>

        {/* Available chunks */}
        <div className="flex flex-wrap gap-2">
          {shuffledIndices.map((chunkIdx) => {
            const used = placed.includes(chunkIdx);
            return (
              <button
                key={chunkIdx}
                type="button"
                disabled={used}
                onClick={() => addChunk(chunkIdx)}
                className={`min-h-[36px] rounded-xl border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  used
                    ? 'border-slate-100 bg-slate-50 text-slate-300 cursor-not-allowed'
                    : 'border-sky-200 bg-white text-slate-800 hover:border-sky-400 hover:bg-sky-50 cursor-pointer'
                }`}
              >
                {current.chunks[chunkIdx]}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <button
            type="button"
            disabled={placed.length < current.chunks.length}
            onClick={() =>
              setCheckedBySlide((prev) => ({ ...prev, [current.id]: true }))
            }
            className="min-h-[38px] rounded-xl bg-sky-600 px-4 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Comprobar frase
          </button>

          <button
            type="button"
            onClick={() => {
              setPlacedBySlide((prev) => ({ ...prev, [current.id]: [] }));
              setCheckedBySlide((prev) => ({ ...prev, [current.id]: false }));
            }}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-sky-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-sky-50 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Limpiar
          </button>

          <button
            type="button"
            onClick={() =>
              setRevealedBySlide((prev) => ({
                ...prev,
                [current.id]: !prev[current.id],
              }))
            }
            className="min-h-[38px] rounded-xl border border-amber-200 bg-amber-50/90 px-3 py-1.5 text-xs font-medium text-amber-800 transition-colors hover:bg-amber-100/80 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isRevealed ? 'Ocultar solución' : 'Ver solución'}
          </button>
        </div>

        {isChecked && (
          <div className="flex items-center gap-2 text-xs font-medium">
            {isExactMatch ? (
              <>
                <CheckCircle2
                  className="h-4 w-4 text-emerald-600"
                  aria-hidden="true"
                />
                <span className="text-emerald-800">
                  ¡Orden impecable! Escúchala para fijar el ritmo.
                </span>
              </>
            ) : (
              <>
                <XCircle
                  className="h-4 w-4 text-rose-600"
                  aria-hidden="true"
                />
                <span className="text-rose-800">
                  Revisa el orden de los bloques (pulsa una ficha arriba para
                  quitarla).
                </span>
              </>
            )}
          </div>
        )}

        {isRevealed && (
          <div className="flex items-start justify-between gap-3 rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 text-sm text-emerald-900">
            <p>
              <ClickableText
                text={current.correctSentence}
                idPrefix={`${current.id}-sol`}
                selectedId={selectedWordId}
                onWordClick={onWordClick}
              />
            </p>
            <AudioButton text={current.correctSentence} compact />
          </div>
        )}
      </div>

      {/* Carousel controls */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          disabled={slide === 0}
          onClick={() => setSlide((s) => Math.max(0, s - 1))}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-sky-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-sky-50 disabled:cursor-not-allowed disabled:opacity-35 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Anterior
        </button>

        <div className="flex items-center gap-1.5">
          {items.map((it, idx) => (
            <button
              key={it.id}
              type="button"
              onClick={() => setSlide(idx)}
              aria-label={`Frase ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                idx === slide
                  ? 'w-7 bg-sky-600'
                  : 'w-2.5 bg-sky-200 hover:bg-sky-400'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          disabled={slide >= items.length - 1}
          onClick={() => setSlide((s) => Math.min(items.length - 1, s + 1))}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-sky-300 bg-sky-50 px-3.5 py-1.5 text-xs font-medium text-sky-800 transition-colors hover:bg-sky-100 disabled:cursor-not-allowed disabled:opacity-35 whitespace-nowrap shrink-0 cursor-pointer"
        >
          Siguiente
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// 5. SORT INTO COLUMNS (Clasifica en columnas / Заполни таблицу сам)
// ============================================================================
export function SortColumnsDrill({
  data,
  seed,
}: {
  data: SortColumnsData;
  seed: number;
}) {
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [placements, setPlacements] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  const shuffledCards = useMemo(
    () => deterministicShuffle(data.cards, seed + 13),
    [data.cards, seed]
  );

  const unplacedCards = shuffledCards.filter((c) => !placements[c.id]);
  const placedCount = Object.keys(placements).length;
  const correctCount = data.cards.reduce(
    (acc, c) => (placements[c.id] === c.columnId ? acc + 1 : acc),
    0
  );

  const assignToColumn = (columnId: string) => {
    const targetId = selectedCardId ?? unplacedCards[0]?.id;
    if (!targetId) return;
    setChecked(false);
    setPlacements((prev) => ({ ...prev, [targetId]: columnId }));
    setSelectedCardId(null);
  };

  const removeFromColumn = (cardId: string) => {
    setChecked(false);
    setPlacements((prev) => {
      const next = { ...prev };
      delete next[cardId];
      return next;
    });
    setSelectedCardId(cardId);
  };

  return (
    <div className="space-y-4">
      {placedCount > 0 && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => {
              setPlacements({});
              setSelectedCardId(null);
              setChecked(false);
            }}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-medium text-sky-800 transition-colors hover:bg-sky-100 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reiniciar
          </button>
        </div>
      )}

      {/* Bank of cards */}
      {unplacedCards.length > 0 && (
        <div className="flex flex-wrap gap-2 rounded-2xl border border-sky-100 bg-sky-50/45 p-4">
          {unplacedCards.map((card) => {
            const isSelected = selectedCardId === card.id;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() =>
                  setSelectedCardId((prev) =>
                    prev === card.id ? null : card.id
                  )
                }
                className={`min-h-[36px] rounded-xl border px-3 py-1.5 text-left text-xs font-medium transition-colors cursor-pointer sm:text-sm ${
                  isSelected
                    ? 'border-sky-500 bg-sky-600 text-white shadow-xs'
                    : 'border-sky-200 bg-white text-slate-800 hover:border-sky-400'
                }`}
              >
                {card.text}
              </button>
            );
          })}
        </div>
      )}

      {/* Target Columns */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {data.columns.map((col) => {
          const cardsInCol = data.cards.filter(
            (c) => placements[c.id] === col.id
          );

          return (
            <div
              key={col.id}
              onClick={() => assignToColumn(col.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  assignToColumn(col.id);
                }
              }}
              className={`flex min-h-[184px] flex-col gap-3 rounded-2xl border p-4 text-left transition-colors cursor-pointer ${
                selectedCardId
                  ? 'border-sky-400 bg-sky-50/80 hover:border-sky-500'
                  : 'border-sky-200/80 bg-white hover:border-sky-300'
              }`}
            >
              <div className="border-b border-sky-100 pb-2.5">
                <h4 className="font-display text-base font-semibold text-sky-900">
                  {col.title}
                </h4>
                <p className="mt-0.5 text-xs text-slate-500">{col.subtitle}</p>
              </div>

              <div className="flex flex-1 flex-col gap-2">
                {cardsInCol.length === 0 ? (
                  <p className="my-auto text-center text-xs text-slate-400">
                    {selectedCardId
                      ? 'Pulsa aquí para colocar la tarjeta seleccionada'
                      : 'Columna vacía'}
                  </p>
                ) : (
                  cardsInCol.map((card) => {
                    const isOk = checked && card.columnId === col.id;
                    const isBad = checked && card.columnId !== col.id;
                    let cardStyle =
                      'border-sky-200 bg-sky-50/50 text-slate-800 hover:border-sky-400';
                    if (isOk) {
                      cardStyle =
                        'border-emerald-300 bg-emerald-50 text-emerald-900';
                    } else if (isBad) {
                      cardStyle = 'border-rose-300 bg-rose-50 text-rose-900';
                    }

                    return (
                      <div
                        key={card.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          removeFromColumn(card.id);
                        }}
                        className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition-colors sm:text-sm ${cardStyle}`}
                        title="Pulsa para devolver al banco"
                      >
                        <span>{card.text}</span>
                        <div onClick={(e) => e.stopPropagation()}>
                          <AudioButton text={card.text} compact />
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          disabled={placedCount === 0}
          onClick={() => setChecked(true)}
          className="min-h-[40px] rounded-xl bg-sky-600 px-5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer sm:text-sm"
        >
          Comprobar tabla ({placedCount}/{data.cards.length})
        </button>

        {checked && (
          <p className="text-sm font-medium text-sky-800">
            {correctCount === data.cards.length
              ? '¡Tabla perfecta! Todas las expresiones están en su columna.'
              : `Has colocado bien ${correctCount} de ${data.cards.length}. Pulsa una tarjeta roja para cambiarla.`}
          </p>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 6. SITUATION FLIP CARDS (Tarjetas de situación CON ILUSTRACIÓN)
// ============================================================================
export function SituationFlipDrill({
  items,
  selectedWordId,
  onWordClick,
}: SharedWordProps & { items: readonly SituationFlipItem[] }) {
  const [slide, setSlide] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const current = items[slide] ?? items[0];

  const goSlide = (nextIdx: number) => {
    setSlide(nextIdx);
    setFlipped(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <span className="text-xs font-semibold text-sky-700 tabular-nums">
          {slide + 1} / {items.length}
        </span>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)]">
        {/* Situation illustration */}
        <div className="overflow-hidden rounded-2xl border border-sky-200/80 bg-sky-50 shadow-[0_8px_22px_rgba(37,99,166,0.08)]">
          {!failedImages[current.id] ? (
            <img
              src={current.image}
              alt={current.imageAlt}
              referrerPolicy="no-referrer"
              onError={() =>
                setFailedImages((prev) => ({ ...prev, [current.id]: true }))
              }
              className="aspect-[4/3] h-full w-full object-cover object-center"
            />
          ) : (
            <div className="flex aspect-[4/3] h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-sky-100 via-sky-50 to-amber-50 p-4 text-center text-sky-700">
              <CloudSun className="h-7 w-7" aria-hidden="true" />
              <span className="text-xs font-medium">
                {current.targetPhraseEs}
              </span>
            </div>
          )}
        </div>

        {/* Flippable situation card */}
        <div
          onClick={() => setFlipped((v) => !v)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setFlipped((v) => !v);
            }
          }}
          className={`flex min-h-[216px] flex-col justify-between gap-4 rounded-2xl border p-5 transition-all cursor-pointer ${
            flipped
              ? 'border-emerald-300 bg-emerald-50/55'
              : 'border-sky-200 bg-gradient-to-br from-white via-sky-50/45 to-amber-50/35 hover:border-sky-400'
          }`}
        >
          {!flipped ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-sky-700">
                  <Sparkles className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
                  Usa: {current.targetPhraseEs}
                </span>
                <span className="text-xs text-slate-400">
                  Pulsa para girar la tarjeta
                </span>
              </div>

              <p className="my-auto text-base font-medium leading-relaxed text-slate-900 sm:text-lg">
                {current.situationRu}
              </p>

              <div className="flex items-center gap-1.5 text-xs font-medium text-sky-700">
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ver dos formas naturales de decirlo en español</span>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-wide text-emerald-700">
                  Respuestas naturales en español
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  Volver a la situación
                </span>
              </div>

              <div className="space-y-2.5" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-start justify-between gap-3 rounded-xl border border-emerald-200 bg-white px-4 py-3">
                  <p className="text-sm font-medium leading-relaxed text-slate-900 sm:text-base">
                    <span className="mr-2 text-xs font-semibold text-sky-600">
                      1.
                    </span>
                    <ClickableText
                      text={current.answerEs}
                      idPrefix={`${current.id}-a1`}
                      selectedId={selectedWordId}
                      onWordClick={onWordClick}
                    />
                  </p>
                  <AudioButton text={current.answerEs} compact />
                </div>

                <div className="flex items-start justify-between gap-3 rounded-xl border border-sky-100 bg-white px-4 py-3">
                  <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                    <span className="mr-2 text-xs font-semibold text-sky-600">
                      2.
                    </span>
                    <ClickableText
                      text={current.altAnswerEs}
                      idPrefix={`${current.id}-a2`}
                      selectedId={selectedWordId}
                      onWordClick={onWordClick}
                    />
                  </p>
                  <AudioButton text={current.altAnswerEs} compact />
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Carousel controls */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          disabled={slide === 0}
          onClick={() => goSlide(Math.max(0, slide - 1))}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-sky-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-sky-50 disabled:cursor-not-allowed disabled:opacity-35 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Anterior
        </button>

        <div className="flex items-center gap-1.5">
          {items.map((it, idx) => (
            <button
              key={it.id}
              type="button"
              onClick={() => goSlide(idx)}
              aria-label={`Situación ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                idx === slide
                  ? 'w-7 bg-sky-600'
                  : 'w-2.5 bg-sky-200 hover:bg-sky-400'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          disabled={slide >= items.length - 1}
          onClick={() => goSlide(Math.min(items.length - 1, slide + 1))}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-sky-300 bg-sky-50 px-3.5 py-1.5 text-xs font-medium text-sky-800 transition-colors hover:bg-sky-100 disabled:cursor-not-allowed disabled:opacity-35 whitespace-nowrap shrink-0 cursor-pointer"
        >
          Siguiente
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// 7. LISTEN & CHOOSE (Escucha y elige · ¿Qué has oído?)
// ============================================================================
export function ListenChooseDrill({
  items,
  selectedWordId,
  onWordClick,
}: SharedWordProps & { items: readonly ListenChooseItem[] }) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [shownScripts, setShownScripts] = useState<Record<string, boolean>>({});

  return (
    <div className="space-y-4">
      {Object.keys(answers).length > 0 && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-medium text-sky-800 transition-colors hover:bg-sky-100 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reiniciar
          </button>
        </div>
      )}

      <div className="space-y-4">
        {items.map((item, idx) => {
          const chosen = answers[item.id];
          const isCorrect = chosen === item.correct;
          const isScriptOpen = Boolean(shownScripts[item.id]);

          return (
            <div
              key={item.id}
              className="space-y-3.5 rounded-2xl border border-sky-100 bg-sky-50/40 p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-sky-200 bg-white text-sky-600">
                    <Headphones className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block text-[11px] font-semibold tracking-wide text-sky-700 tabular-nums">
                      Pista 0{idx + 1} · {item.trackTitle}
                    </span>
                    <p className="text-sm font-medium text-slate-900">
                      <ClickableText
                        text={item.questionEs}
                        idPrefix={`${item.id}-q`}
                        selectedId={selectedWordId}
                        onWordClick={onWordClick}
                      />
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <AudioButton text={item.audioScriptEs} label="Escuchar pista" />
                  <button
                    type="button"
                    onClick={() =>
                      setShownScripts((prev) => ({
                        ...prev,
                        [item.id]: !prev[item.id],
                      }))
                    }
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 transition-colors hover:bg-sky-50 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isScriptOpen ? (
                      <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{isScriptOpen ? 'Ocultar texto' : 'Ver texto'}</span>
                  </button>
                </div>
              </div>

              {isScriptOpen && (
                <div className="rounded-xl border border-sky-100 bg-white px-4 py-2.5 text-sm leading-relaxed text-slate-700">
                  <ClickableText
                    text={item.audioScriptEs}
                    idPrefix={`${item.id}-scr`}
                    selectedId={selectedWordId}
                    onWordClick={onWordClick}
                  />
                </div>
              )}

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {item.options.map((opt) => {
                  const isPicked = chosen === opt;
                  let style =
                    'border-sky-200 bg-white text-slate-700 hover:border-sky-400 hover:bg-sky-50';
                  if (chosen) {
                    if (opt === item.correct) {
                      style =
                        'border-emerald-400 bg-emerald-50 text-emerald-900 font-semibold';
                    } else if (isPicked) {
                      style = 'border-rose-400 bg-rose-50 text-rose-800';
                    }
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [item.id]: opt }))
                      }
                      className={`rounded-xl border px-3.5 py-2.5 text-left text-xs leading-relaxed transition-colors cursor-pointer sm:text-sm ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {chosen && (
                <div className="flex items-start gap-2 text-xs leading-relaxed">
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
                    className={isCorrect ? 'text-emerald-800' : 'text-rose-800'}
                  >
                    <ClickableText
                      text={item.explanationEs}
                      idPrefix={`${item.id}-exp`}
                      selectedId={selectedWordId}
                      onWordClick={onWordClick}
                    />
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// 8. VOCAB MATCH ES <-> RU (Une la palabra con su traducción)
// ============================================================================
const RU_MATCH_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'] as const;

export function VocabMatchRuDrill({
  items,
  seed,
}: {
  items: readonly VocabMatchRuItem[];
  seed: number;
}) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [pairs, setPairs] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  const shuffledRight = useMemo(
    () => deterministicShuffle(items, seed + 17),
    [items, seed]
  );

  const handleRightClick = (rightId: string) => {
    if (!activeId) {
      const existingLeft = Object.entries(pairs).find(
        ([, r]) => r === rightId
      )?.[0];
      if (existingLeft) {
        setPairs((prev) => {
          const next = { ...prev };
          delete next[existingLeft];
          return next;
        });
        setChecked(false);
      }
      return;
    }

    setPairs((prev) => {
      const next = { ...prev };
      for (const [l, r] of Object.entries(next)) {
        if (r === rightId && l !== activeId) delete next[l];
      }
      next[activeId] = rightId;
      return next;
    });
    setActiveId(null);
    setChecked(false);
  };

  const pairedCount = Object.keys(pairs).length;
  const correctCount = items.reduce(
    (acc, item) => (pairs[item.id] === item.id ? acc + 1 : acc),
    0
  );

  return (
    <div className="space-y-4">
      {pairedCount > 0 && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => {
              setPairs({});
              setActiveId(null);
              setChecked(false);
            }}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-medium text-sky-800 transition-colors hover:bg-sky-100 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reiniciar
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="space-y-2">
          {items.map((item, idx) => {
            const letter = RU_MATCH_LETTERS[idx] ?? `${idx + 1}`;
            const isActive = activeId === item.id;
            const pairedRight = pairs[item.id];
            const isOk = checked && pairedRight === item.id;
            const isBad = checked && Boolean(pairedRight) && pairedRight !== item.id;

            let style = 'border-sky-100 bg-sky-50/40 hover:border-sky-300';
            if (isActive) {
              style = 'border-sky-500 bg-sky-100/80 ring-1 ring-sky-400/40';
            } else if (isOk) {
              style = 'border-emerald-300 bg-emerald-50';
            } else if (isBad) {
              style = 'border-rose-300 bg-rose-50';
            } else if (pairedRight) {
              style = 'border-sky-300 bg-sky-50';
            }

            return (
              <div
                key={item.id}
                className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 transition-colors ${style}`}
              >
                <button
                  type="button"
                  onClick={() =>
                    setActiveId((prev) => (prev === item.id ? null : item.id))
                  }
                  className="flex flex-1 items-center gap-2.5 text-left cursor-pointer"
                >
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-sky-100 text-xs font-semibold text-sky-800">
                    {letter}
                  </span>
                  <span className="text-sm font-medium text-slate-800">
                    {item.es}
                    {item.registerTag && (
                      <span className="ml-1.5 text-[11px] font-normal text-amber-700">
                        ({item.registerTag})
                      </span>
                    )}
                  </span>
                </button>
                <AudioButton text={item.es} compact />
              </div>
            );
          })}
        </div>

        <div className="space-y-2">
          {shuffledRight.map((rightItem) => {
            const pairedLeftId =
              Object.entries(pairs).find(([, r]) => r === rightItem.id)?.[0] ??
              null;
            const pairedIdx = pairedLeftId
              ? items.findIndex((x) => x.id === pairedLeftId)
              : -1;
            const letter =
              pairedIdx >= 0 ? RU_MATCH_LETTERS[pairedIdx] ?? `${pairedIdx + 1}` : null;
            const isOk = checked && pairedLeftId === rightItem.id;
            const isBad =
              checked && Boolean(pairedLeftId) && pairedLeftId !== rightItem.id;

            let style = 'border-sky-100 bg-white hover:border-sky-300';
            if (isOk) {
              style = 'border-emerald-300 bg-emerald-50';
            } else if (isBad) {
              style = 'border-rose-300 bg-rose-50';
            } else if (pairedLeftId) {
              style = 'border-sky-300 bg-sky-50/70';
            }

            return (
              <button
                key={rightItem.id}
                type="button"
                onClick={() => handleRightClick(rightItem.id)}
                className={`flex w-full items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${style}`}
              >
                <span
                  className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-semibold ${
                    letter
                      ? 'bg-sky-600 text-white'
                      : 'border border-sky-200 bg-sky-50 text-slate-400'
                  }`}
                >
                  {letter ?? '·'}
                </span>
                <span className="flex-1 text-sm leading-relaxed text-slate-700">
                  {rightItem.ru}
                </span>
                {isOk && (
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                )}
                {isBad && (
                  <XCircle
                    className="h-4 w-4 shrink-0 text-rose-600"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          disabled={pairedCount === 0}
          onClick={() => setChecked(true)}
          className="min-h-[40px] rounded-xl bg-sky-600 px-5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer sm:text-sm"
        >
          Comprobar ({pairedCount}/{items.length})
        </button>
        {checked && (
          <p className="text-sm font-medium text-sky-800">
            Has acertado {correctCount} de {items.length}.
          </p>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 9. REACTION MODELS DRILL (Carrusel ilustrado · 1 historia a la vez)
// ============================================================================
export function ReactionModelsDrill({
  data,
  selectedWordId,
  onWordClick,
}: SharedWordProps & { data: ReactionModelsData }) {
  const [slide, setSlide] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const stories = data.stories;
  const active = stories[slide] ?? stories[0];
  if (!active) return null;

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <span className="text-xs font-semibold text-sky-700 tabular-nums">
          {slide + 1} / {stories.length}
        </span>
      </div>

      <article className="overflow-hidden rounded-2xl border border-sky-200/80 bg-gradient-to-b from-white to-sky-50/45 shadow-[0_10px_28px_rgba(37,99,166,0.08)]">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)]">
          {/* Character situation illustration */}
          <div className="overflow-hidden bg-sky-100/60">
            {!failedImages[active.id] ? (
              <img
                src={active.image}
                alt={active.imageAlt}
                referrerPolicy="no-referrer"
                onError={() =>
                  setFailedImages((prev) => ({ ...prev, [active.id]: true }))
                }
                className="aspect-[4/3] h-full w-full object-cover object-center"
              />
            ) : (
              <div className="flex aspect-[4/3] h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-sky-100 via-sky-50 to-amber-50 p-4 text-center text-sky-700">
                <CloudSun className="h-7 w-7" aria-hidden="true" />
                <span className="text-sm font-medium">{active.person}</span>
              </div>
            )}
          </div>

          {/* Story text + vocabulary callout */}
          <div className="flex flex-col justify-between gap-5 p-5 sm:p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h4 className="font-display text-xl font-semibold text-slate-900">
                    {active.person}
                  </h4>
                  <p className="text-xs font-medium text-sky-700">
                    {active.toneLabel}
                  </p>
                </div>
                <AudioButton text={active.storyEs} compact />
              </div>

              <p className="text-base leading-relaxed text-slate-800 sm:text-[17px]">
                <ClickableText
                  text={active.storyEs}
                  idPrefix={`${active.id}-story`}
                  selectedId={selectedWordId}
                  onWordClick={onWordClick}
                />
              </p>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-xl border border-sky-200/80 bg-white px-4 py-3">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-sky-800 sm:text-[15px]">
                  <ClickableText
                    text={active.keyPhraseEs}
                    idPrefix={`${active.id}-kp`}
                    selectedId={selectedWordId}
                    onWordClick={onWordClick}
                  />
                </p>
                <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                  {active.keyPhraseRu}
                </p>
              </div>
              <AudioButton text={active.keyPhraseEs} compact />
            </div>
          </div>
        </div>
      </article>

      {/* Carousel controls */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          disabled={slide === 0}
          onClick={() => setSlide((s) => Math.max(0, s - 1))}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-sky-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-sky-50 disabled:cursor-not-allowed disabled:opacity-35 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Anterior
        </button>

        <div className="flex items-center gap-1.5">
          {stories.map((st, idx) => (
            <button
              key={st.id}
              type="button"
              onClick={() => setSlide(idx)}
              aria-label={`Ver reacción de ${st.person}`}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                idx === slide
                  ? 'w-7 bg-sky-600'
                  : 'w-2.5 bg-sky-200 hover:bg-sky-400'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          disabled={slide >= stories.length - 1}
          onClick={() => setSlide((s) => Math.min(stories.length - 1, s + 1))}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-sky-300 bg-sky-50 px-3.5 py-1.5 text-xs font-medium text-sky-800 transition-colors hover:bg-sky-100 disabled:cursor-not-allowed disabled:opacity-35 whitespace-nowrap shrink-0 cursor-pointer"
        >
          Siguiente
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// 9B. REACTION QUIZ DRILL (Práctica rápida · Ejercicio independiente)
// ============================================================================
export function ReactionQuizDrill({
  items,
  selectedWordId,
  onWordClick,
}: SharedWordProps & { items: readonly ReactionModelQuizItem[] }) {
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});

  const answeredCount = Object.keys(quizAnswers).length;
  const correctCount = items.reduce(
    (acc, q) => (quizAnswers[q.id] === q.correct ? acc + 1 : acc),
    0
  );

  return (
    <div className="space-y-3.5">
      {answeredCount > 0 && (
        <div className="flex items-center justify-end gap-3">
          <span className="text-xs font-medium text-sky-800 tabular-nums">
            {correctCount}/{items.length} correctas
          </span>
          <button
            type="button"
            onClick={() => setQuizAnswers({})}
            className="inline-flex min-h-[32px] items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-medium text-sky-800 transition-colors hover:bg-sky-100 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reiniciar
          </button>
        </div>
      )}

      <div className="space-y-3">
        {items.map((q, idx) => {
          const chosen = quizAnswers[q.id];
          const isCorrect = chosen === q.correct;

          return (
            <div
              key={q.id}
              className="space-y-3 rounded-2xl border border-sky-100 bg-sky-50/40 p-4"
            >
              <div className="flex items-start justify-between gap-2.5">
                <p className="text-sm font-medium leading-relaxed text-slate-800 sm:text-[15px]">
                  <span className="mr-1.5 text-xs font-semibold text-sky-700 tabular-nums">
                    0{idx + 1}.
                  </span>
                  <ClickableText
                    text={q.promptEs}
                    idPrefix={`${q.id}-pr`}
                    selectedId={selectedWordId}
                    onWordClick={onWordClick}
                  />
                </p>
                <AudioButton text={q.promptEs} compact />
              </div>

              <div className="flex flex-wrap gap-2">
                {q.options.map((opt) => {
                  const isPicked = chosen === opt;
                  let style =
                    'border-sky-200 bg-white text-slate-700 hover:border-sky-400 hover:bg-sky-50';
                  if (chosen) {
                    if (opt === q.correct) {
                      style =
                        'border-emerald-400 bg-emerald-50 text-emerald-900 font-semibold';
                    } else if (isPicked) {
                      style = 'border-rose-400 bg-rose-50 text-rose-800';
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() =>
                        setQuizAnswers((prev) => ({ ...prev, [q.id]: opt }))
                      }
                      className={`rounded-xl border px-3.5 py-2 text-xs transition-colors cursor-pointer sm:text-sm ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {chosen && (
                <div className="flex items-start gap-2 pt-0.5 text-xs leading-relaxed">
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
                    className={isCorrect ? 'text-emerald-800' : 'text-rose-800'}
                  >
                    <ClickableText
                      text={q.explanationEs}
                      idPrefix={`${q.id}-exp`}
                      selectedId={selectedWordId}
                      onWordClick={onWordClick}
                    />
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// 10. REACTION SCENARIOS DRILL (Y tú, ¿cómo reaccionarías? · Limpio y directo)
// ============================================================================
export function ReactionScenariosDrill({
  items,
  selectedWordId,
  onWordClick,
}: SharedWordProps & { items: readonly ReactionScenarioItem[] }) {
  const [slide, setSlide] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const active = items[slide] ?? items[0];
  if (!active) return null;

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <span className="text-xs font-semibold text-sky-700 tabular-nums">
          {slide + 1} / {items.length}
        </span>
      </div>

      <div className="overflow-hidden rounded-2xl border border-sky-200/80 bg-gradient-to-b from-white to-sky-50/45 shadow-[0_10px_28px_rgba(37,99,166,0.08)]">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)]">
          {/* Bespoke 4:3 watercolor illustration */}
          <div className="overflow-hidden bg-sky-100/60">
            {!failedImages[active.id] ? (
              <img
                src={active.image}
                alt={active.imageAlt}
                referrerPolicy="no-referrer"
                onError={() =>
                  setFailedImages((prev) => ({ ...prev, [active.id]: true }))
                }
                className="aspect-[4/3] h-full w-full object-cover object-center"
              />
            ) : (
              <div className="flex aspect-[4/3] h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-sky-100 via-sky-50 to-amber-50 p-4 text-center text-sky-700">
                <CloudSun className="h-7 w-7" aria-hidden="true" />
              </div>
            )}
          </div>

          {/* Focused speaking prompt: main situation + single short question */}
          <div className="flex flex-col justify-center gap-6 p-6 sm:p-7">
            <div className="flex items-start justify-between gap-3">
              <p className="text-lg font-medium leading-relaxed text-slate-900 sm:text-xl">
                <ClickableText
                  text={active.situationEs}
                  idPrefix={`${active.id}-sit`}
                  selectedId={selectedWordId}
                  onWordClick={onWordClick}
                />
              </p>
              <AudioButton text={active.situationEs} compact />
            </div>

            <div className="flex items-start justify-between gap-3 rounded-xl border border-sky-200/75 bg-sky-50/75 px-4 py-3.5">
              <div className="flex items-start gap-2.5">
                <MessageCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-sky-600"
                  aria-hidden="true"
                />
                <p className="text-base font-semibold leading-relaxed text-sky-950">
                  <ClickableText
                    text={active.questionEs}
                    idPrefix={`${active.id}-q`}
                    selectedId={selectedWordId}
                    onWordClick={onWordClick}
                  />
                </p>
              </div>
              <AudioButton text={active.questionEs} compact />
            </div>
          </div>
        </div>
      </div>

      {/* Carousel controls */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          disabled={slide === 0}
          onClick={() => setSlide((s) => Math.max(0, s - 1))}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-sky-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-sky-50 disabled:cursor-not-allowed disabled:opacity-35 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Anterior
        </button>

        <div className="flex items-center gap-1.5">
          {items.map((it, idx) => (
            <button
              key={it.id}
              type="button"
              onClick={() => setSlide(idx)}
              aria-label={`Ir a escena ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                idx === slide
                  ? 'w-7 bg-sky-600'
                  : 'w-2.5 bg-sky-200 hover:bg-sky-400'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          disabled={slide >= items.length - 1}
          onClick={() => setSlide((s) => Math.min(items.length - 1, s + 1))}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-sky-300 bg-sky-50 px-3.5 py-1.5 text-xs font-medium text-sky-800 transition-colors hover:bg-sky-100 disabled:cursor-not-allowed disabled:opacity-35 whitespace-nowrap shrink-0 cursor-pointer"
        >
          Siguiente
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

