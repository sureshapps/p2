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

      {/* Performance card: same dark style as the project cards */}
      <div className="w-full stagger-reveal">
        <article className="group relative rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-white/10 bg-[#1c1a19]/80 backdrop-blur-xl shadow-md transition-all duration-500 hover:bg-[#1c1a19] hover:border-[#f46c38]/40 hover:shadow-2xl hover:shadow-[#f46c38]/10 flex flex-col gap-6 overflow-hidden">
          <header>
            <h2 className="text-white font-bold text-xl sm:text-2xl tracking-tight">
              {performanceChart.title}
            </h2>
            <p className="text-[#998f8f] text-sm sm:text-base mt-1">
              {performanceChart.subtitle}
            </p>
          </header>

          <ul className="flex flex-wrap gap-2">
            {performanceChart.series.map((s) => (
              <li
                key={s.name}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium text-white/80 bg-white/5 border border-white/10"
              >
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.color }} aria-hidden="true" />
                {s.name}
              </li>
            ))}
          </ul>

          <div className="text-white/70">
            <LineChart
              labels={performanceChart.labels}
              series={performanceChart.series}
              label={`Line chart of monthly scores out of 100, January to July. ${performanceChart.series
                .map((s) => `${s.name}: ${s.values.join(", ")}`)
                .join(". ")}.`}
            />
          </div>
        </article>
      </div>
    </section>
  );
});

export default Intro;
