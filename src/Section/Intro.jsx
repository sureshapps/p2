import React from "react";
import Heading from "../Components/Heading";
import Paragraph from "../Components/Paragraph";
import ChartCard from "../Components/ChartCard";
import { stackCharts } from "../data/stackCharts";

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

      {/* Chart cards: skills (orange, pie) and creativity (lime, donut) */}
      <div className="flex gap-6 flex-col md:flex-row w-full stagger-reveal">
        {stackCharts.map((chart) => (
          <ChartCard
            key={chart.id}
            className={chart.tone === "orange" ? "w-full md:w-[45%]" : "w-full md:w-[55%]"}
            {...chart}
          />
        ))}
      </div>
    </section>
  );
});

export default Intro;
