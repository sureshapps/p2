// Monthly scores out of 100 for the Intro performance card.
// `color` is the line and legend colour; `badge` is the value-label fill;
// `badgeText` is the value-label text colour.

export const performanceChart = {
  title: "Performance",
  subtitle: "Monthly scores out of 100",
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
  series: [
    { name: "Developer", color: "#f46c38", badge: "#c2410c", badgeText: "#ffffff", values: [68, 72, 83, 90, 80, 81, 88] },
    { name: "Designer", color: "#ffffff", badge: "#ffffff", badgeText: "#151312", values: [45, 41, 53, 65, 59, 49, 54], dashed: true },
  ],
};
