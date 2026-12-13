import { useMemo, useRef, useState } from 'react';
import barcelonaTwilightImg from '../assets/images/barcelona_twilight_sky_1794591363244.jpg';
import {
  SONG_STANZAS,
  YOUTUBE_VIDEO_ID,
  lookupWord,
  normalizeWord,
} from '../data/songData';
import { WordCard, type SelectedWord } from './WordCard';

interface WordToken {
  id: string;
  flatIndex: number;
  rawWord: string;
  cleanWord: string;
  leadingPunct: string;
  trailingPunct: string;
  line: string;
  wordIndexInLine: number;
  stanzaIndex: number;
  lineIndex: number;
}

function splitPunctuation(raw: string): {
  leadingPunct: string;
  core: string;
  trailingPunct: string;
} {
  const leadingMatch = raw.match(/^[¿¡«"'(]+/);
  const trailingMatch = raw.match(/[.,!?;:»"')]+$/);
  const leadingPunct = leadingMatch ? leadingMatch[0] : '';
  const trailingPunct = trailingMatch ? trailingMatch[0] : '';
  const core = raw.slice(
    leadingPunct.length,
    raw.length - trailingPunct.length
  );
  return { leadingPunct, core, trailingPunct };
}

export function PageOne() {
  const { stanzas, flatTokens } = useMemo(() => {
    const tokensList: WordToken[] = [];
    const mappedStanzas = SONG_STANZAS.map((stanza, stanzaIndex) =>
      stanza.map((line, lineIndex) => {
        const words = line.split(' ');
        return words.map((rawWord, wordIndexInLine) => {
          const { leadingPunct, core, trailingPunct } =
            splitPunctuation(rawWord);
          const id = `${stanzaIndex}-${lineIndex}-${wordIndexInLine}`;
          const token: WordToken = {
            id,
            flatIndex: tokensList.length,
            rawWord,
            cleanWord: core || normalizeWord(rawWord),
            leadingPunct,
            trailingPunct,
            line,
            wordIndexInLine,
            stanzaIndex,
            lineIndex,
          };
          tokensList.push(token);
          return token;
        });
      })
    );
    return { stanzas: mappedStanzas, flatTokens: tokensList };
  }, []);

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const wordRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const selectAdjacent = (delta: -1 | 1) => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      const next = prev + delta;
      if (next < 0 || next >= flatTokens.length) return prev;
      wordRefs.current[next]?.scrollIntoView({
        block: 'nearest',
        behavior: 'smooth',
      });
      return next;
    });
  };

  const selectedToken =
    selectedIndex !== null ? flatTokens[selectedIndex] ?? null : null;

  const selectedWord: SelectedWord | null = selectedToken
    ? {
        id: selectedToken.id,
        rawWord: selectedToken.rawWord,
        cleanWord: selectedToken.cleanWord,
        line: selectedToken.line,
        wordIndexInLine: selectedToken.wordIndexInLine,
        entry: lookupWord(selectedToken.rawWord),
        contextLabel: 'En el verso',
        anchorEl:
          selectedIndex !== null ? wordRefs.current[selectedIndex] ?? null : null,
      }
    : null;

  return (
    <article className="w-full">
      <header className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#0b1324] via-[#131d33] to-[#291a12]">
        {!heroImgFailed && (
          <img
            src={barcelonaTwilightImg}
            alt="Panorámica nocturna de Barcelona al atardecer"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="absolute inset-0 h-full w-full object-cover object-center opacity-60"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0f1420] via-[#0f1420]/70 to-[#080b12]/45"
        />

        <div className="relative mx-auto w-full max-w-5xl px-5 pb-10 pt-20 sm:px-10 sm:pb-12 sm:pt-28">
          <h1 className="font-display text-balance text-3xl font-semibold tracking-tight text-[#f8f5ee] drop-shadow-sm sm:text-5xl">
            Tres metros sobre el cielo
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed tracking-[0.01em] text-slate-200/90 sm:text-base">
            Aprende español con la música de la película. Pulsa cualquier palabra
            de la letra para ver su traducción.
          </p>
        </div>
      </header>

      <div className="mx-auto w-full max-w-5xl px-5 py-8 sm:px-10 sm:py-10">
        <section aria-label="Vídeo">
          <div className="overflow-hidden rounded-xl border border-white/15 bg-black shadow-[0_12px_36px_rgba(0,0,0,0.45)]">
            <div className="aspect-video w-full">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}?rel=0`}
                title="Tres metros sobre el cielo — Vídeo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>
        </section>

        <section aria-labelledby="lyrics-heading" className="mt-12">
          <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-3">
            <h2
              id="lyrics-heading"
              className="font-display text-2xl font-medium tracking-tight text-[#f4f1ea]"
            >
              Letra de la canción
            </h2>
            <span className="text-xs text-amber-300/90">
              Haz clic en una palabra
            </span>
          </div>

          <div className="mt-8 max-w-2xl space-y-7 pb-10">
            {stanzas.map((stanza, sIdx) => (
              <div key={sIdx} className="space-y-1.5">
                {stanza.map((lineTokens, lIdx) => (
                  <p
                    key={lIdx}
                    className="text-lg leading-relaxed tracking-[0.01em] text-slate-200 sm:text-xl sm:leading-relaxed"
                  >
                    {lineTokens.map((token, wIdx) => {
                      const isSelected = selectedIndex === token.flatIndex;
                      return (
                        <span key={token.id}>
                          {wIdx > 0 ? ' ' : ''}
                          {token.leadingPunct}
                          <button
                            ref={(el) => {
                              wordRefs.current[token.flatIndex] = el;
                            }}
                            type="button"
                            data-word-token="true"
                            onClick={() =>
                              setSelectedIndex((prev) =>
                                prev === token.flatIndex ? null : token.flatIndex
                              )
                            }
                            aria-pressed={isSelected}
                            className={`inline rounded px-1 py-0.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 cursor-pointer ${
                              isSelected
                                ? 'bg-amber-400/20 font-medium text-amber-200 ring-1 ring-amber-400/70'
                                : 'hover:bg-white/10 hover:text-amber-200'
                            }`}
                          >
                            {token.cleanWord}
                          </button>
                          {token.trailingPunct}
                        </span>
                      );
                    })}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </section>
      </div>

      {selectedWord && (
        <WordCard
          selected={selectedWord}
          onClose={() => setSelectedIndex(null)}
          onPrev={() => selectAdjacent(-1)}
          onNext={() => selectAdjacent(1)}
          hasPrev={selectedIndex !== null && selectedIndex > 0}
          hasNext={
            selectedIndex !== null && selectedIndex < flatTokens.length - 1
          }
        />
      )}
    </article>
  );
}
