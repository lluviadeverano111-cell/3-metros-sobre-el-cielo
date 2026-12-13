import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  List,
} from 'lucide-react';
import { useState } from 'react';
import type { ClipQuestion } from '../data/pageFiveData';
import { AudioButton } from './AudioButton';
import { ClickableText, type ClickedWordPayload } from './ClickableText';
import { SpinWheel, type WheelSegment } from './SpinWheel';

interface ClipQuestionsWheelProps {
  clipId: string;
  questions: readonly ClipQuestion[];
  selectedWordId: string | null;
  onWordClick: (payload: ClickedWordPayload) => void;
  embedded?: boolean;
}

export function ClipQuestionsWheel({
  clipId,
  questions,
  selectedWordId,
  onWordClick,
  embedded = false,
}: ClipQuestionsWheelProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [shownAnswers, setShownAnswers] = useState<Record<string, boolean>>({});
  const [completedIds, setCompletedIds] = useState<Set<string>>(() => new Set());
  const [showAllList, setShowAllList] = useState(false);

  const segments: WheelSegment[] = questions.map((q, idx) => ({
    id: q.id,
    shortLabel: `P${idx + 1}`,
    badgeText: q.kind === 'vida' ? 'Vida' : 'Escena',
  }));

  const currentQuestion = questions[activeIndex] ?? questions[0];
  const isCurrentDone = completedIds.has(currentQuestion.id);
  const isCurrentAnswerShown = Boolean(shownAnswers[currentQuestion.id]);

  const toggleCompleted = (qId: string) => {
    setCompletedIds((prev) => {
      const next = new Set(prev);
      if (next.has(qId)) next.delete(qId);
      else next.add(qId);
      return next;
    });
  };

  return (
    <div
      className={
        embedded
          ? 'space-y-5'
          : 'animate-page-enter rounded-2xl border border-sky-200/80 bg-white p-5 shadow-[0_8px_24px_rgba(37,99,166,0.06)] sm:p-6'
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-100 pb-3.5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <span className="font-semibold text-sky-700">
            Ruleta de preguntas de la escena
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            Respondidas: {completedIds.size}/{questions.length}
          </span>
          <span aria-hidden="true">·</span>
          <span>Gira la ruleta y responde en voz alta</span>
        </div>

        <button
          type="button"
          onClick={() => setShowAllList((prev) => !prev)}
          className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50/80 px-3 py-1 text-xs font-medium text-sky-800 transition-colors hover:bg-sky-100 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <List className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {showAllList ? 'Ocultar lista' : 'Ver todas las preguntas'}
          </span>
        </button>
      </div>

      {/* Two-zone stage: Wheel on left, active question card on right */}
      <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-[260px_minmax(0,1fr)]">
        <div className="flex justify-center">
          <SpinWheel
            segments={segments}
            selectedIndex={activeIndex}
            completedIds={completedIds}
            onSelectIndex={(idx) => setActiveIndex(idx)}
            buttonLabel="Girar preguntas"
          />
        </div>

        <div className="space-y-4 rounded-2xl border border-sky-100 bg-sky-50/55 p-5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-sky-700 tabular-nums">
              Pregunta 0{activeIndex + 1}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {currentQuestion.kind === 'vida'
                ? 'Tu experiencia personal'
                : 'Sobre esta escena'}
            </span>
            {isCurrentDone && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Respondida
                </span>
              </>
            )}
          </div>

          <div className="flex items-start justify-between gap-3">
            <p className="font-display flex-1 text-lg font-medium leading-snug text-slate-900 sm:text-xl">
              <ClickableText
                text={currentQuestion.question}
                idPrefix={`${clipId}-wheel-q-${currentQuestion.id}`}
                selectedId={selectedWordId}
                onWordClick={onWordClick}
              />
            </p>
            <AudioButton text={currentQuestion.question} compact />
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => toggleCompleted(currentQuestion.id)}
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isCurrentDone
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                  : 'border-sky-200 bg-white text-slate-700 hover:border-sky-300 hover:bg-sky-50'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {isCurrentDone ? 'Respondida' : 'Marcar como respondida'}
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                setShownAnswers((prev) => ({
                  ...prev,
                  [currentQuestion.id]: !prev[currentQuestion.id],
                }))
              }
              aria-expanded={isCurrentAnswerShown}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50/90 px-3.5 py-1.5 text-xs font-medium text-amber-800 transition-colors hover:bg-amber-100/80 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>
                {isCurrentAnswerShown
                  ? 'Ocultar respuesta orientativa'
                  : 'Ver respuesta orientativa'}
              </span>
              {isCurrentAnswerShown ? (
                <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>

          {isCurrentAnswerShown && (
            <div className="animate-page-enter flex items-start justify-between gap-3 rounded-xl border border-emerald-200/80 bg-white px-4 py-3 text-sm leading-relaxed text-slate-700">
              <p>
                <ClickableText
                  text={currentQuestion.sampleAnswer}
                  idPrefix={`${clipId}-wheel-a-${currentQuestion.id}`}
                  selectedId={selectedWordId}
                  onWordClick={onWordClick}
                />
              </p>
              <AudioButton text={currentQuestion.sampleAnswer} compact />
            </div>
          )}
        </div>
      </div>

      {/* Optional full question list underneath */}
      {showAllList && (
        <div className="space-y-2 border-t border-sky-100 pt-4">
          {questions.map((q, idx) => {
            const isSelected = idx === activeIndex;
            const isDone = completedIds.has(q.id);
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`flex w-full items-start justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-sky-400 bg-sky-50 text-slate-900 font-medium'
                    : 'border-sky-100 bg-white text-slate-600 hover:border-sky-200 hover:bg-sky-50/40'
                }`}
              >
                <span>
                  <span className="mr-2 font-semibold text-sky-600 tabular-nums">
                    P{idx + 1}.
                  </span>
                  {q.question}
                </span>
                {isDone && (
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
