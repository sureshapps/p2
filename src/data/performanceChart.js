// Monthly scores out of 100 for the Intro performance card.

export const performanceChart = {
  title: "Performance",
  subtitle: "Monthly scores out of 100",
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
  series: [
    { name: "Developer", color: "#6d28d9", values: [68, 72, 83, 90, 80, 81, 88] },
    { name: "Designer", color: "#0369a1", values: [45, 41, 53, 65, 59, 49, 54], dashed: true },
  ],
};
