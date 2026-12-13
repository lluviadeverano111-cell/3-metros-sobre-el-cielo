import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useSurfaceTheme } from '../context/ThemeContext';
import type { WordEntry } from '../data/dictionary';
import { AudioButton } from './AudioButton';

export interface SelectedWord {
  id: string;
  rawWord: string;
  cleanWord: string;
  line: string;
  wordIndexInLine: number;
  entry: WordEntry;
  contextLabel?: string;
  anchorEl: HTMLElement | null;
}

interface WordCardProps {
  selected: SelectedWord;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
}

const VIEWPORT_MARGIN = 12;
const ANCHOR_GAP = 10;

export function WordCard({
  selected,
  onClose,
  onPrev,
  onNext,
  hasPrev = false,
  hasNext = false,
}: WordCardProps) {
  const isSky = useSurfaceTheme() === 'sky';
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const arrowRef = useRef<HTMLSpanElement | null>(null);

  const lineTokens = selected.line.split(' ');
  const showNav = Boolean(onPrev || onNext);

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    const arrow = arrowRef.current;
    const anchor = selected.anchorEl;
    if (!wrapper) return;

    const updatePosition = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const cardWidth =
        wrapper.offsetWidth || Math.min(340, vw - VIEWPORT_MARGIN * 2);
      const cardHeight = wrapper.offsetHeight || 300;

      if (!anchor || !document.body.contains(anchor)) {
        const fallbackLeft = Math.max(
          VIEWPORT_MARGIN,
          (vw - cardWidth) / 2
        );
        const fallbackTop = Math.max(
          VIEWPORT_MARGIN,
          vh - cardHeight - VIEWPORT_MARGIN
        );
        wrapper.style.left = `${Math.round(fallbackLeft)}px`;
        wrapper.style.top = `${Math.round(fallbackTop)}px`;
        wrapper.style.visibility = 'visible';
        if (arrow) {
          arrow.style.display = 'none';
        }
        return;
      }

      const rect = anchor.getBoundingClientRect();
      const wordCenterX = rect.left + rect.width / 2;

      // Center horizontally on the word, clamped safely inside viewport
      const rawLeft = wordCenterX - cardWidth / 2;
      const left = Math.min(
        Math.max(rawLeft, VIEWPORT_MARGIN),
        Math.max(VIEWPORT_MARGIN, vw - cardWidth - VIEWPORT_MARGIN)
      );

      // Prefer below the word; flip above if not enough space below and more room above
      const spaceBelow = vh - rect.bottom - VIEWPORT_MARGIN;
      const spaceAbove = rect.top - VIEWPORT_MARGIN;
      let placement: 'bottom' | 'top' = 'bottom';
      let top = rect.bottom + ANCHOR_GAP;

      if (spaceBelow < cardHeight + ANCHOR_GAP && spaceAbove > spaceBelow) {
        placement = 'top';
        top = rect.top - cardHeight - ANCHOR_GAP;
      }

      // Clamp vertically so card is always visible on screen
      const maxTop = Math.max(VIEWPORT_MARGIN, vh - cardHeight - VIEWPORT_MARGIN);
      const clampedTop = Math.min(Math.max(top, VIEWPORT_MARGIN), maxTop);

      wrapper.style.left = `${Math.round(left)}px`;
      wrapper.style.top = `${Math.round(clampedTop)}px`;
      wrapper.style.visibility = 'visible';

      if (arrow) {
        const arrowX = Math.min(
          Math.max(wordCenterX - left - 6, 16),
          cardWidth - 28
        );
        const isVisiblyAligned =
          rect.bottom >= 0 && rect.top <= vh && Math.abs(clampedTop - top) < 24;

        if (!isVisiblyAligned) {
          arrow.style.display = 'none';
        } else {
          arrow.style.display = 'block';
          arrow.style.left = `${Math.round(arrowX)}px`;
          if (placement === 'bottom') {
            arrow.style.top = '-6px';
            arrow.style.bottom = '';
            arrow.dataset.placement = 'bottom';
          } else {
            arrow.style.top = '';
            arrow.style.bottom = '-6px';
            arrow.dataset.placement = 'top';
          }
        }
      }
    };

    updatePosition();

    const rafId = window.requestAnimationFrame(updatePosition);
    window.addEventListener('scroll', updatePosition, true);
    window.addEventListener('resize', updatePosition);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updatePosition, true);
      window.removeEventListener('resize', updatePosition);
    };
  }, [selected.id, selected.anchorEl]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const handlePointerDown = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (wrapperRef.current?.contains(target)) return;
      if (target.closest('[data-word-token="true"]')) return;
      onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [onClose]);

  const cardNode = (
    <div
      ref={wrapperRef}
      className="fixed z-50 w-[min(340px,calc(100vw-24px))] invisible"
    >
      <span
        ref={arrowRef}
        aria-hidden="true"
        className={`pointer-events-none absolute z-10 h-3 w-3 rotate-45 ${
          isSky
            ? 'bg-white data-[placement=bottom]:border-l data-[placement=bottom]:border-t data-[placement=bottom]:border-sky-200 data-[placement=top]:border-b data-[placement=top]:border-r data-[placement=top]:border-sky-200'
            : 'bg-[#151c2c] data-[placement=bottom]:border-l data-[placement=bottom]:border-t data-[placement=bottom]:border-amber-300/35 data-[placement=top]:border-b data-[placement=top]:border-r data-[placement=top]:border-amber-300/35'
        }`}
      />

      <aside
        key={selected.id}
        role="dialog"
        aria-label={`Tarjeta de vocabulario: ${selected.cleanWord}`}
        className={`animate-card-pop max-h-[min(460px,calc(100vh-24px))] overflow-y-auto rounded-2xl border p-4 sm:p-5 ${
          isSky
            ? 'border-sky-200 bg-white text-slate-800 shadow-[0_18px_48px_rgba(30,80,140,0.18)]'
            : 'border-amber-300/35 bg-[#151c2c] text-[#f4f1ea] shadow-[0_18px_50px_rgba(0,0,0,0.65)]'
        }`}
      >
        <div
          className={`flex items-center justify-between gap-3 border-b pb-3 ${
            isSky ? 'border-sky-100' : 'border-white/10'
          }`}
        >
          <span
            className={`text-xs font-medium tracking-wide ${
              isSky ? 'text-sky-700' : 'text-slate-400'
            }`}
          >
            Vocabulario
          </span>
          <div className="flex items-center gap-1.5">
            <AudioButton text={selected.cleanWord} compact />
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar tarjeta"
              className={`inline-flex h-8 w-8 items-center justify-center rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 cursor-pointer ${
                isSky
                  ? 'text-slate-500 hover:bg-sky-50 hover:text-slate-900 focus-visible:outline-sky-500'
                  : 'text-slate-400 hover:bg-white/10 hover:text-[#f4f1ea] focus-visible:outline-amber-400'
              }`}
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-3.5 space-y-3">
          <div>
            <p className={`text-xs ${isSky ? 'text-slate-500' : 'text-slate-400'}`}>
              Palabra
            </p>
            <p
              className={`font-display mt-0.5 text-2xl font-semibold tracking-tight ${
                isSky ? 'text-slate-900' : 'text-[#f4f1ea]'
              }`}
            >
              {selected.cleanWord}
            </p>
            <p
              className={`mt-1 text-xs tracking-[0.01em] ${
                isSky ? 'text-slate-500' : 'text-slate-400'
              }`}
            >
              {selected.entry.pos}
            </p>
          </div>

          <div
            className={`border-t pt-3 ${
              isSky ? 'border-sky-100' : 'border-white/10'
            }`}
          >
            <p className={`text-xs ${isSky ? 'text-slate-500' : 'text-slate-400'}`}>
              Traducción
            </p>
            <p
              className={`mt-0.5 text-base font-semibold leading-snug ${
                isSky ? 'text-sky-700' : 'text-amber-300'
              }`}
            >
              {selected.entry.translation}
            </p>
          </div>

          <div
            className={`border-t pt-3 ${
              isSky ? 'border-sky-100' : 'border-white/10'
            }`}
          >
            <p className={`text-xs ${isSky ? 'text-slate-500' : 'text-slate-400'}`}>
              Forma inicial
            </p>
            <p
              className={`mt-0.5 text-sm leading-snug ${
                isSky ? 'text-slate-700' : 'text-slate-200'
              }`}
            >
              <span
                className={`font-semibold ${
                  isSky ? 'text-slate-900' : 'text-[#f4f1ea]'
                }`}
              >
                {selected.entry.lemma}
              </span>
              <span className="mx-1.5 text-slate-400" aria-hidden="true">
                —
              </span>
              <span className={isSky ? 'text-amber-700' : 'text-amber-200/90'}>
                {selected.entry.lemmaTranslation}
              </span>
            </p>
          </div>

          <div
            className={`border-t pt-3 ${
              isSky ? 'border-sky-100' : 'border-white/10'
            }`}
          >
            <p className={`text-xs ${isSky ? 'text-slate-500' : 'text-slate-400'}`}>
              {selected.contextLabel ?? 'En el texto'}
            </p>
            <p
              className={`mt-1 text-sm leading-relaxed tracking-[0.01em] ${
                isSky ? 'text-slate-600' : 'text-slate-300'
              }`}
            >
              {lineTokens.map((token, idx) => (
                <span key={idx}>
                  {idx > 0 ? ' ' : ''}
                  <span
                    className={
                      idx === selected.wordIndexInLine
                        ? isSky
                          ? 'rounded bg-sky-100 px-1.5 py-0.5 font-medium text-sky-900 ring-1 ring-sky-300'
                          : 'rounded bg-amber-400/20 px-1.5 py-0.5 font-medium text-amber-200 ring-1 ring-amber-400/40'
                        : undefined
                    }
                  >
                    {token}
                  </span>
                </span>
              ))}
            </p>
          </div>
        </div>

        {showNav && (
          <div
            className={`mt-4 flex items-center justify-between gap-2 border-t pt-3.5 ${
              isSky ? 'border-sky-100' : 'border-white/10'
            }`}
          >
            <button
              type="button"
              onClick={onPrev}
              disabled={!hasPrev}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-35 whitespace-nowrap shrink-0 cursor-pointer ${
                isSky
                  ? 'border-sky-200 bg-sky-50 text-sky-800 hover:bg-sky-100'
                  : 'border-white/15 bg-white/5 text-slate-200 hover:bg-white/10 hover:text-white'
              }`}
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Anterior
            </button>
            <button
              type="button"
              onClick={onNext}
              disabled={!hasNext}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-35 whitespace-nowrap shrink-0 cursor-pointer ${
                isSky
                  ? 'border-sky-200 bg-sky-50 text-sky-800 hover:bg-sky-100'
                  : 'border-white/15 bg-white/5 text-slate-200 hover:bg-white/10 hover:text-white'
              }`}
            >
              Siguiente
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );

  return createPortal(cardNode, document.body);
}
