import { ChevronDown, ChevronUp, Film } from 'lucide-react';
import { useState } from 'react';
import barcelonaViaductImg from '../assets/images/barcelona_viaduct_night_1794591363277.jpg';
import { lookupWord } from '../data/dictionary';
import { PAGE_SIX_QUESTIONS } from '../data/pageSixData';
import { AudioButton } from './AudioButton';
import { ClickableText, type ClickedWordPayload } from './ClickableText';
import { WordCard, type SelectedWord } from './WordCard';

export function PageSix() {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [failedFrames, setFailedFrames] = useState<Record<number, boolean>>({});
  const [selectedWord, setSelectedWord] = useState<SelectedWord | null>(null);
  const [drafts, setDrafts] = useState<Record<number, string>>({});
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});

  const handleWordClick = (payload: ClickedWordPayload) => {
    setSelectedWord((prev) =>
      prev?.id === payload.id
        ? null
        : {
            ...payload,
            entry: lookupWord(payload.rawWord),
            contextLabel: 'En la pregunta',
          }
    );
  };

  const insertStarter = (questionId: number, starter: string) => {
    setDrafts((prev) => {
      const current = (prev[questionId] ?? '').trimEnd();
      if (!current) return { ...prev, [questionId]: `${starter} ` };
      return { ...prev, [questionId]: `${current}\n${starter} ` };
    });
  };

  const toggleReveal = (questionId: number) => {
    setRevealed((prev) => ({ ...prev, [questionId]: !prev[questionId] }));
  };

  const selectedWordId = selectedWord?.id ?? null;

  return (
    <article className="w-full">
      <header className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#0b1324] via-[#131d33] to-[#2a1b11]">
        {!heroImgFailed && (
          <img
            src={barcelonaViaductImg}
            alt="Escenario nocturno de Barcelona"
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
            Preguntas sobre las escenas
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed tracking-[0.01em] text-slate-200/90 sm:text-base">
            <ClickableText
              text="Observa cada fotograma de las escenas anteriores, responde en español y pulsa cualquier palabra si necesitas ver su traducción."
              idPrefix="p6-sub"
              selectedId={selectedWordId}
              onWordClick={handleWordClick}
            />
          </p>
        </div>
      </header>

      <div className="mx-auto w-full max-w-5xl px-5 py-8 sm:px-10 sm:py-12">
        <section
          aria-label="Preguntas con fotogramas"
          className="space-y-10"
        >
          {PAGE_SIX_QUESTIONS.map((item) => {
            const isShown = Boolean(revealed[item.id]);

            return (
              <div
                key={item.id}
                className="border-b border-white/10 pb-10 last:border-b-0 last:pb-0"
              >
                <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-8">
                  <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0b0f18]">
                    {!failedFrames[item.id] ? (
                      <img
                        src={item.image}
                        alt={item.alt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedFrames((prev) => ({
                            ...prev,
                            [item.id]: true,
                          }))
                        }
                        className="aspect-[21/9] w-full object-cover lg:aspect-video"
                      />
                    ) : (
                      <div className="flex aspect-video w-full items-center justify-center bg-gradient-to-br from-[#131d33] to-[#0b0f18] text-amber-300/70">
                        <Film className="h-6 w-6" aria-hidden="true" />
                      </div>
                    )}
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <h2 className="font-display flex-1 text-xl font-medium tracking-tight text-[#f4f1ea] sm:text-2xl">
                        <span className="mr-2.5 text-amber-400/90 tabular-nums">
                          {item.number}.
                        </span>
                        <ClickableText
                          text={item.question}
                          idPrefix={`p6-q-${item.id}`}
                          selectedId={selectedWordId}
                          onWordClick={handleWordClick}
                        />
                      </h2>
                      <AudioButton text={item.question} compact />
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {item.starters.map((starter) => (
                        <button
                          key={starter}
                          type="button"
                          onClick={() => insertStarter(item.id, starter)}
                          className="min-h-[34px] rounded-md border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-amber-200 transition-colors hover:bg-white/10 cursor-pointer"
                        >
                          + {starter}
                        </button>
                      ))}
                    </div>

                    <textarea
                      rows={3}
                      value={drafts[item.id] ?? ''}
                      onChange={(e) =>
                        setDrafts((prev) => ({
                          ...prev,
                          [item.id]: e.target.value,
                        }))
                      }
                      placeholder="Escribe tu respuesta en español..."
                      className="w-full rounded-xl border border-white/15 bg-[#0b0f18] px-4 py-3 text-sm leading-relaxed text-[#f4f1ea] placeholder:text-slate-500 focus:border-amber-300/70 focus:outline-none sm:text-base"
                    />

                    <div>
                      <button
                        type="button"
                        onClick={() => toggleReveal(item.id)}
                        aria-expanded={isShown}
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-amber-200 transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>
                          {isShown ? 'Ocultar ejemplo' : 'Ver ejemplo de respuesta'}
                        </span>
                        {isShown ? (
                          <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <ChevronDown
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        )}
                      </button>

                      {isShown && (
                        <div className="animate-page-enter mt-3 flex items-start justify-between gap-3 rounded-xl border border-white/10 bg-[#141a28] px-4 py-3 text-sm leading-relaxed text-slate-300">
                          <p>
                            <ClickableText
                              text={item.modelAnswer}
                              idPrefix={`p6-ans-${item.id}`}
                              selectedId={selectedWordId}
                              onWordClick={handleWordClick}
                            />
                          </p>
                          <AudioButton text={item.modelAnswer} compact />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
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
