import React, { useState } from "react";
import DonutChart from "./DonutChart";

const tones = {
  orange: {
    surface: "bg-[#f46c38] text-white shadow-[#f46c38]/10",
    muted: "text-white/90",
  },
  lime: {
    surface: "bg-[#c5ff41] text-[#151312] shadow-[#c5ff41]/10",
    muted: "text-[#151312]/75",
  },
};

/**
 * Accent card with a title, a pie/donut chart and a legend.
 * Hovering or tapping a legend row or slice emphasises that slice.
 */
function ChartCard({
  title,
  subtitle,
  tone = "orange",
  variant = "donut",
  sizeBy = "value",
  slices,
  className = "",
}) {
  const [activeIndex, setActiveIndex] = useState(null);
  const palette = tones[tone];
  const toggle = (index) => setActiveIndex((current) => (current === index ? null : index));

  return (
    <article
      className={`group relative overflow-hidden rounded-[2rem] p-8 md:p-10 flex flex-col gap-6 shadow-xl transition-all duration-500 hover:scale-[1.02] ${palette.surface} ${className}`}
    >
      <header>
        <h2 className="text-4xl md:text-5xl font-extrabold uppercase tracking-tight leading-none">
          {title}
        </h2>
        <p className={`${palette.muted} text-base font-medium mt-2`}>{subtitle}</p>
      </header>

      <div className="flex justify-center">
        <DonutChart
          slices={slices}
          variant={variant}
          sizeBy={sizeBy}
          activeIndex={activeIndex}
          onHover={setActiveIndex}
          onToggle={toggle}
          className="w-44 h-44 md:w-52 md:h-52"
        />
      </div>

      <ul className="mt-auto flex flex-col gap-2.5">
        {slices.map((slice, index) => (
          <li
            key={slice.label}
            onMouseEnter={() => setActiveIndex(index)}
            onMouseLeave={() => setActiveIndex(null)}
            onClick={() => toggle(index)}
            className={`flex items-center justify-between gap-4 cursor-default transition-opacity duration-300 ${
              activeIndex !== null && activeIndex !== index ? "opacity-40" : "opacity-100"
            }`}
          >
            <span className="flex items-center gap-3 text-base font-medium">
              <span
                className="h-2.5 w-2.5 rounded-full shrink-0"
                style={{ backgroundColor: slice.color }}
                aria-hidden="true"
              />
              {slice.label}
            </span>
            <span className="font-bold tabular-nums">{slice.value}%</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default ChartCard;
