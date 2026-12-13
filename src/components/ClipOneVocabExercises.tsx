import {
  AlertTriangle,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import {
  CLIP_ONE_GAP_ITEMS,
  CLIP_ONE_MATCH_DEFINITIONS,
  CLIP_ONE_MATCH_WORDS,
  CLIP_ONE_WORD_FAMILY,
} from '../data/pageFiveExercisesData';
import { AudioButton } from './AudioButton';
import { ClickableText, type ClickedWordPayload } from './ClickableText';

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K'] as const;

interface ClipOneVocabExercisesProps {
  selectedWordId: string | null;
  onWordClick: (payload: ClickedWordPayload) => void;
  embedded?: boolean;
}

export function ClipOneVocabExercises({
  selectedWordId,
  onWordClick,
}: ClipOneVocabExercisesProps) {
  // Part 1: Matching
  const [activeWord, setActiveWord] = useState<string | null>(null);
  const [pairs, setPairs] = useState<Record<string, string>>({});
  const [matchChecked, setMatchChecked] = useState(false);

  // Part 2: Context gap-fill
  const [gapAnswers, setGapAnswers] = useState<Record<number, string>>({});

  // Part 3: Word family (violencia / violento / violentamente)
  const [familyAnswers, setFamilyAnswers] = useState<Record<number, string>>(
    {}
  );

  const handleDefClick = (defId: string) => {
    if (!activeWord) {
      const existingWord = Object.entries(pairs).find(
        ([, val]) => val === defId
      )?.[0];
      if (existingWord) {
        setPairs((prev) => {
          const next = { ...prev };
          delete next[existingWord];
          return next;
        });
        setMatchChecked(false);
      }
      return;
    }

    setPairs((prev) => {
      const next = { ...prev };
      for (const [w, d] of Object.entries(next)) {
        if (d === defId && w !== activeWord) {
          delete next[w];
        }
      }
      next[activeWord] = defId;
      return next;
    });
    setActiveWord(null);
    setMatchChecked(false);
  };

  const pairedCount = Object.keys(pairs).length;
  const correctPairsCount = CLIP_ONE_MATCH_WORDS.reduce((acc, item) => {
    return pairs[item.word] === item.definitionId ? acc + 1 : acc;
  }, 0);

  return (
    <div className="space-y-9">
      {/* Register warning note for vulgar expressions */}
      <div className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50/80 px-4 py-3 text-xs leading-relaxed text-rose-900 sm:text-sm">
        <AlertTriangle
          className="mt-0.5 h-4 w-4 shrink-0 text-rose-600"
          aria-hidden="true"
        />
        <p>
          <strong className="font-semibold text-rose-900">
            Nota sobre el registro (грубая разговорная лексика):
          </strong>{' '}
          в этом фрагменте Аче использует грубые выражения{' '}
          <span className="font-semibold text-rose-800">puto pringado</span> (
          <em>грубо:</em> «чёртов неудачник / лузер») и{' '}
          <span className="font-semibold text-rose-800">a toda hostia</span> (
          <em>грубо:</em> «пулей, на полной скорости»). Их важно понимать в кино
          и живой речи Испании, но в вежливых или официальных ситуациях лучше
          говорить <em>un pobre chico</em> и <em>a toda velocidad</em>.
        </p>
      </div>

      {/* PART 1: Matching */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h4 className="font-display text-lg font-semibold text-slate-900 sm:text-xl">
              <span className="mr-2 text-sky-600 tabular-nums">A.</span>
              Une cada palabra o expresión con su significado
            </h4>
            <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
              Pulsa primero una palabra de la izquierda y después su definición
              a la derecha.
            </p>
          </div>
          {pairedCount > 0 && (
            <button
              type="button"
              onClick={() => {
                setPairs({});
                setActiveWord(null);
                setMatchChecked(false);
              }}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-medium text-sky-800 transition-colors hover:bg-sky-100 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reiniciar
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,295px)_minmax(0,1fr)]">
          <div className="space-y-2">
            {CLIP_ONE_MATCH_WORDS.map((item, idx) => {
              const letter = LETTERS[idx];
              const isActive = activeWord === item.word;
              const pairedDefId = pairs[item.word];
              const isCorrect =
                matchChecked && pairedDefId === item.definitionId;
              const isWrong =
                matchChecked &&
                Boolean(pairedDefId) &&
                pairedDefId !== item.definitionId;

              let cls = 'border-sky-100 bg-sky-50/40 hover:border-sky-300';
              if (isActive) {
                cls = 'border-sky-500 bg-sky-100/75 ring-1 ring-sky-400/50';
              } else if (isCorrect) {
                cls = 'border-emerald-300 bg-emerald-50';
              } else if (isWrong) {
                cls = 'border-rose-300 bg-rose-50';
              } else if (pairedDefId) {
                cls = 'border-sky-300 bg-sky-50';
              }

              return (
                <div
                  key={item.word}
                  className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 transition-colors ${cls}`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setActiveWord((prev) =>
                        prev === item.word ? null : item.word
                      )
                    }
                    className="flex flex-1 flex-wrap items-center gap-2 text-left cursor-pointer"
                  >
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-sky-100 text-xs font-semibold text-sky-800">
                      {letter}
                    </span>
                    <span className="text-sm font-medium text-slate-800">
                      {item.word}
                    </span>
                    {item.registerTag && (
                      <span className="text-[11px] font-semibold text-rose-600">
                        · {item.registerTag}
                      </span>
                    )}
                  </button>
                  <AudioButton text={item.word} compact />
                </div>
              );
            })}
          </div>

          <div className="space-y-2">
            {CLIP_ONE_MATCH_DEFINITIONS.map((def) => {
              const pairedEntry = Object.entries(pairs).find(
                ([, dId]) => dId === def.id
              );
              const pairedWord = pairedEntry?.[0] ?? null;
              const pairedIdx = pairedWord
                ? CLIP_ONE_MATCH_WORDS.findIndex((w) => w.word === pairedWord)
                : -1;
              const pairedLetter =
                pairedIdx >= 0 ? LETTERS[pairedIdx] : null;
              const expectedWord = CLIP_ONE_MATCH_WORDS.find(
                (w) => w.definitionId === def.id
              )?.word;
              const isCorrect =
                matchChecked &&
                Boolean(pairedWord) &&
                pairedWord === expectedWord;
              const isWrong =
                matchChecked &&
                Boolean(pairedWord) &&
                pairedWord !== expectedWord;

              let defCls = 'border-sky-100 bg-white hover:border-sky-300';
              if (isCorrect) {
                defCls = 'border-emerald-300 bg-emerald-50';
              } else if (isWrong) {
                defCls = 'border-rose-300 bg-rose-50';
              } else if (pairedWord) {
                defCls = 'border-sky-300 bg-sky-50/70';
              }

              return (
                <div
                  key={def.id}
                  className={`flex items-start justify-between gap-2.5 rounded-xl border px-3.5 py-2.5 transition-colors ${defCls}`}
                >
                  <button
                    type="button"
                    onClick={() => handleDefClick(def.id)}
                    className="flex flex-1 items-start gap-2.5 text-left cursor-pointer"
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
            disabled={pairedCount === 0}
            onClick={() => setMatchChecked(true)}
            className="min-h-[40px] rounded-xl bg-sky-600 px-5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer sm:text-sm"
          >
            Comprobar respuestas ({pairedCount}/{CLIP_ONE_MATCH_WORDS.length})
          </button>
          {matchChecked && (
            <p className="text-sm font-medium text-sky-800">
              Has acertado {correctPairsCount} de {CLIP_ONE_MATCH_WORDS.length}.
            </p>
          )}
        </div>
      </div>

      {/* PART 2: Context gap-fill */}
      <div className="space-y-4 border-t border-sky-100 pt-7">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h4 className="font-display text-lg font-semibold text-slate-900 sm:text-xl">
              <span className="mr-2 text-sky-600 tabular-nums">B.</span>
              Completa las frases del juicio
            </h4>
            <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
              Elige la palabra o expresión correcta para reconstruir los
              momentos clave del primer fragmento.
            </p>
          </div>
          {Object.keys(gapAnswers).length > 0 && (
            <button
              type="button"
              onClick={() => setGapAnswers({})}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-medium text-sky-800 transition-colors hover:bg-sky-100 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reiniciar
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {CLIP_ONE_GAP_ITEMS.map((item) => {
            const chosen = gapAnswers[item.id];
            const isCorrect = chosen === item.correct;

            const correctParts = item.correct.split(' / ');
            let partIndex = 0;
            const completedAudio = item.sentence.replace(/______/g, () => {
              const val = correctParts[partIndex] ?? item.correct;
              partIndex += 1;
              return val;
            });

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-sky-100 bg-sky-50/40 p-4"
              >
                <div className="flex items-start justify-between gap-2.5">
                  <p className="text-sm leading-relaxed text-slate-800">
                    <span className="mr-2 font-semibold text-sky-600 tabular-nums">
                      {item.id}.
                    </span>
                    <ClickableText
                      text={item.sentence}
                      idPrefix={`c1-gap-${item.id}`}
                      selectedId={selectedWordId}
                      onWordClick={onWordClick}
                    />
                  </p>
                  <AudioButton text={completedAudio} compact />
                </div>

                <div className="flex flex-wrap gap-2">
                  {item.options.map((opt) => {
                    const isSelected = chosen === opt;
                    let style =
                      'border-sky-200 bg-white text-slate-700 hover:border-sky-400 hover:bg-sky-50';
                    if (chosen) {
                      if (opt === item.correct) {
                        style =
                          'border-emerald-400 bg-emerald-50 text-emerald-800 font-semibold';
                      } else if (isSelected) {
                        style = 'border-rose-400 bg-rose-50 text-rose-800';
                      }
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setGapAnswers((prev) => ({
                            ...prev,
                            [item.id]: opt,
                          }))
                        }
                        className={`min-h-[34px] rounded-lg border px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${style}`}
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
                      className={
                        isCorrect ? 'text-emerald-800' : 'text-rose-800'
                      }
                    >
                      {item.noteRu}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* PART 3: Word family (violencia / violento / violentamente) */}
      <div className="space-y-4 border-t border-sky-100 pt-7">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h4 className="font-display text-lg font-semibold text-slate-900 sm:text-xl">
              <span className="mr-2 text-sky-600 tabular-nums">C.</span>
              Familia de palabras: violencia · violento · violentamente
            </h4>
            <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
              Distingue el sustantivo, el adjetivo y el adverbio en -mente y
              elige la forma adecuada.
            </p>
          </div>
          {Object.keys(familyAnswers).length > 0 && (
            <button
              type="button"
              onClick={() => setFamilyAnswers({})}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-medium text-sky-800 transition-colors hover:bg-sky-100 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reiniciar
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-sky-100 bg-sky-50/60 px-4 py-3">
            <p className="text-xs font-semibold text-sky-700">
              Sustantivo (существительное)
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              la violencia
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              насилие · <em>con violencia</em>
            </p>
          </div>
          <div className="rounded-xl border border-sky-100 bg-sky-50/60 px-4 py-3">
            <p className="text-xs font-semibold text-sky-700">
              Adjetivo (прилагательное)
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              violento / violenta
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              жестокий · <em>un suceso violento</em>
            </p>
          </div>
          <div className="rounded-xl border border-sky-100 bg-sky-50/60 px-4 py-3">
            <p className="text-xs font-semibold text-sky-700">
              Adverbio (наречие)
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              violentamente
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              жестоко · <em>golpear violentamente</em>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {CLIP_ONE_WORD_FAMILY.map((item) => {
            const chosen = familyAnswers[item.id];
            const isCorrect = chosen === item.correct;
            const fullSentence = item.sentence.replace('______', item.correct);

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-sky-100 bg-sky-50/40 p-4"
              >
                <div className="flex items-start justify-between gap-2.5">
                  <p className="text-sm leading-relaxed text-slate-800">
                    <span className="mr-2 font-semibold text-sky-600 tabular-nums">
                      {item.id}.
                    </span>
                    <ClickableText
                      text={item.sentence}
                      idPrefix={`c1-fam-${item.id}`}
                      selectedId={selectedWordId}
                      onWordClick={onWordClick}
                    />
                  </p>
                  <AudioButton text={fullSentence} compact />
                </div>

                <div className="flex flex-wrap gap-2">
                  {item.options.map((opt) => {
                    const isSelected = chosen === opt;
                    let style =
                      'border-sky-200 bg-white text-slate-700 hover:border-sky-400 hover:bg-sky-50';
                    if (chosen) {
                      if (opt === item.correct) {
                        style =
                          'border-emerald-400 bg-emerald-50 text-emerald-800 font-semibold';
                      } else if (isSelected) {
                        style = 'border-rose-400 bg-rose-50 text-rose-800';
                      }
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setFamilyAnswers((prev) => ({
                            ...prev,
                            [item.id]: opt,
                          }))
                        }
                        className={`min-h-[34px] rounded-lg border px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${style}`}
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
                      className={
                        isCorrect ? 'text-emerald-800' : 'text-rose-800'
                      }
                    >
                      {item.explanationRu}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
