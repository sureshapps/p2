import React from "react";
import Heading from "../Components/Heading";

const Experience = React.forwardRef(function Experience(props, ref) {
  return (
    <section ref={ref} data-name="Experience" className="scroll-mt-28">
      <div>
        <Heading FWord="THE" LWord="JOURNEY" />
      </div>
      <div className="mt-10 stagger-reveal">
        <div className="bg-[#c5ff41] rounded-[2rem] p-4 md:p-6 shadow-xl shadow-[#c5ff41]/10">
          <img
            src="/journey.webp"
            alt="Career journey from Designer to Developer: seven milestones from System Support Engineer (Internship) at Shinjiru Technology in 2011 to Principal IT Developer at JomKumpul in 2024."
            loading="lazy"
            className="w-full h-auto rounded-2xl"
          />
        </div>
      </div>
    </section>
  );
});

export default Experience;
