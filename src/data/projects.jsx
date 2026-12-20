import {
  FaReact,
  FaNodeJs,
  FaBootstrap,
  FaHtml5,
  FaCss3Alt,
  FaServer,
} from "react-icons/fa";
import { RiNextjsLine, RiTailwindCssFill } from "react-icons/ri";
import {
  SiFirebase,
  SiTypescript,
  SiJavascript,
  SiRedux,
  SiPostgresql,
  SiMongodb,
  SiVite,
  SiPhp,
} from "react-icons/si";
import React from "react";

export const projects = [
  {
    id: 1,
    link: "https://thesun.my/",
    pic: "thesun.webp",
    heading: "The Sun Malaysia",
    discr: "Daily News Portal",
    tags: [
      { name: "Vite", icon: <SiVite color="#646CFF" /> },
      { name: "Tailwind", icon: <RiTailwindCssFill color="#06B6D4" /> },
      { name: "REST API", icon: <FaServer color="#F46C38" /> },
    ],
  },
  {
    id: 2,
    link: "https://sekolah.suresh.app/",
    pic: "sekolah.webp",
    heading: "M'ysia School Directory",
    discr: "Explore 10,230 schools across Malaysia in one searchable directory.",
    tags: [
      { name: "HTML", icon: <FaHtml5 color="#E34F26" /> },
      { name: "PHP", icon: <SiPhp color="#777BB4" /> },
      { name: "REST API", icon: <FaServer color="#F46C38" /> },
    ],
  },
  {
    id: 3,
    link: "https://quiz-sooty-sigma-47.vercel.app/homepage",
    pic: "project2.png",
    heading: "Quiz App",
    discr: "A Simple Quiz Application",
    tags: [
      { name: "Firebase", icon: <SiFirebase color="#FFCA28" /> },
      { name: "React", icon: <FaReact color="#61DAFB" /> },
      { name: "Tailwind", icon: <RiTailwindCssFill color="#06B6D4" /> },
    ],
  },
  {
    id: 4,
    link: "https://university-portal-rouge.vercel.app/admin",
    pic: "image.png",
    heading: "University Portal",
    discr: "VU University Portal",
    tags: [
      { name: "TypeScript", icon: <SiTypescript color="#3178C6" /> },
      { name: "React", icon: <FaReact color="#61DAFB" /> },
      { name: "Firebase", icon: <SiFirebase color="#FFCA28" /> },
    ],
  },
  // Placeholders for future projects
  {
    id: 5,
    link: "https://ramadan-time-two.vercel.app/",
    pic: "ramadan.png",
    heading: "Ramadan Time",
    discr: "GPS-powered Ramadan companion app.",
    tags: [
      { name: "React", icon: <FaReact color="#61DAFB" /> },
      { name: "Tailwind", icon: <RiTailwindCssFill color="#06B6D4" /> },
    ],
  },
  {
    id: 6,
    link: "https://e-commerce-product-page-beta-sand.vercel.app/",
    pic: "project1.png",
    heading: "Simple E-Commerce Page",
    discr: "Product Listing + Add to Cart",
    tags: [
      { name: "React", icon: <FaReact color="#61DAFB" /> },
      { name: "Tailwind", icon: <RiTailwindCssFill color="#06B6D4" /> },
      { name: "JS", icon: <SiJavascript color="#F7DF1E" /> },
    ],
  }
];
