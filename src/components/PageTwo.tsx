import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Film,
  MapPin,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import barcelonaViaductImg from '../assets/images/barcelona_viaduct_night_1794591363277.jpg';
import { lookupWord } from '../data/dictionary';
import {
  FILM_FACTS,
  LOCATION_MATCH_ITEMS,
  LOCATION_PHOTOS,
  TRUE_FALSE_QUESTIONS,
  type FilmFact,
} from '../data/factsData';
import { AudioButton } from './AudioButton';
import { ClickableText, type ClickedWordPayload } from './ClickableText';
import { WordCard, type SelectedWord } from './WordCard';

type FactTaskMode = 'comprehension' | 'opinion' | 'didYouKnow' | 'extra';

const TASK_TABS: readonly { id: FactTaskMode; label: string }[] = [
  { id: 'comprehension', label: 'Preguntas sobre el texto' },
  { id: 'opinion', label: '¿Qué opinas?' },
  { id: 'didYouKnow', label: '¿Lo sabías?' },
  { id: 'extra', label: 'Extra B1' },
];

export function PageTwo() {
  const [answers, setAnswers] = useState<Record<number, boolean>>({});
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [failedPhotos, setFailedPhotos] = useState<Record<string, boolean>>({});
  const [failedStills, setFailedStills] = useState<Record<string, boolean>>({});

  // Word popup state
  const [selectedWord, setSelectedWord] = useState<SelectedWord | null>(null);

  // Per-fact interactive tasks state
  const [openTasks, setOpenTasks] = useState<Record<string, boolean>>({});
  const [activeTaskMode, setActiveTaskMode] = useState<
    Record<string, FactTaskMode>
  >({});
  const [revealedAnswers, setRevealedAnswers] = useState<
    Record<string, boolean>
  >({});
  const [didYouKnowChoice, setDidYouKnowChoice] = useState<
    Record<string, 'yes' | 'no'>
  >({});
  const [opinionDrafts, setOpinionDrafts] = useState<Record<string, string>>(
    {}
  );

  // Section 04 location drag-and-drop matching state
  const [selectedPhotoId, setSelectedPhotoId] = useState<
    'A' | 'B' | 'C' | null
  >(null);
  const [draggingPhotoId, setDraggingPhotoId] = useState<
    'A' | 'B' | 'C' | null
  >(null);
  const [dragOverLocationId, setDragOverLocationId] = useState<string | null>(
    null
  );
  const [locationMatches, setLocationMatches] = useState<
    Record<string, 'A' | 'B' | 'C'>
  >({});
  const [locationChecked, setLocationChecked] = useState(false);

  const handleWordClick = (payload: ClickedWordPayload) => {
    setSelectedWord((prev) =>
      prev?.id === payload.id
        ? null
        : {
            ...payload,
            entry: lookupWord(payload.rawWord),
            contextLabel: 'En el texto',
          }
    );
  };

  const toggleFactTasks = (factNumber: string) => {
    setOpenTasks((prev) => ({
      ...prev,
      [factNumber]: !prev[factNumber],
    }));
  };

  const getFactMode = (factNumber: string): FactTaskMode =>
    activeTaskMode[factNumber] ?? 'comprehension';

  const toggleReveal = (key: string) => {
    setRevealedAnswers((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const getFactAudioText = (fact: FilmFact): string => {
    if (fact.hasLocationMatch) {
      return `${fact.title}. ${LOCATION_MATCH_ITEMS.map((item) => item.description).join(' ')}`;
    }
    return `${fact.title}. ${fact.paragraphs.join(' ')}`;
  };

  // Location drag-and-drop & click-fallback handlers
  const assignPhotoToLocation = (
    locationId: string,
    photoId: 'A' | 'B' | 'C'
  ) => {
    setLocationMatches((prev) => {
      const next = { ...prev };
      for (const [k, v] of Object.entries(next)) {
        if (v === photoId && k !== locationId) {
          delete next[k];
        }
      }
      next[locationId] = photoId;
      return next;
    });
    setLocationChecked(false);
  };

  const unassignLocation = (locationId: string) => {
    setLocationMatches((prev) => {
      const next = { ...prev };
      delete next[locationId];
      return next;
    });
    setLocationChecked(false);
  };

  const handleDropOnLocation = (
    e: React.DragEvent<HTMLDivElement>,
    locationId: string
  ) => {
    e.preventDefault();
    const droppedId = e.dataTransfer.getData('text/plain') as
      | 'A'
      | 'B'
      | 'C'
      | '';
    const photoId = droppedId || draggingPhotoId;
    if (photoId === 'A' || photoId === 'B' || photoId === 'C') {
      assignPhotoToLocation(locationId, photoId);
    }
    setDraggingPhotoId(null);
    setDragOverLocationId(null);
    setSelectedPhotoId(null);
  };

  const handleDropBackToTray = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const droppedId = e.dataTransfer.getData('text/plain') as
      | 'A'
      | 'B'
      | 'C'
      | '';
    const photoId = droppedId || draggingPhotoId;
    if (photoId === 'A' || photoId === 'B' || photoId === 'C') {
      setLocationMatches((prev) => {
        const next = { ...prev };
        for (const [k, v] of Object.entries(next)) {
          if (v === photoId) delete next[k];
        }
        return next;
      });
      setLocationChecked(false);
    }
    setDraggingPhotoId(null);
    setDragOverLocationId(null);
  };

  const handleDropZoneClick = (locationId: string) => {
    if (selectedPhotoId) {
      assignPhotoToLocation(locationId, selectedPhotoId);
      setSelectedPhotoId(null);
    }
  };

  const resetLocationMatch = () => {
    setLocationMatches({});
    setSelectedPhotoId(null);
    setDraggingPhotoId(null);
    setDragOverLocationId(null);
    setLocationChecked(false);
  };

  const matchedLocationCount = Object.keys(locationMatches).length;
  const correctLocationCount = LOCATION_MATCH_ITEMS.reduce((acc, item) => {
    return locationMatches[item.id] === item.correctPhotoId ? acc + 1 : acc;
  }, 0);

  // True / False exercise calculations
  const answeredCount = Object.keys(answers).length;
  const totalCount = TRUE_FALSE_QUESTIONS.length;
  const correctCount = TRUE_FALSE_QUESTIONS.reduce((acc, q) => {
    if (answers[q.id] === q.answer) return acc + 1;
    return acc;
  }, 0);

  const handleSelect = (questionId: number, choice: boolean) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: choice,
    }));
  };

  const handleReset = () => {
    setAnswers({});
  };

  const selectedWordId = selectedWord?.id ?? null;

  return (
    <article className="w-full">
      <header className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#0b1324] via-[#131d33] to-[#2a1b11]">
        {!heroImgFailed && (
          <img
            src={barcelonaViaductImg}
            alt="Viaducto nocturno en Barcelona iluminado por farolas"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0f1420] via-[#0f1420]/75 to-[#080b12]/50"
        />

        <div className="relative mx-auto w-full max-w-4xl px-5 pb-10 pt-20 sm:px-10 sm:pb-12 sm:pt-28">
          <h1 className="font-display text-balance text-3xl font-semibold tracking-tight text-[#f8f5ee] drop-shadow-sm sm:text-5xl">
            Curiosidades sobre la película
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed tracking-[0.01em] text-slate-200/90 sm:text-base">
            Lee o escucha los datos sobre «Tres metros sobre el cielo», pulsa
            cualquier palabra para ver su traducción y completa las actividades.
          </p>
        </div>
      </header>

      <div className="mx-auto w-full max-w-4xl px-5 py-8 sm:px-10 sm:py-12">
        <section aria-label="Datos sobre la película" className="space-y-10">
          {FILM_FACTS.map((fact) => {
            const isTasksOpen = Boolean(openTasks[fact.number]);
            const mode = getFactMode(fact.number);

            return (
              <div
                key={fact.number}
                className="border-b border-white/10 pb-8 last:border-b-0 last:pb-0"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-display text-xl font-medium tracking-tight text-[#f4f1ea] sm:text-2xl">
                    <span className="mr-2.5 text-amber-400/90 tabular-nums">
                      {fact.number}.
                    </span>
                    <ClickableText
                      text={fact.title}
                      idPrefix={`fact-${fact.number}-title`}
                      selectedId={selectedWordId}
                      onWordClick={handleWordClick}
                    />
                  </h2>

                  <AudioButton text={getFactAudioText(fact)} />
                </div>

                {fact.paragraphs.length > 0 && (
                  <div
                    className={`mt-4 ${
                      fact.stillImage
                        ? 'grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]'
                        : ''
                    }`}
                  >
                    <div className="max-w-prose space-y-3.5 text-base leading-relaxed tracking-[0.01em] text-slate-300">
                      {fact.paragraphs.map((paragraph, pIdx) => (
                        <p key={pIdx}>
                          <ClickableText
                            text={paragraph}
                            idPrefix={`fact-${fact.number}-p-${pIdx}`}
                            selectedId={selectedWordId}
                            onWordClick={handleWordClick}
                          />
                        </p>
                      ))}
                    </div>

                    {fact.stillImage && (
                      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0b0f18]">
                        {!failedStills[fact.number] ? (
                          <img
                            src={fact.stillImage}
                            alt={
                              fact.stillAlt ?? `Fotograma de la película: ${fact.title}`
                            }
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedStills((prev) => ({
                                ...prev,
                                [fact.number]: true,
                              }))
                            }
                            className="aspect-video w-full object-cover"
                          />
                        ) : (
                          <div className="flex aspect-video w-full items-center justify-center bg-gradient-to-br from-[#131d33] to-[#0b0f18] text-amber-300/70">
                            <Film className="h-6 w-6" aria-hidden="true" />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {fact.hasLocationMatch && (
                  <div className="mt-6 space-y-6">
                    <p className="text-sm tracking-[0.01em] text-amber-300/90">
                      <ClickableText
                        text="Arrastra cada fotografía hasta el recuadro situado junto a su texto."
                        idPrefix="loc-instr"
                        selectedId={selectedWordId}
                        onWordClick={handleWordClick}
                      />
                    </p>

                    <div
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={handleDropBackToTray}
                      className="grid grid-cols-1 gap-4 sm:grid-cols-3"
                    >
                      {LOCATION_PHOTOS.map((photo) => {
                        const isAssigned = Object.values(
                          locationMatches
                        ).includes(photo.id);
                        const isPicked = selectedPhotoId === photo.id;
                        const isDragging = draggingPhotoId === photo.id;

                        if (isAssigned) {
                          return (
                            <div
                              key={photo.id}
                              className="aspect-[4/3] w-full rounded-xl border border-dashed border-white/15 bg-[#0c1019]/60"
                              aria-hidden="true"
                            />
                          );
                        }

                        return (
                          <div
                            key={photo.id}
                            draggable
                            onDragStart={(e) => {
                              e.dataTransfer.setData('text/plain', photo.id);
                              e.dataTransfer.effectAllowed = 'move';
                              setDraggingPhotoId(photo.id);
                            }}
                            onDragEnd={() => {
                              setDraggingPhotoId(null);
                              setDragOverLocationId(null);
                            }}
                            onClick={() =>
                              setSelectedPhotoId((prev) =>
                                prev === photo.id ? null : photo.id
                              )
                            }
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setSelectedPhotoId((prev) =>
                                  prev === photo.id ? null : photo.id
                                );
                              }
                            }}
                            aria-pressed={isPicked}
                            aria-label="Fotografía de localización en Barcelona"
                            className={`relative aspect-[4/3] w-full overflow-hidden rounded-xl border transition-all cursor-grab active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 select-none ${
                              isDragging
                                ? 'opacity-45 scale-[0.98] border-amber-300'
                                : isPicked
                                  ? 'border-amber-300 ring-2 ring-amber-300/70'
                                  : 'border-white/15 bg-[#141a28] hover:border-amber-300/60'
                            }`}
                          >
                            {!failedPhotos[photo.id] ? (
                              <img
                                src={photo.image}
                                alt={photo.alt}
                                draggable={false}
                                referrerPolicy="no-referrer"
                                onError={() =>
                                  setFailedPhotos((prev) => ({
                                    ...prev,
                                    [photo.id]: true,
                                  }))
                                }
                                className="h-full w-full object-cover pointer-events-none"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center text-slate-400">
                                <MapPin
                                  className="h-5 w-5 text-amber-300/80"
                                  aria-hidden="true"
                                />
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div className="space-y-4">
                      {LOCATION_MATCH_ITEMS.map((item, idx) => {
                        const assignedPhotoId = locationMatches[item.id];
                        const assignedPhoto = LOCATION_PHOTOS.find(
                          (p) => p.id === assignedPhotoId
                        );
                        const isDragOver = dragOverLocationId === item.id;
                        const isCorrect =
                          locationChecked &&
                          assignedPhotoId === item.correctPhotoId;
                        const isWrong =
                          locationChecked &&
                          assignedPhotoId !== undefined &&
                          assignedPhotoId !== item.correctPhotoId;

                        return (
                          <div
                            key={item.id}
                            className={`grid grid-cols-1 items-center gap-5 rounded-xl border p-5 transition-colors sm:grid-cols-[minmax(0,1fr)_210px] ${
                              isCorrect
                                ? 'border-emerald-400/40 bg-emerald-500/5'
                                : isWrong
                                  ? 'border-rose-400/40 bg-rose-500/5'
                                  : 'border-white/10 bg-[#141a28]'
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-3">
                                <span className="text-xs font-medium text-amber-300 tabular-nums">
                                  0{idx + 1}
                                </span>
                                {isCorrect && (
                                  <span className="text-sm font-semibold text-emerald-300">
                                    {item.title}
                                  </span>
                                )}
                                <AudioButton text={item.description} compact />
                              </div>

                              <p className="mt-2.5 text-sm leading-relaxed tracking-[0.01em] text-slate-200 sm:text-base">
                                <ClickableText
                                  text={item.description}
                                  idPrefix={`loc-desc-${item.id}`}
                                  selectedId={selectedWordId}
                                  onWordClick={handleWordClick}
                                />
                              </p>

                              {locationChecked && assignedPhotoId && (
                                <div
                                  className={`mt-3 flex items-center gap-2 text-xs font-medium ${
                                    isCorrect
                                      ? 'text-emerald-300'
                                      : 'text-rose-300'
                                  }`}
                                >
                                  {isCorrect ? (
                                    <>
                                      <CheckCircle2
                                        className="h-4 w-4 shrink-0"
                                        aria-hidden="true"
                                      />
                                      <span>Correcto: {item.title}.</span>
                                    </>
                                  ) : (
                                    <>
                                      <XCircle
                                        className="h-4 w-4 shrink-0"
                                        aria-hidden="true"
                                      />
                                      <span>
                                        No coincide. Arrastra otra fotografía.
                                      </span>
                                    </>
                                  )}
                                </div>
                              )}
                            </div>

                            <div
                              onDragOver={(e) => {
                                e.preventDefault();
                                e.dataTransfer.dropEffect = 'move';
                                if (dragOverLocationId !== item.id) {
                                  setDragOverLocationId(item.id);
                                }
                              }}
                              onDragEnter={(e) => {
                                e.preventDefault();
                                setDragOverLocationId(item.id);
                              }}
                              onDragLeave={() => {
                                if (dragOverLocationId === item.id) {
                                  setDragOverLocationId(null);
                                }
                              }}
                              onDrop={(e) => handleDropOnLocation(e, item.id)}
                              onClick={() => handleDropZoneClick(item.id)}
                              role="region"
                              aria-label={`Espacio para la fotografía del texto ${idx + 1}`}
                              className={`relative aspect-[4/3] w-full overflow-hidden rounded-xl border-2 transition-all ${
                                assignedPhoto
                                  ? 'border-solid border-white/20 bg-black cursor-grab active:cursor-grabbing'
                                  : isDragOver
                                    ? 'border-dashed border-amber-300 bg-amber-300/15 scale-[1.02]'
                                    : selectedPhotoId
                                      ? 'border-dashed border-amber-300/60 bg-amber-300/5 cursor-pointer hover:border-amber-300'
                                      : 'border-dashed border-white/20 bg-[#0b0f18]'
                              }`}
                            >
                              {assignedPhoto ? (
                                <div
                                  draggable
                                  onDragStart={(e) => {
                                    e.dataTransfer.setData(
                                      'text/plain',
                                      assignedPhoto.id
                                    );
                                    e.dataTransfer.effectAllowed = 'move';
                                    setDraggingPhotoId(assignedPhoto.id);
                                  }}
                                  onDragEnd={() => {
                                    setDraggingPhotoId(null);
                                    setDragOverLocationId(null);
                                  }}
                                  className="relative h-full w-full"
                                >
                                  <img
                                    src={assignedPhoto.image}
                                    alt={assignedPhoto.alt}
                                    draggable={false}
                                    referrerPolicy="no-referrer"
                                    className="h-full w-full object-cover pointer-events-none"
                                  />
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      unassignLocation(item.id);
                                    }}
                                    aria-label="Quitar fotografía"
                                    className="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-black/75 text-white transition-colors hover:bg-black cursor-pointer"
                                  >
                                    ×
                                  </button>
                                </div>
                              ) : (
                                <div className="pointer-events-none flex h-full w-full items-center justify-center px-3 text-center">
                                  <span className="text-xs text-slate-500">
                                    Arrastra aquí
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          disabled={matchedLocationCount === 0}
                          onClick={() => setLocationChecked(true)}
                          className="min-h-[40px] rounded-lg bg-amber-300 px-4 py-2 text-xs font-medium text-[#090c14] transition-colors hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Comprobar relación
                        </button>
                        {matchedLocationCount > 0 && (
                          <button
                            type="button"
                            onClick={resetLocationMatch}
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <RotateCcw
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            Reiniciar
                          </button>
                        )}
                      </div>

                      {locationChecked && (
                        <span className="text-xs font-medium text-amber-300 tabular-nums">
                          Aciertos: {correctLocationCount} /{' '}
                          {LOCATION_MATCH_ITEMS.length}
                        </span>
                      )}
                    </div>
                  </div>
                )}

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => toggleFactTasks(fact.number)}
                    aria-expanded={isTasksOpen}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                  >
                    <span>
                      {isTasksOpen ? 'Cerrar preguntas' : 'Abrir preguntas'}
                    </span>
                    {isTasksOpen ? (
                      <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {isTasksOpen && (
                  <div className="animate-page-enter mt-4 rounded-xl border border-white/10 bg-[#141a28] p-4 sm:p-5">
                    <div
                      role="tablist"
                      aria-label={`Actividades del texto ${fact.number}`}
                      className="flex flex-wrap gap-1.5 border-b border-white/10 pb-3"
                    >
                      {TASK_TABS.map((tab) => {
                        const isActiveTab = mode === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={isActiveTab}
                            onClick={() =>
                              setActiveTaskMode((prev) => ({
                                ...prev,
                                [fact.number]: tab.id,
                              }))
                            }
                            className={`min-h-[34px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              isActiveTab
                                ? 'bg-amber-300 text-[#090c14]'
                                : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                            }`}
                          >
                            {tab.label}
                          </button>
                        );
                      })}
                    </div>

                    {mode === 'comprehension' && (
                      <div className="mt-4 space-y-4">
                        {fact.tasks.comprehension.map((item, qIdx) => {
                          const revealKey = `${fact.number}-comp-${qIdx}`;
                          const isShown = Boolean(revealedAnswers[revealKey]);
                          return (
                            <div
                              key={qIdx}
                              className="space-y-2.5 border-b border-white/10 pb-4 last:border-b-0 last:pb-0"
                            >
                              <div className="flex flex-wrap items-start justify-between gap-3">
                                <p className="flex-1 text-sm leading-relaxed text-slate-100">
                                  <span className="mr-2 font-medium text-amber-300 tabular-nums">
                                    {qIdx + 1}.
                                  </span>
                                  <ClickableText
                                    text={item.question}
                                    idPrefix={`f-${fact.number}-cq-${qIdx}`}
                                    selectedId={selectedWordId}
                                    onWordClick={handleWordClick}
                                  />
                                </p>
                                <AudioButton text={item.question} compact />
                              </div>

                              <div className="flex flex-wrap items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => toggleReveal(revealKey)}
                                  className="min-h-[34px] rounded-md border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-amber-200 transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer"
                                >
                                  {isShown ? 'Ocultar respuesta' : 'Ver respuesta'}
                                </button>
                              </div>

                              {isShown && (
                                <div className="flex items-start justify-between gap-3 rounded-lg border border-white/10 bg-[#0d121c] px-3.5 py-2.5 text-sm leading-relaxed text-slate-300">
                                  <p>
                                    <ClickableText
                                      text={item.answer}
                                      idPrefix={`f-${fact.number}-ca-${qIdx}`}
                                      selectedId={selectedWordId}
                                      onWordClick={handleWordClick}
                                    />
                                  </p>
                                  <AudioButton text={item.answer} compact />
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {mode === 'opinion' && (
                      <div className="mt-4 space-y-3.5">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <p className="flex-1 text-sm leading-relaxed text-slate-100">
                            <ClickableText
                              text={fact.tasks.opinionPrompt}
                              idPrefix={`f-${fact.number}-op-q`}
                              selectedId={selectedWordId}
                              onWordClick={handleWordClick}
                            />
                          </p>
                          <AudioButton text={fact.tasks.opinionPrompt} compact />
                        </div>

                        <textarea
                          rows={2}
                          value={opinionDrafts[fact.number] ?? ''}
                          onChange={(e) =>
                            setOpinionDrafts((prev) => ({
                              ...prev,
                              [fact.number]: e.target.value,
                            }))
                          }
                          placeholder="Escribe tu opinión en español..."
                          className="w-full rounded-lg border border-white/15 bg-[#0c1019] px-3.5 py-2.5 text-sm text-[#f4f1ea] placeholder:text-slate-500 focus:border-amber-300/70 focus:outline-none"
                        />

                        <div>
                          <button
                            type="button"
                            onClick={() =>
                              toggleReveal(`${fact.number}-op-ans`)
                            }
                            className="min-h-[34px] rounded-md border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-amber-200 transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {revealedAnswers[`${fact.number}-op-ans`]
                              ? 'Ocultar ejemplo'
                              : 'Ver ejemplo de respuesta'}
                          </button>

                          {revealedAnswers[`${fact.number}-op-ans`] && (
                            <div className="mt-2.5 flex items-start justify-between gap-3 rounded-lg border border-white/10 bg-[#0d121c] px-3.5 py-2.5 text-sm leading-relaxed text-slate-300">
                              <p>
                                <ClickableText
                                  text={fact.tasks.opinionExample}
                                  idPrefix={`f-${fact.number}-op-ex`}
                                  selectedId={selectedWordId}
                                  onWordClick={handleWordClick}
                                />
                              </p>
                              <AudioButton
                                text={fact.tasks.opinionExample}
                                compact
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {mode === 'didYouKnow' && (
                      <div className="mt-4 space-y-3.5">
                        <p className="text-sm font-medium text-slate-100">
                          <ClickableText
                            text="¿Ya sabías este dato sobre la película?"
                            idPrefix={`f-${fact.number}-dyk-q`}
                            selectedId={selectedWordId}
                            onWordClick={handleWordClick}
                          />
                        </p>

                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setDidYouKnowChoice((prev) => ({
                                ...prev,
                                [fact.number]: 'yes',
                              }))
                            }
                            className={`min-h-[36px] rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              didYouKnowChoice[fact.number] === 'yes'
                                ? 'border-amber-300 bg-amber-300 text-[#090c14]'
                                : 'border-white/15 bg-white/5 text-slate-200 hover:bg-white/10'
                            }`}
                          >
                            Sí, ya lo sabía
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setDidYouKnowChoice((prev) => ({
                                ...prev,
                                [fact.number]: 'no',
                              }))
                            }
                            className={`min-h-[36px] rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              didYouKnowChoice[fact.number] === 'no'
                                ? 'border-amber-300 bg-amber-300 text-[#090c14]'
                                : 'border-white/15 bg-white/5 text-slate-200 hover:bg-white/10'
                            }`}
                          >
                            No, es nuevo para mí
                          </button>
                        </div>

                        {didYouKnowChoice[fact.number] && (
                          <div className="flex items-start justify-between gap-3 rounded-lg border border-white/10 bg-[#0d121c] px-3.5 py-3 text-sm leading-relaxed text-slate-300">
                            <p>
                              <ClickableText
                                text={fact.tasks.didYouKnowNote}
                                idPrefix={`f-${fact.number}-dyk-note`}
                                selectedId={selectedWordId}
                                onWordClick={handleWordClick}
                              />
                            </p>
                            <AudioButton
                              text={fact.tasks.didYouKnowNote}
                              compact
                            />
                          </div>
                        )}
                      </div>
                    )}

                    {mode === 'extra' && (
                      <div className="mt-4 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <h3 className="text-sm font-semibold text-amber-200">
                            <ClickableText
                              text={fact.tasks.extraTitle}
                              idPrefix={`f-${fact.number}-ex-t`}
                              selectedId={selectedWordId}
                              onWordClick={handleWordClick}
                            />
                          </h3>
                          <AudioButton
                            text={`${fact.tasks.extraTitle}. ${fact.tasks.extraExplanation}`}
                            compact
                          />
                        </div>
                        <p className="text-sm leading-relaxed text-slate-300">
                          <ClickableText
                            text={fact.tasks.extraExplanation}
                            idPrefix={`f-${fact.number}-ex-e`}
                            selectedId={selectedWordId}
                            onWordClick={handleWordClick}
                          />
                        </p>
                        <div className="rounded-lg border border-white/10 bg-[#0d121c] p-3.5 space-y-2.5">
                          <p className="text-sm text-slate-100">
                            <ClickableText
                              text={fact.tasks.extraQuestion}
                              idPrefix={`f-${fact.number}-ex-q`}
                              selectedId={selectedWordId}
                              onWordClick={handleWordClick}
                            />
                          </p>
                          <button
                            type="button"
                            onClick={() =>
                              toggleReveal(`${fact.number}-ex-ans`)
                            }
                            className="min-h-[34px] rounded-md border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-amber-200 transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {revealedAnswers[`${fact.number}-ex-ans`]
                              ? 'Ocultar respuesta'
                              : 'Ver respuesta'}
                          </button>
                          {revealedAnswers[`${fact.number}-ex-ans`] && (
                            <p className="text-sm font-medium text-emerald-300">
                              <ClickableText
                                text={fact.tasks.extraAnswer}
                                idPrefix={`f-${fact.number}-ex-a`}
                                selectedId={selectedWordId}
                                onWordClick={handleWordClick}
                              />
                            </p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </section>

        <section
          aria-labelledby="exercise-heading"
          className="mt-14 border-t border-white/15 pt-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <h2
                id="exercise-heading"
                className="font-display text-2xl font-medium tracking-tight text-[#f4f1ea] sm:text-3xl"
              >
                Ejercicio: Verdadero o falso
              </h2>
              <p className="mt-1 text-sm tracking-[0.01em] text-slate-400">
                Elige si cada afirmación sobre el texto es verdadera o falsa.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-amber-300 tabular-nums">
                Aciertos: {correctCount} / {totalCount}
              </span>
              {answeredCount > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reiniciar
                </button>
              )}
            </div>
          </div>

          <div className="divide-y divide-white/10">
            {TRUE_FALSE_QUESTIONS.map((q) => {
              const selected = answers[q.id];
              const isAnswered = selected !== undefined;
              const isCorrect = selected === q.answer;

              return (
                <div key={q.id} className="py-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
                    <div className="flex flex-1 items-start gap-3">
                      <p className="max-w-2xl text-base leading-relaxed tracking-[0.01em] text-slate-100">
                        <span className="mr-2 font-medium text-amber-400/80 tabular-nums">
                          0{q.id}.
                        </span>
                        <ClickableText
                          text={q.statement}
                          idPrefix={`tf-q-${q.id}`}
                          selectedId={selectedWordId}
                          onWordClick={handleWordClick}
                        />
                      </p>
                      <AudioButton text={q.statement} compact />
                    </div>

                    <div
                      role="group"
                      aria-label={`Respuesta para la afirmación ${q.id}`}
                      className="flex items-center gap-2 shrink-0"
                    >
                      <button
                        type="button"
                        onClick={() => handleSelect(q.id, true)}
                        aria-pressed={selected === true}
                        className={`min-h-[40px] rounded-lg border px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${
                          selected === true
                            ? 'border-amber-300 bg-amber-300 text-[#090c14]'
                            : 'border-white/15 bg-white/5 text-slate-200 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        Verdadero
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSelect(q.id, false)}
                        aria-pressed={selected === false}
                        className={`min-h-[40px] rounded-lg border px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${
                          selected === false
                            ? 'border-amber-300 bg-amber-300 text-[#090c14]'
                            : 'border-white/15 bg-white/5 text-slate-200 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        Falso
                      </button>
                    </div>
                  </div>

                  {isAnswered && (
                    <div
                      className={`mt-3.5 flex items-start justify-between gap-3 rounded-lg border px-4 py-3 text-sm leading-relaxed tracking-[0.01em] ${
                        isCorrect
                          ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200'
                          : 'border-rose-400/30 bg-rose-500/10 text-rose-200'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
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
                            text={q.explanation}
                            idPrefix={`tf-exp-${q.id}`}
                            selectedId={selectedWordId}
                            onWordClick={handleWordClick}
                          />
                        </div>
                      </div>
                      <AudioButton text={q.explanation} compact />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {answeredCount === totalCount && (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/15 bg-[#141a28] px-5 py-4">
              <p className="text-sm font-medium text-[#f4f1ea] tabular-nums sm:text-base">
                Resultado final: {correctCount} de {totalCount} aciertos
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-amber-300 px-4 py-2 text-xs font-medium text-[#090c14] transition-colors hover:bg-amber-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Repetir ejercicio
              </button>
            </div>
          )}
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
