import { RotateCw } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useSurfaceTheme } from '../context/ThemeContext';

export interface WheelSegment {
  id: string;
  shortLabel: string;
  badgeText?: string;
}

interface SpinWheelProps {
  segments: readonly WheelSegment[];
  selectedIndex: number | null;
  completedIds?: ReadonlySet<string>;
  onSelectIndex: (index: number) => void;
  buttonLabel?: string;
}

const SLICE_FILLS = [
  '#192236',
  '#222f4b',
  '#151d2e',
  '#263554',
  '#1c273f',
  '#202d47',
  '#172033',
  '#29395b',
] as const;

const SKY_SLICE_FILLS = [
  '#eef6fd',
  '#ffffff',
  '#e0effb',
  '#f6faff',
  '#d7eaf9',
  '#ffffff',
  '#e6f3fc',
  '#f1f8fe',
] as const;

function polarToCartesian(
  cx: number,
  cy: number,
  r: number,
  angleDeg: number
): { x: number; y: number } {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function buildSlicePath(
  cx: number,
  cy: number,
  r: number,
  startDeg: number,
  endDeg: number
): string {
  const start = polarToCartesian(cx, cy, r, endDeg);
  const end = polarToCartesian(cx, cy, r, startDeg);
  const largeArc = endDeg - startDeg <= 180 ? 0 : 1;
  return `M ${cx} ${cy} L ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} 0 ${end.x.toFixed(2)} ${end.y.toFixed(2)} Z`;
}

export function SpinWheel({
  segments,
  selectedIndex,
  completedIds,
  onSelectIndex,
  buttonLabel = 'Girar la ruleta',
}: SpinWheelProps) {
  const isSky = useSurfaceTheme() === 'sky';
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const count = segments.length;
  const sliceAngle = 360 / Math.max(count, 1);

  const handleSpin = () => {
    if (isSpinning || count === 0) return;

    // Prefer an uncompleted segment if any remain, and avoid repeating the exact current slice
    const uncompleted = segments
      .map((s, idx) => ({ idx, done: completedIds?.has(s.id) ?? false }))
      .filter((x) => !x.done && x.idx !== selectedIndex);

    const fallback = segments
      .map((_, idx) => idx)
      .filter((idx) => idx !== selectedIndex);

    const pool =
      uncompleted.length > 0
        ? uncompleted.map((x) => x.idx)
        : fallback.length > 0
          ? fallback
          : [0];

    const targetIndex = pool[Math.floor(Math.random() * pool.length)];

    // Center of targetIndex slice sits at (targetIndex + 0.5) * sliceAngle clockwise from 12 o'clock.
    // To land that center directly under the top pointer (0 deg), final rotation mod 360 must equal:
    // (360 - (targetIndex + 0.5) * sliceAngle) mod 360
    const targetMod = (360 - (targetIndex + 0.5) * sliceAngle + 360) % 360;
    const currentMod = ((rotation % 360) + 360) % 360;
    const deltaMod = (targetMod - currentMod + 360) % 360;
    const extraSpins = 4 * 360;
    const jitter = (Math.random() - 0.5) * Math.min(sliceAngle * 0.35, 10);
    const nextRotation = rotation + extraSpins + deltaMod + jitter;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    setRotation(nextRotation);

    if (prefersReducedMotion) {
      onSelectIndex(targetIndex);
      return;
    }

    setIsSpinning(true);
    timeoutRef.current = window.setTimeout(() => {
      setIsSpinning(false);
      onSelectIndex(targetIndex);
    }, 3100);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative flex items-center justify-center">
        {/* Top pointer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-2.5 left-1/2 z-10 -translate-x-1/2"
        >
          <svg width="24" height="22" viewBox="0 0 24 22" fill="none">
            <path
              d="M12 21L2 3C1.4 1.9 2.2 0.5 3.5 0.5H20.5C21.8 0.5 22.6 1.9 22 3L12 21Z"
              fill={isSky ? '#0284c7' : '#f5b762'}
              stroke={isSky ? '#ffffff' : '#080b12'}
              strokeWidth="1.5"
            />
          </svg>
        </div>

        {/* Spinning SVG Wheel */}
        <div
          className={`h-[228px] w-[228px] rounded-full border-2 p-1 sm:h-[244px] sm:w-[244px] ${
            isSky
              ? 'border-sky-300 bg-white shadow-[0_12px_32px_rgba(37,99,166,0.14)]'
              : 'border-amber-400/50 bg-[#0b0f18] shadow-[0_14px_34px_rgba(0,0,0,0.45)]'
          }`}
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: isSpinning
              ? 'transform 3.1s cubic-bezier(0.12, 0.86, 0.18, 1)'
              : 'none',
          }}
        >
          <svg
            viewBox="0 0 240 240"
            className="h-full w-full select-none"
            role="img"
            aria-label="Ruleta interactiva"
          >
            {segments.map((seg, idx) => {
              const startDeg = idx * sliceAngle;
              const endDeg = (idx + 1) * sliceAngle;
              const midDeg = startDeg + sliceAngle / 2;
              const isSelected = !isSpinning && selectedIndex === idx;
              const isDone = completedIds?.has(seg.id) ?? false;

              const labelPos = polarToCartesian(120, 120, 78, midDeg);
              const subPos = polarToCartesian(120, 120, 56, midDeg);

              const sliceFill = isSky
                ? isSelected
                  ? '#fef3c7'
                  : SKY_SLICE_FILLS[idx % SKY_SLICE_FILLS.length]
                : isSelected
                  ? '#3b2c18'
                  : SLICE_FILLS[idx % SLICE_FILLS.length];

              const sliceStroke = isSky
                ? isSelected
                  ? '#0284c7'
                  : '#bae6fd'
                : isSelected
                  ? '#f5b762'
                  : 'rgba(255,255,255,0.14)';

              const textFill = isSky
                ? isSelected
                  ? '#0369a1'
                  : isDone
                    ? '#047857'
                    : '#1e293b'
                : isSelected
                  ? '#fde68a'
                  : isDone
                    ? '#6ee7b7'
                    : '#f4f1ea';

              const badgeFill = isSky
                ? isSelected
                  ? '#b45309'
                  : '#64748b'
                : isSelected
                  ? '#f5b762'
                  : '#94a3b8';

              return (
                <g
                  key={seg.id}
                  onClick={() => {
                    if (!isSpinning) onSelectIndex(idx);
                  }}
                  className="cursor-pointer"
                >
                  <path
                    d={buildSlicePath(120, 120, 114, startDeg, endDeg)}
                    fill={sliceFill}
                    stroke={sliceStroke}
                    strokeWidth={isSelected ? '2' : '1'}
                  />
                  <text
                    x={labelPos.x}
                    y={labelPos.y}
                    textAnchor="middle"
                    dominantBaseline="central"
                    transform={`rotate(${midDeg}, ${labelPos.x}, ${labelPos.y})`}
                    fill={textFill}
                    fontSize="13"
                    fontWeight="600"
                    style={{ fontVariantNumeric: 'tabular-nums' }}
                  >
                    {seg.shortLabel}
                  </text>
                  {seg.badgeText && (
                    <text
                      x={subPos.x}
                      y={subPos.y}
                      textAnchor="middle"
                      dominantBaseline="central"
                      transform={`rotate(${midDeg}, ${subPos.x}, ${subPos.y})`}
                      fill={badgeFill}
                      fontSize="9"
                      fontWeight="500"
                    >
                      {seg.badgeText}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Center hub */}
            <circle
              cx="120"
              cy="120"
              r="22"
              fill={isSky ? '#ffffff' : '#0f1420'}
              stroke={isSky ? '#0284c7' : '#f5b762'}
              strokeWidth="2"
            />
            <circle
              cx="120"
              cy="120"
              r="6"
              fill={isSky ? '#0284c7' : '#f5b762'}
            />
          </svg>
        </div>
      </div>

      <button
        type="button"
        onClick={handleSpin}
        disabled={isSpinning}
        className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl px-5 py-2 text-sm font-semibold transition-colors disabled:cursor-wait disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer ${
          isSky
            ? 'bg-sky-600 text-white shadow-sm hover:bg-sky-700'
            : 'bg-amber-400 text-[#0b0f18] hover:bg-amber-300'
        }`}
      >
        <RotateCw
          className={`h-4 w-4 ${isSpinning ? 'animate-spin' : ''}`}
          aria-hidden="true"
        />
        <span>{isSpinning ? 'Girando...' : buttonLabel}</span>
      </button>
    </div>
  );
}
