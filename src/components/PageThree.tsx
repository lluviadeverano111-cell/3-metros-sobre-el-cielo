import { CheckCircle2, ImageOff, RotateCcw, XCircle } from 'lucide-react';
import { useMemo, useState } from 'react';
import barcelonaTwilightImg from '../assets/images/barcelona_twilight_sky_1794591363244.jpg';
import { lookupWord } from '../data/dictionary';
import {
  GRAMMAR_POINTS,
  GRAMMAR_QUIZ,
  MATCHING_DEFINITIONS,
  MATCHING_WORDS,
  SENTENCE_BUILDERS,
  VISUAL_EXERCISES,
} from '../data/exercisesData';
import { AudioButton } from './AudioButton';
import { ClickableText, type ClickedWordPayload } from './ClickableText';
import { WordCard, type SelectedWord } from './WordCard';

function deterministicShuffle(tokens: readonly string[], seed: number): string[] {
  const copy = [...tokens];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = (i * 7 + seed * 3) % (i + 1);
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

export function PageThree() {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [failedVisuals, setFailedVisuals] = useState<Record<string, boolean>>(
    {}
  );
  const [selectedWord, setSelectedWord] = useState<SelectedWord | null>(null);

  // Exercise 1: Visual vocabulary
  const [visualAnswers, setVisualAnswers] = useState<Record<string, string>>(
    {}
  );

  // Exercise 2: Matching 10 words to definitions
  const [activeMatchWord, setActiveMatchWord] = useState<string | null>(null);
  const [wordPairs, setWordPairs] = useState<Record<string, string>>({});
  const [matchingChecked, setMatchingChecked] = useState(false);

  // Exercise 3: Sentence builder
  const shuffledBanks = useMemo(
    () =>
      SENTENCE_BUILDERS.map((item, idx) =>
        item.tokens.map((word, tokenIdx) => ({
          uid: `${item.id}-${tokenIdx}`,
          word,
          orderKey: deterministicShuffle(
            item.tokens.map((_, i) => String(i)),
            idx + 1
          ).indexOf(String(tokenIdx)),
        })).sort((a, b) => a.orderKey - b.orderKey)
      ),
    []
  );

  const [placedTokenIds, setPlacedTokenIds] = useState<
    Record<string, string[]>
  >({});
  const [sentenceChecked, setSentenceChecked] = useState<
    Record<string, boolean>
  >({});
  const [sentenceSolutionShown, setSentenceSolutionShown] = useState<
    Record<string, boolean>
  >({});

  // Exercise 4: B1 Grammar Quiz
  const [grammarAnswers, setGrammarAnswers] = useState<Record<number, string>>(
    {}
  );

  const handleWordClick = (payload: ClickedWordPayload) => {
    setSelectedWord((prev) =>
      prev?.id === payload.id
        ? null
        : {
            ...payload,
            entry: lookupWord(payload.rawWord),
            contextLabel: 'En el ejercicio',
          }
    );
  };

  // Matching handlers
  const handleDefinitionClick = (defId: string) => {
    if (!activeMatchWord) {
      // If clicking an already paired definition, unpair it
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
  const matchingCorrectCount = MATCHING_WORDS.reduce((acc, item) => {
    return wordPairs[item.word] === item.definitionId ? acc + 1 : acc;
  }, 0);

  // Sentence builder handlers
  const addSentenceToken = (sbId: string, uid: string) => {
    setPlacedTokenIds((prev) => {
      const current = prev[sbId] ?? [];
      if (current.includes(uid)) return prev;
      return { ...prev, [sbId]: [...current, uid] };
    });
    setSentenceChecked((prev) => ({ ...prev, [sbId]: false }));
  };

  const removeSentenceToken = (sbId: string, uid: string) => {
    setPlacedTokenIds((prev) => ({
      ...prev,
      [sbId]: (prev[sbId] ?? []).filter((id) => id !== uid),
    }));
    setSentenceChecked((prev) => ({ ...prev, [sbId]: false }));
  };

  const resetSentence = (sbId: string) => {
    setPlacedTokenIds((prev) => ({ ...prev, [sbId]: [] }));
    setSentenceChecked((prev) => ({ ...prev, [sbId]: false }));
    setSentenceSolutionShown((prev) => ({ ...prev, [sbId]: false }));
  };

  const selectedWordId = selectedWord?.id ?? null;

  return (
    <article className="w-full">
      <header className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#0b1324] via-[#131d33] to-[#291a12]">
        {!heroImgFailed && (
          <img
            src={barcelonaTwilightImg}
            alt="Cielo nocturno sobre Barcelona al anochecer"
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
            Vocabulario y gramática B1
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed tracking-[0.01em] text-slate-200/90 sm:text-base">
            Practica las palabras clave de la canción con imágenes, relaciones,
            construcción de oraciones y gramática de nivel B1. Pulsa cualquier
            palabra para ver su traducción.
          </p>
        </div>
      </header>

      <div className="mx-auto w-full max-w-5xl space-y-16 px-5 py-8 sm:px-10 sm:py-12">
        {/* 01. Visual vocabulary */}
        <section aria-labelledby="ex1-heading">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/10 pb-3">
            <div>
              <h2
                id="ex1-heading"
                className="font-display text-2xl font-medium tracking-tight text-[#f4f1ea]"
              >
                <span className="mr-2.5 text-amber-400/90 tabular-nums">
                  01.
                </span>
                Vocabulario en imágenes
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Observa cada imagen y elige la palabra correcta de la canción.
              </p>
            </div>
            {Object.keys(visualAnswers).length > 0 && (
              <button
                type="button"
                onClick={() => setVisualAnswers({})}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reiniciar
              </button>
            )}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {VISUAL_EXERCISES.map((item) => {
              const chosen = visualAnswers[item.id];
              const isCorrect = chosen === item.correctWord;

              return (
                <div
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#141a28]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#101829] via-[#172136] to-[#271b13]">
                    {!failedVisuals[item.id] ? (
                      <img
                        src={item.image}
                        alt={item.alt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedVisuals((prev) => ({
                            ...prev,
                            [item.id]: true,
                          }))
                        }
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-slate-400">
                        <ImageOff className="h-6 w-6" aria-hidden="true" />
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm leading-relaxed text-slate-200">
                        <ClickableText
                          text={item.clueSentence}
                          idPrefix={`vis-clue-${item.id}`}
                          selectedId={selectedWordId}
                          onWordClick={handleWordClick}
                        />
                      </p>
                      <AudioButton
                        text={item.clueSentence.replace(
                          '______',
                          item.correctWord
                        )}
                        compact
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {item.options.map((opt) => {
                        const isPicked = chosen === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              setVisualAnswers((prev) => ({
                                ...prev,
                                [item.id]: opt,
                              }))
                            }
                            aria-pressed={isPicked}
                            className={`min-h-[40px] rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              isPicked
                                ? 'border-amber-300 bg-amber-300 text-[#090c14]'
                                : 'border-white/15 bg-white/5 text-slate-200 hover:bg-white/10 hover:text-white'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {chosen && (
                      <div
                        className={`flex items-start gap-2 rounded-lg border px-3.5 py-2.5 text-xs leading-relaxed ${
                          isCorrect
                            ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200'
                            : 'border-rose-400/30 bg-rose-500/10 text-rose-200'
                        }`}
                      >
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
                            text={item.explanation}
                            idPrefix={`vis-exp-${item.id}`}
                            selectedId={selectedWordId}
                            onWordClick={handleWordClick}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 02. Matching 10 words */}
        <section
          aria-labelledby="ex2-heading"
          className="border-t border-white/15 pt-12"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/10 pb-3">
            <div>
              <h2
                id="ex2-heading"
                className="font-display text-2xl font-medium tracking-tight text-[#f4f1ea]"
              >
                <span className="mr-2.5 text-amber-400/90 tabular-nums">
                  02.
                </span>
                Relaciona cada palabra con su significado
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Selecciona una palabra a la izquierda y luego haz clic en su
                definición a la derecha.
              </p>
            </div>
            <span className="text-xs font-medium text-amber-300 tabular-nums">
              Emparejadas: {matchingCount} / {MATCHING_WORDS.length}
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[300px_1fr]">
            <div className="space-y-2">
              {MATCHING_WORDS.map((item, idx) => {
                const isActive = activeMatchWord === item.word;
                const pairedDefId = wordPairs[item.word];
                const isCorrect =
                  matchingChecked && pairedDefId === item.definitionId;
                const isWrong =
                  matchingChecked &&
                  pairedDefId !== undefined &&
                  pairedDefId !== item.definitionId;

                return (
                  <div
                    key={item.word}
                    className={`flex items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 transition-colors ${
                      isActive
                        ? 'border-amber-300 bg-amber-300/15'
                        : isCorrect
                          ? 'border-emerald-400/40 bg-emerald-500/10'
                          : isWrong
                            ? 'border-rose-400/40 bg-rose-500/10'
                            : pairedDefId
                              ? 'border-amber-400/30 bg-[#172033]'
                              : 'border-white/10 bg-[#141a28]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setActiveMatchWord((prev) =>
                          prev === item.word ? null : item.word
                        )
                      }
                      className="flex flex-1 items-center justify-between gap-2 text-left cursor-pointer"
                    >
                      <span className="text-sm font-medium text-[#f4f1ea]">
                        <span className="mr-2 text-xs text-amber-400/80 tabular-nums">
                          {idx + 1}.
                        </span>
                        {item.word}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        {pairedDefId ? 'Listo' : item.pos}
                      </span>
                    </button>
                    <AudioButton text={item.word} compact />
                  </div>
                );
              })}
            </div>

            <div className="space-y-2">
              {MATCHING_DEFINITIONS.map((def) => {
                const pairedWord = Object.entries(wordPairs).find(
                  ([, val]) => val === def.id
                )?.[0];
                const expectedWord = MATCHING_WORDS.find(
                  (w) => w.definitionId === def.id
                )?.word;
                const isCorrect =
                  matchingChecked && pairedWord === expectedWord;
                const isWrong =
                  matchingChecked &&
                  pairedWord !== undefined &&
                  pairedWord !== expectedWord;

                return (
                  <div
                    key={def.id}
                    onClick={() => handleDefinitionClick(def.id)}
                    className={`flex items-start justify-between gap-3 rounded-lg border px-4 py-3 text-sm leading-relaxed transition-colors ${
                      activeMatchWord
                        ? 'border-amber-400/35 bg-[#151d2e] cursor-pointer hover:border-amber-300'
                        : isCorrect
                          ? 'border-emerald-400/40 bg-emerald-500/10'
                          : isWrong
                            ? 'border-rose-400/40 bg-rose-500/10'
                            : 'border-white/10 bg-[#141a28] cursor-pointer hover:border-white/20'
                    }`}
                  >
                    <div
                      className="flex-1 text-slate-200"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {pairedWord && (
                        <button
                          type="button"
                          onClick={() => handleDefinitionClick(def.id)}
                          className="mr-2 inline-flex items-center rounded bg-amber-300 px-2 py-0.5 text-xs font-semibold text-[#090c14] cursor-pointer"
                        >
                          {pairedWord} ×
                        </button>
                      )}
                      <ClickableText
                        text={def.text}
                        idPrefix={`match-def-${def.id}`}
                        selectedId={selectedWordId}
                        onWordClick={handleWordClick}
                      />
                    </div>
                    <div onClick={(e) => e.stopPropagation()}>
                      <AudioButton text={def.text} compact />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                disabled={matchingCount === 0}
                onClick={() => setMatchingChecked(true)}
                className="min-h-[40px] rounded-lg bg-amber-300 px-4 py-2 text-xs font-medium text-[#090c14] transition-colors hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Comprobar parejas
              </button>
              {matchingCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setWordPairs({});
                    setActiveMatchWord(null);
                    setMatchingChecked(false);
                  }}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reiniciar
                </button>
              )}
            </div>

            {matchingChecked && (
              <span className="text-sm font-medium text-amber-300 tabular-nums">
                Resultado: {matchingCorrectCount} / {MATCHING_WORDS.length}
              </span>
            )}
          </div>
        </section>

        {/* 03. Sentence builder */}
        <section
          aria-labelledby="ex3-heading"
          className="border-t border-white/15 pt-12"
        >
          <div className="border-b border-white/10 pb-3">
            <h2
              id="ex3-heading"
              className="font-display text-2xl font-medium tracking-tight text-[#f4f1ea]"
            >
              <span className="mr-2.5 text-amber-400/90 tabular-nums">
                03.
              </span>
              Construye las oraciones
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Pulsa las palabras en orden para formar una oración correcta en
              español.
            </p>
          </div>

          <div className="mt-6 space-y-6">
            {SENTENCE_BUILDERS.map((item, idx) => {
              const bank = shuffledBanks[idx];
              const placedIds = placedTokenIds[item.id] ?? [];
              const placedTokens = placedIds
                .map((uid) => bank.find((b) => b.uid === uid))
                .filter((t): t is NonNullable<typeof t> => Boolean(t));
              const builtSentence = placedTokens.map((t) => t.word).join(' ');
              const isChecked = Boolean(sentenceChecked[item.id]);
              const isCorrect =
                isChecked && builtSentence === item.correctSentence;
              const isSolutionShown = Boolean(sentenceSolutionShown[item.id]);

              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-white/10 bg-[#141a28] p-5 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm font-medium text-slate-100">
                      <span className="mr-2 text-amber-400/80 tabular-nums">
                        0{idx + 1}.
                      </span>
                      <ClickableText
                        text={item.prompt}
                        idPrefix={`sb-prompt-${item.id}`}
                        selectedId={selectedWordId}
                        onWordClick={handleWordClick}
                      />
                    </p>
                    <span className="text-xs text-amber-300/80">
                      {item.hintWord}
                    </span>
                  </div>

                  {/* Answer tray */}
                  <div className="min-h-[52px] flex flex-wrap items-center gap-2 rounded-lg border border-dashed border-white/20 bg-[#0c1019] p-3">
                    {placedTokens.length === 0 ? (
                      <span className="text-xs text-slate-500">
                        Pulsa las palabras de abajo para construir la oración...
                      </span>
                    ) : (
                      placedTokens.map((tok) => (
                        <button
                          key={tok.uid}
                          type="button"
                          onClick={() => removeSentenceToken(item.id, tok.uid)}
                          className="rounded-md bg-amber-300 px-3 py-1.5 text-sm font-medium text-[#090c14] transition-colors hover:bg-amber-200 cursor-pointer"
                        >
                          {tok.word}
                        </button>
                      ))
                    )}
                  </div>

                  {/* Word bank */}
                  <div className="flex flex-wrap gap-2">
                    {bank.map((tok) => {
                      const isUsed = placedIds.includes(tok.uid);
                      return (
                        <button
                          key={tok.uid}
                          type="button"
                          disabled={isUsed}
                          onClick={() => addSentenceToken(item.id, tok.uid)}
                          className={`min-h-[38px] rounded-md border px-3 py-1.5 text-sm transition-colors cursor-pointer ${
                            isUsed
                              ? 'border-white/5 bg-white/5 text-slate-600 cursor-not-allowed'
                              : 'border-white/15 bg-white/5 text-slate-200 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          {tok.word}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={placedTokens.length === 0}
                        onClick={() =>
                          setSentenceChecked((prev) => ({
                            ...prev,
                            [item.id]: true,
                          }))
                        }
                        className="min-h-[38px] rounded-lg bg-amber-300 px-3.5 py-1.5 text-xs font-medium text-[#090c14] transition-colors hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Comprobar
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setSentenceSolutionShown((prev) => ({
                            ...prev,
                            [item.id]: !prev[item.id],
                          }))
                        }
                        className="min-h-[38px] rounded-lg border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {isSolutionShown ? 'Ocultar solución' : 'Ver solución'}
                      </button>
                      {placedTokens.length > 0 && (
                        <button
                          type="button"
                          onClick={() => resetSentence(item.id)}
                          className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <RotateCcw
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          Reiniciar
                        </button>
                      )}
                    </div>

                    <AudioButton text={item.correctSentence} compact />
                  </div>

                  {isChecked && (
                    <div
                      className={`flex items-center gap-2 rounded-lg border px-3.5 py-2.5 text-xs font-medium ${
                        isCorrect
                          ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200'
                          : 'border-rose-400/30 bg-rose-500/10 text-rose-200'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-emerald-400"
                            aria-hidden="true"
                          />
                          <span>¡Correcto! Oración bien formada.</span>
                        </>
                      ) : (
                        <>
                          <XCircle
                            className="h-4 w-4 shrink-0 text-rose-400"
                            aria-hidden="true"
                          />
                          <span>
                            El orden todavía no coincide. Inténtalo de nuevo.
                          </span>
                        </>
                      )}
                    </div>
                  )}

                  {isSolutionShown && (
                    <p className="rounded-lg border border-white/10 bg-[#0c1019] px-3.5 py-2.5 text-sm text-amber-200">
                      <ClickableText
                        text={item.correctSentence}
                        idPrefix={`sb-sol-${item.id}`}
                        selectedId={selectedWordId}
                        onWordClick={handleWordClick}
                      />
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* 04. B1 Grammar Explanations + Quiz */}
        <section
          aria-labelledby="ex4-heading"
          className="border-t border-white/15 pt-12"
        >
          <div className="border-b border-white/10 pb-3">
            <h2
              id="ex4-heading"
              className="font-display text-2xl font-medium tracking-tight text-[#f4f1ea]"
            >
              <span className="mr-2.5 text-amber-400/90 tabular-nums">
                04.
              </span>
              Gramática de nivel B1
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Explicaciones gramaticales de nivel B1 a partir del vocabulario de
              la canción.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {GRAMMAR_POINTS.map((gp) => (
              <div
                key={gp.id}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#141a28] p-5 space-y-4"
              >
                <div className="space-y-3">
                  <h3 className="text-base font-semibold tracking-tight text-amber-200">
                    {gp.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-slate-300">
                    {gp.summary}
                  </p>
                </div>

                <div className="flex items-start justify-between gap-3 rounded-lg border border-white/10 bg-[#0d121c] px-3.5 py-2.5 text-sm text-[#f4f1ea]">
                  <div>
                    <span className="mr-1.5 text-xs text-amber-300/90">
                      Ejemplo:
                    </span>
                    <ClickableText
                      text={gp.example}
                      idPrefix={`gp-ex-${gp.id}`}
                      selectedId={selectedWordId}
                      onWordClick={handleWordClick}
                    />
                  </div>
                  <AudioButton text={gp.example} compact />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-white/10 bg-[#141a28] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-3.5">
              <h3 className="font-display text-xl font-medium text-[#f4f1ea]">
                Práctica de gramática B1
              </h3>
              {Object.keys(grammarAnswers).length > 0 && (
                <button
                  type="button"
                  onClick={() => setGrammarAnswers({})}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reiniciar
                </button>
              )}
            </div>

            <div className="divide-y divide-white/10">
              {GRAMMAR_QUIZ.map((q) => {
                const chosen = grammarAnswers[q.id];
                const isCorrect = chosen === q.correctOption;

                return (
                  <div key={q.id} className="py-5 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <p className="flex-1 text-sm leading-relaxed text-slate-100 sm:text-base">
                        <span className="mr-2 font-medium text-amber-400/80 tabular-nums">
                          0{q.id}.
                        </span>
                        <ClickableText
                          text={q.sentence}
                          idPrefix={`gq-s-${q.id}`}
                          selectedId={selectedWordId}
                          onWordClick={handleWordClick}
                        />
                      </p>
                      <AudioButton
                        text={q.sentence.replace('______', q.correctOption)}
                        compact
                      />
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {q.options.map((opt) => {
                        const isPicked = chosen === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              setGrammarAnswers((prev) => ({
                                ...prev,
                                [q.id]: opt,
                              }))
                            }
                            aria-pressed={isPicked}
                            className={`min-h-[38px] rounded-lg border px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              isPicked
                                ? 'border-amber-300 bg-amber-300 text-[#090c14]'
                                : 'border-white/15 bg-white/5 text-slate-200 hover:bg-white/10 hover:text-white'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {chosen && (
                      <div
                        className={`flex items-start gap-2 rounded-lg border px-3.5 py-2.5 text-xs leading-relaxed sm:text-sm ${
                          isCorrect
                            ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200'
                            : 'border-rose-400/30 bg-rose-500/10 text-rose-200'
                        }`}
                      >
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
                          <span>{q.explanation}</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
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
