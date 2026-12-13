import { useSurfaceTheme } from '../context/ThemeContext';

export interface ClickedWordPayload {
  id: string;
  rawWord: string;
  cleanWord: string;
  line: string;
  wordIndexInLine: number;
  anchorEl: HTMLElement;
}

interface ClickableTextProps {
  text: string;
  idPrefix: string;
  selectedId: string | null;
  onWordClick: (payload: ClickedWordPayload) => void;
  className?: string;
}

function splitWordPunctuation(raw: string): {
  leadingPunct: string;
  core: string;
  trailingPunct: string;
} {
  const leadingMatch = raw.match(/^[¿¡«"'(\[—–.\u2026-]+/);
  const trailingMatch = raw.match(/[.,!?;:»"')\]—–\u2026-]+$/);
  const leadingPunct = leadingMatch ? leadingMatch[0] : '';
  const trailingPunct = trailingMatch ? trailingMatch[0] : '';
  if (leadingPunct.length + trailingPunct.length >= raw.length) {
    return { leadingPunct: raw, core: '', trailingPunct: '' };
  }
  const core = raw.slice(
    leadingPunct.length,
    raw.length - trailingPunct.length
  );
  return { leadingPunct, core, trailingPunct };
}

export function ClickableText({
  text,
  idPrefix,
  selectedId,
  onWordClick,
  className = '',
}: ClickableTextProps) {
  const isSky = useSurfaceTheme() === 'sky';
  const tokens = text.split(' ');

  return (
    <span className={className}>
      {tokens.map((rawWord, idx) => {
        const { leadingPunct, core, trailingPunct } =
          splitWordPunctuation(rawWord);
        const tokenId = `${idPrefix}-${idx}`;
        const isSelected = selectedId === tokenId;
        const isClickable = core.length > 0 && /[a-záéíóúüñA-ZÁÉÍÓÚÜÑ]/.test(core);

        const tokenStyle = isSky
          ? isSelected
            ? 'bg-sky-100 font-medium text-sky-900 ring-1 ring-sky-400/80 focus-visible:outline-sky-500'
            : 'hover:bg-sky-100/80 hover:text-sky-900 focus-visible:outline-sky-500'
          : isSelected
            ? 'bg-amber-400/20 font-medium text-amber-200 ring-1 ring-amber-400/70 focus-visible:outline-amber-400'
            : 'hover:bg-white/10 hover:text-amber-200 focus-visible:outline-amber-400';

        return (
          <span key={tokenId}>
            {idx > 0 ? ' ' : ''}
            {leadingPunct}
            {isClickable ? (
              <button
                type="button"
                data-word-token="true"
                onClick={(e) =>
                  onWordClick({
                    id: tokenId,
                    rawWord,
                    cleanWord: core,
                    line: text,
                    wordIndexInLine: idx,
                    anchorEl: e.currentTarget,
                  })
                }
                aria-pressed={isSelected}
                className={`inline rounded px-0.5 py-0.2 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 cursor-pointer ${tokenStyle}`}
              >
                {core}
              </button>
            ) : (
              core
            )}
            {trailingPunct}
          </span>
        );
      })}
    </span>
  );
}
