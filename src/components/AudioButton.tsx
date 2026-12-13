import { Loader2, Pause, Play, Volume2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSurfaceTheme } from '../context/ThemeContext';
import {
  subscribeTtsState,
  toggleTtsAudio,
  type TtsPlaybackState,
} from '../utils/ttsPlayer';

interface AudioButtonProps {
  text: string;
  label?: string;
  compact?: boolean;
  className?: string;
}

export function AudioButton({
  text,
  label = 'Escuchar',
  compact = false,
  className = '',
}: AudioButtonProps) {
  const theme = useSurfaceTheme();
  const isSky = theme === 'sky';
  const [ttsState, setTtsState] = useState<TtsPlaybackState>({
    activeText: null,
    status: 'idle',
    error: null,
  });

  useEffect(() => subscribeTtsState(setTtsState), []);

  const normalized = text.trim();
  const isThisText = ttsState.activeText === normalized;
  const isLoading = isThisText && ttsState.status === 'loading';
  const isPlaying = isThisText && ttsState.status === 'playing';
  const isPaused = isThisText && ttsState.status === 'paused';

  const buttonText = isLoading
    ? 'Cargando...'
    : isPlaying
      ? 'Pausar'
      : isPaused
        ? 'Reanudar'
        : label;

  const stateClass = isSky
    ? isPlaying || isLoading
      ? 'border-sky-600 bg-sky-600 text-white shadow-xs'
      : 'border-sky-200 bg-sky-50/90 text-sky-800 hover:border-sky-300 hover:bg-sky-100'
    : isPlaying || isLoading
      ? 'border-amber-400/60 bg-amber-400/15 text-amber-200'
      : 'border-white/15 bg-white/5 text-slate-200 hover:bg-white/10 hover:text-white';

  return (
    <div className="inline-flex flex-col items-start gap-1">
      <button
        type="button"
        onClick={() => void toggleTtsAudio(normalized)}
        aria-label={
          compact
            ? `${buttonText}: ${normalized}`
            : `${buttonText} en español`
        }
        title={buttonText}
        className={`inline-flex items-center justify-center gap-1.5 rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
          isSky
            ? 'focus-visible:outline-sky-500'
            : 'focus-visible:outline-amber-400'
        } ${
          compact
            ? 'min-h-[34px] px-2.5 py-1 text-xs'
            : 'min-h-[38px] px-3.5 py-1.5 text-xs font-medium'
        } ${stateClass} ${className}`}
      >
        {isLoading ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
        ) : isPlaying ? (
          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
        ) : isPaused ? (
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        {!compact && <span>{buttonText}</span>}
      </button>
      {isThisText && ttsState.error && (
        <span
          className={`text-[11px] ${isSky ? 'text-rose-600' : 'text-rose-300'}`}
        >
          {ttsState.error}
        </span>
      )}
    </div>
  );
}
