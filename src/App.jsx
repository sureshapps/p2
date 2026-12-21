import "./App.css";
import { useCallback, useEffect, useRef, useState } from "react";
import Navbar from "./Components/Navbar";
import Sidebar from "./Components/Sidebar";
import Intro from "./Section/Intro";
import RecentProjects from "./Section/RecentProjects";
import Experience from "./Section/Experience";
import Skills from "./Section/Skills";
import Contact from "./Section/Contact";
import Footer from "./Section/Footer";
import GradualBlur from "./Components/GradualBlur";

function App() {
  const [isNavDocked, setIsNavDocked] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const introRef = useRef(null);
  const projectsRef = useRef(null);
  const experienceRef = useRef(null);
  const skillsRef = useRef(null);
  const contactRef = useRef(null);
  const scrollToSection = useCallback((sectionRef) => {
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsNavDocked(window.scrollY > 120);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionRefs = [
      introRef,
      projectsRef,
      experienceRef,
      skillsRef,
      contactRef,
    ];
    const elements = sectionRefs
      .map((sectionRef) => sectionRef.current)
      .filter(Boolean);
    if (!elements.length) return;

    elements.forEach((element, index) => {
      element.classList.add("reveal-section");
      element.style.setProperty("--reveal-delay", `${index * 90}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            // Logic for Navbar active state
            const idMap = {
              "Intro": "home",
              "RecentProjects": "projects",
              "Experience": "experience",
              "Skills": "skills",
              "Contact": "contact"
            };
            const componentName = entry.target.tagName === 'SECTION' ? entry.target.getAttribute('data-name') : '';
            if (idMap[componentName]) {
              setActiveSection(idMap[componentName]);
            }
          }
        });
      },
      { threshold: 0.3 }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex flex-col lg:items-center relative min-h-screen">

      <div
        // Phones: fixed dock at the bottom of the screen, clear of the home indicator.
        // Desktop (lg+): the floating side/top nav as before.
        className={`fixed inset-x-0 bottom-0 z-50 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] flex justify-center lg:inset-auto lg:pb-0 lg:pt-0 lg:transition-all lg:duration-500 lg:ease-out lg:fixed lg:bottom-auto lg:left-0 lg:w-1/4 ${isNavDocked
          ? "lg:left-auto lg:right-6 lg:top-1/2 lg:w-auto lg:px-0 lg:justify-end lg:-translate-y-1/2"
          : "lg:top-4 lg:left-0 lg:right-0 lg:w-full lg:px-4 lg:justify-center lg:translate-y-0"
          }`}
      >
        <Navbar
          isDocked={isNavDocked}
          activeSection={activeSection}
          onHomeClick={() => scrollToSection(introRef)}
          onProjectsClick={() => scrollToSection(projectsRef)}
          onExperienceClick={() => scrollToSection(experienceRef)}
          onSkillsClick={() => scrollToSection(skillsRef)}
          onContactClick={() => scrollToSection(contactRef)}
        />
      </div>
      <div className="pt-2 pb-28 lg:pt-24 lg:pb-0 flex flex-col sm:max-w-4/5 xl:flex-row lg:max-w-full xl:max-w-[85%] 2xl:max-w-[1240px] gap-12 lg:gap-14 w-full">
        <div className="w-full xl:w-[340px] 2xl:w-[350px] shrink-0 max-w-[90%] m-auto lg:m-0">
          <Sidebar />
        </div>
        <div className="flex flex-col gap-10 md:gap-20 flex-1 min-w-0 max-w-[90%] m-auto lg:max-w-none">
          <Intro ref={introRef} />
          <RecentProjects ref={projectsRef} />
          <Experience ref={experienceRef} />
          <Skills ref={skillsRef} />
          <Contact ref={contactRef} />
        </div>
      </div>
      <div>
        <Footer />
      </div>

      {/* Bottom gradual blur for smooth page footer overlay */}
      <GradualBlur
        target="page"
        position="bottom"
        height="10rem"
        strength={2.5}
        divCount={8}
        curve="bezier"
        zIndex={40}
      />
    </div>
  );
}

export default App;
