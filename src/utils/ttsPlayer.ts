export type PlaybackStatus = 'idle' | 'loading' | 'playing' | 'paused';

export interface TtsPlaybackState {
  activeText: string | null;
  status: PlaybackStatus;
  error: string | null;
}

type Listener = (state: TtsPlaybackState) => void;

const audioUrlCache = new Map<string, string>();
const listeners = new Set<Listener>();

let currentAudio: HTMLAudioElement | null = null;
let currentAbort: AbortController | null = null;
let state: TtsPlaybackState = {
  activeText: null,
  status: 'idle',
  error: null,
};

function emit(next: Partial<TtsPlaybackState>): void {
  state = { ...state, ...next };
  for (const listener of listeners) {
    listener(state);
  }
}

export function subscribeTtsState(listener: Listener): () => void {
  listeners.add(listener);
  listener(state);
  return () => {
    listeners.delete(listener);
  };
}

export function stopTtsAudio(): void {
  if (currentAbort) {
    currentAbort.abort();
    currentAbort = null;
  }
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio.onended = null;
    currentAudio.onerror = null;
    currentAudio = null;
  }
  emit({ activeText: null, status: 'idle', error: null });
}

export async function toggleTtsAudio(rawText: string): Promise<void> {
  const text = rawText.trim();
  if (!text) return;

  if (state.activeText === text) {
    if (state.status === 'playing' && currentAudio) {
      currentAudio.pause();
      emit({ status: 'paused' });
      return;
    }
    if (state.status === 'paused' && currentAudio) {
      try {
        await currentAudio.play();
        emit({ status: 'playing', error: null });
      } catch {
        emit({
          activeText: text,
          status: 'idle',
          error: 'No se pudo reproducir el audio.',
        });
      }
      return;
    }
    if (state.status === 'loading') {
      stopTtsAudio();
      return;
    }
  }

  stopTtsAudio();
  emit({ activeText: text, status: 'loading', error: null });

  try {
    let audioUrl = audioUrlCache.get(text);

    if (!audioUrl) {
      const controller = new AbortController();
      currentAbort = controller;

      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
        signal: controller.signal,
      });

      if (!response.ok) {
        let message = 'No se pudo generar el audio.';
        try {
          const payload = (await response.json()) as { error?: string };
          if (payload?.error) message = payload.error;
        } catch {
          // Use default Spanish error message
        }
        throw new Error(message);
      }

      const blob = await response.blob();
      audioUrl = URL.createObjectURL(blob);
      audioUrlCache.set(text, audioUrl);
      currentAbort = null;
    }

    if (state.activeText !== text) {
      return;
    }

    const audio = new Audio(audioUrl);
    currentAudio = audio;

    audio.onended = () => {
      if (currentAudio === audio) {
        currentAudio = null;
        emit({ activeText: null, status: 'idle', error: null });
      }
    };

    audio.onerror = () => {
      if (currentAudio === audio) {
        currentAudio = null;
        emit({
          activeText: text,
          status: 'idle',
          error: 'No se pudo reproducir el audio.',
        });
      }
    };

    await audio.play();
    if (state.activeText === text) {
      emit({ status: 'playing', error: null });
    }
  } catch (err) {
    if ((err as Error)?.name === 'AbortError') {
      return;
    }
    emit({
      activeText: text,
      status: 'idle',
      error:
        err instanceof Error ? err.message : 'No se pudo reproducir el audio.',
    });
  }
}
