import React from "react";
import Heading from "../Components/Heading";

const Experience = React.forwardRef(function Experience(props, ref) {
  return (
    <section ref={ref} data-name="Experience" className="scroll-mt-28">
      <div>
        <Heading FWord="THE" LWord="JOURNEY" />
      </div>
      <div className="mt-10 stagger-reveal">
        <article className="group relative rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-white/10 bg-[#1c1a19]/80 backdrop-blur-xl shadow-md transition-all duration-500 hover:bg-[#1c1a19] hover:border-[#f46c38]/40 hover:shadow-2xl hover:shadow-[#f46c38]/10 overflow-hidden">
          <img
            src="/journey.webp"
            alt="Career journey from Designer to Developer: seven milestones from System Support Engineer (Internship) at Shinjiru Technology in 2011 to Principal IT Developer at JomKumpul in 2024."
            loading="lazy"
            className="w-full h-auto rounded-xl sm:rounded-2xl"
          />
        </article>
      </div>
    </section>
  );
});

export default Experience;
