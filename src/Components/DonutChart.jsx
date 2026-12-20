import React from "react";

const VIEW = 200;
const CENTER = VIEW / 2;
// Gap between neighbouring slices, in SVG units. Shows the card colour through.
const GAP = 2;

// A pie is one stroke as wide as its radius, so it fills the whole disc.
// A donut is a thinner ring around an empty centre.
const GEOMETRY = {
  pie: { r: 48, strokeWidth: 96 },
  donut: { r: 80, strokeWidth: 34 },
};

/**
 * Pie or donut chart drawn as dashed circle segments (no chart library).
 * Decorative: the matching legend carries the data for assistive tech.
 *
 * @param {Object} props
 * @param {{label: string, value: number, color: string}[]} props.slices
 * @param {"pie"|"donut"} [props.variant="donut"]
 * @param {"value"|"equal"} [props.sizeBy="value"] "equal" gives each slice the same angle.
 * @param {number|null} props.activeIndex Slice to emphasise; others are dimmed.
 * @param {(index: number|null) => void} props.onHover
 * @param {(index: number) => void} props.onToggle Click or tap on a slice.
 * @param {string} [props.className] Sizing classes for the svg.
 */
function DonutChart({
  slices,
  variant = "donut",
  sizeBy = "value",
  activeIndex = null,
  onHover,
  onToggle,
  className = "",
}) {
  const { r, strokeWidth } = GEOMETRY[variant];
  const circumference = 2 * Math.PI * r;
  const weights = sizeBy === "equal" ? slices.map(() => 1) : slices.map((s) => s.value);
  const totalWeight = weights.reduce((sum, w) => sum + w, 0);

  const segments = [];
  let cursor = 0;
  slices.forEach((slice, i) => {
    const length = (weights[i] / totalWeight) * circumference;
    segments.push({
      slice,
      index: i,
      dash: Math.max(length - GAP, 0),
      start: cursor + GAP / 2,
    });
    cursor += length;
  });

  const active = activeIndex !== null ? slices[activeIndex] : null;

  return (
    <svg
      viewBox={`0 0 ${VIEW} ${VIEW}`}
      aria-hidden="true"
      focusable="false"
      className={`chart-in overflow-visible ${className}`}
      onMouseLeave={() => onHover?.(null)}
    >
      {/* Rotate so the first slice starts at 12 o'clock. */}
      <g transform={`rotate(-90 ${CENTER} ${CENTER})`}>
        {segments.map(({ slice, index, dash, start }) => (
          <circle
            key={slice.label}
            cx={CENTER}
            cy={CENTER}
            r={r}
            fill="none"
            stroke={slice.color}
            strokeWidth={strokeWidth}
            strokeDasharray={`${dash} ${circumference}`}
            strokeDashoffset={-start}
            className="transition-opacity duration-300"
            style={{ opacity: activeIndex === null || activeIndex === index ? 1 : 0.35 }}
            onMouseEnter={() => onHover?.(index)}
            onClick={() => onToggle?.(index)}
          />
        ))}
      </g>

      {variant === "donut" && active && (
        <g textAnchor="middle" fill="currentColor" pointerEvents="none">
          <text x={CENTER} y={CENTER - 2} fontSize="26" fontWeight="800">
            {active.value}%
          </text>
          <text x={CENTER} y={CENTER + 18} fontSize="11" fontWeight="600" opacity="0.75">
            {active.label}
          </text>
        </g>
      )}
    </svg>
  );
}

export default DonutChart;
