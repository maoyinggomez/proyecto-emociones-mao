import React from 'react';
import { EMOTIONS } from '../data/neuroData.js';

export default function RadarProfile({ scores, selectedEmotionId, onSelectEmotion }) {
  const size = 264;
  const cx = size / 2;
  const cy = size / 2;
  const maxR = 82;
  const count = EMOTIONS.length;

  const pointAt = (index, ratio) => {
    const angle = -Math.PI / 2 + (index * 2 * Math.PI) / count;
    return {
      x: cx + Math.cos(angle) * maxR * ratio,
      y: cy + Math.sin(angle) * maxR * ratio,
    };
  };

  const rings = [0.25, 0.5, 0.75, 1.0];
  const dataPoints = EMOTIONS.map((emo, i) => pointAt(i, Math.max(0.12, scores[emo.id] || 0)));
  const polygonStr = dataPoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-[264px] mx-auto select-none">
      <defs>
        <radialGradient id="radar-fill" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.16" />
        </radialGradient>
      </defs>

      {rings.map((r) => {
        const pts = EMOTIONS.map((_, i) => pointAt(i, r))
          .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
          .join(' ');
        return (
          <polygon
            key={r}
            points={pts}
            fill="none"
            stroke="rgba(125, 211, 252, 0.15)"
            strokeWidth="1"
          />
        );
      })}

      {EMOTIONS.map((emo, i) => {
        const outer = pointAt(i, 1);
        return (
          <line
            key={emo.id}
            x1={cx}
            y1={cy}
            x2={outer.x}
            y2={outer.y}
            stroke="rgba(125, 211, 252, 0.16)"
            strokeWidth="1"
          />
        );
      })}

      <polygon
        points={polygonStr}
        fill="url(#radar-fill)"
        stroke="#38bdf8"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {EMOTIONS.map((emo, i) => {
        const pt = dataPoints[i];
        const lbl = pointAt(i, 1.25);
        const isSelected = selectedEmotionId === emo.id;
        return (
          <g
            key={emo.id}
            className="cursor-pointer"
            onClick={() => onSelectEmotion?.(emo.id)}
          >
            <circle
              cx={pt.x}
              cy={pt.y}
              r={isSelected ? 6 : 4}
              fill={emo.colorHex}
              stroke="#ffffff"
              strokeWidth={isSelected ? 2 : 1.1}
            />
            <text
              x={lbl.x}
              y={lbl.y}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="9.8"
              fontWeight={isSelected ? '700' : '500'}
              fill={isSelected ? emo.colorHex : '#cbd5e1'}
            >
              {emo.shortName}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
