// Monthly scores out of 100 for the Intro performance card.
// `color` is the line and legend colour; `badge` is the value-label fill.

export const performanceChart = {
  title: "Performance",
  subtitle: "Monthly scores out of 100",
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
  series: [
    { name: "Developer", color: "#a78bfa", badge: "#7c3aed", values: [68, 72, 83, 90, 80, 81, 88] },
    { name: "Designer", color: "#38bdf8", badge: "#0369a1", values: [45, 41, 53, 65, 59, 49, 54], dashed: true },
  ],
};
