import React from "react";

const W = 600;
const H = 320;
const PAD = { top: 34, right: 28, bottom: 48, left: 52 };
const plotW = W - PAD.left - PAD.right;
const plotH = H - PAD.top - PAD.bottom;

/** Smooth curve through points (Catmull-Rom converted to cubic Bezier). */
function smoothPath(points) {
  if (points.length < 2) return "";
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] || points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] || p2;
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${c1x} ${c1y} ${c2x} ${c2y} ${p2.x} ${p2.y}`;
  }
  return d;
}

/**
 * Multi-series line chart drawn as SVG, with value badges on each point.
 * The card's legend and the aria-label carry the same data for assistive tech.
 *
 * @param {Object} props
 * @param {string[]} props.labels X-axis labels, one per point.
 * @param {{name: string, color: string, values: number[], dashed?: boolean}[]} props.series
 * @param {number} [props.max=100] Top of the Y axis.
 * @param {number[]} [props.ticks] Y-axis gridline values.
 * @param {string} props.label Accessible description of the chart.
 */
function LineChart({ labels, series, max = 100, ticks = [0, 25, 50, 75, 100], label }) {
  const x = (i) => PAD.left + (plotW * i) / (labels.length - 1);
  const y = (v) => PAD.top + plotH - (plotH * v) / max;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={label}
      className="chart-in w-full h-auto overflow-visible"
    >
      {ticks.map((t) => (
        <g key={t}>
          <line
            x1={PAD.left}
            x2={W - PAD.right}
            y1={y(t)}
            y2={y(t)}
            stroke="currentColor"
            strokeOpacity="0.1"
            strokeWidth="1.5"
          />
          <text
            x={PAD.left - 14}
            y={y(t)}
            textAnchor="end"
            dominantBaseline="middle"
            fontSize="18"
            fontWeight="700"
            fill="currentColor"
          >
            {t}
          </text>
        </g>
      ))}

      {labels.map((text, i) => (
        <text
          key={text}
          x={x(i)}
          y={H - PAD.bottom + 30}
          textAnchor="middle"
          fontSize="16"
          fontWeight="700"
          fill="currentColor"
        >
          {text}
        </text>
      ))}

      {series.map((s) => {
        const points = s.values.map((v, i) => ({ x: x(i), y: y(v) }));
        return (
          <g key={s.name}>
            <path
              d={smoothPath(points)}
              fill="none"
              stroke={s.color}
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={s.dashed ? "10 7" : undefined}
            />
            {points.map((p, i) => (
              <circle
                key={i}
                cx={p.x}
                cy={p.y}
                r="6"
                fill="#ffffff"
                stroke={s.color}
                strokeWidth="3"
              />
            ))}
            {points.map((p, i) => (
              <g
                key={`badge-${i}`}
                transform={`translate(${p.x} ${p.y + (s.badgeBelow ? 30 : -30)})`}
              >
                <rect x="-22" y="-15" width="44" height="28" rx="8" fill={s.badge || s.color} />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="16"
                  fontWeight="800"
                  fill={s.badgeText || "#ffffff"}
                >
                  {s.values[i]}
                </text>
              </g>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

export default LineChart;
