// Data for the two chart cards in the Intro section.
// `sizeBy: "equal"` gives every slice the same angle (used for proficiency
// levels, which are not shares of a whole). `sizeBy: "value"` sizes slices
// by their share of the total (used when values sum to 100).

export const stackCharts = [
  {
    id: "skills",
    title: "Skills",
    subtitle: "Developer",
    tone: "orange",
    variant: "pie",
    sizeBy: "equal",
    slices: [
      { label: "JavaScript", value: 92, color: "#2563eb" },
      { label: "React", value: 84, color: "#0ea5e9" },
      { label: "Node.js", value: 78, color: "#14b8a6" },
      { label: "SQL", value: 70, color: "#e5e7eb" },
      { label: "CSS", value: 96, color: "#374151" },
    ],
  },
  {
    id: "creativity",
    title: "Creativity",
    subtitle: "Designer",
    tone: "lime",
    variant: "donut",
    sizeBy: "value",
    slices: [
      { label: "UI design", value: 32, color: "#8b5cf6" },
      { label: "Branding", value: 24, color: "#fbbf24" },
      { label: "Motion", value: 12, color: "#f43f5e" },
      { label: "Illustration", value: 8, color: "#2dd4bf" },
      { label: "UX design", value: 24, color: "#0ea5e9" },
    ],
  },
];
