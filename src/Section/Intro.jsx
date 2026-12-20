import React from "react";
import Heading from "../Components/Heading";
import Paragraph from "../Components/Paragraph";
import LineChart from "../Components/LineChart";
import { performanceChart } from "../data/performanceChart";

const Hstyle = "text-white font-bold text-3xl lg:text-5xl";

const Intro = React.forwardRef(function Intro(props, ref) {
  return (
    <section
      ref={ref}
      data-name="Intro"
      className="scroll-mt-28 flex flex-col w-full gap-8 md:gap-10 items-center md:items-start pt-16 md:pt-0"
    >
      <div>
        <Heading FWord="CREATIVE" LWord="DEVELOPER" />
      </div>

      <div className="md:pr-20 lg:pr-45 text-center md:text-left">
        <Paragraph para="Creative Developer passionate about blending design and technology to transform ideas into visually stunning, interactive, and seamless digital experiences." />
      </div>

      {/* Stats */}
      <div className="flex flex-wrap justify-center md:justify-start w-full gap-8 md:gap-20">
        {[
          { count: "16+", label: "YEARS OF EXPERIENCE" },
          { count: "300+", label: "PROJECTS COMPLETED" },

              ].map((stat, i) => (
          <div key={i} className="flex flex-col items-center md:items-start group">
            <h1 className={`${Hstyle} group-hover:text-[#f46c38] transition-colors duration-300`}>
              {stat.count}
            </h1>
            <div className="max-w-[100px] md:max-w-none">
              <Paragraph para={stat.label} />
            </div>
          </div>
        ))}
      </div>

      {/* Performance card (lime) */}
      <div className="w-full stagger-reveal">
        <article className="rounded-[2rem] bg-[#c5ff41] text-[#151312] p-8 md:p-10 flex flex-col gap-6 shadow-xl shadow-[#c5ff41]/10 transition-all duration-500 hover:scale-[1.01]">
          <header>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-none">
              {performanceChart.title}
            </h2>
            <p className="text-base font-medium mt-2 text-[#151312]/75">
              {performanceChart.subtitle}
            </p>
          </header>

          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-base font-semibold">
            {performanceChart.series.map((s) => (
              <li key={s.name} className="flex items-center gap-2" style={{ color: s.color }}>
                <span className="h-3 w-3 rounded-full" style={{ backgroundColor: s.color }} aria-hidden="true" />
                {s.name}
              </li>
            ))}
          </ul>

          <LineChart
            labels={performanceChart.labels}
            series={performanceChart.series}
            label={`Line chart of monthly scores out of 100, January to July. ${performanceChart.series
              .map((s) => `${s.name}: ${s.values.join(", ")}`)
              .join(". ")}.`}
          />
        </article>
      </div>
    </section>
  );
});

export default Intro;
