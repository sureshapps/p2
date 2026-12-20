// Yearly scores out of 100, 2011–2026, for the Intro performance card.
// PLACEHOLDER values: replace with real scores. Developer peaks after 2020.
// `color` is the line and legend colour; `badge` is the value-label fill;
// `badgeText` is the value-label text colour; `badgeBelow` puts labels under the points.

export const performanceChart = {
  title: "Performance",
  subtitle: "Yearly scores out of 100, 2011–2026",
  labels: ["2011", "2012", "2013", "2014", "2015", "2016", "2017", "2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025", "2026"],
  series: [
    {
      name: "Developer",
      color: "#f46c38",
      badge: "#c2410c",
      badgeText: "#ffffff",
      values: [46, 50, 55, 58, 63, 68, 72, 76, 79, 84, 91, 94, 96, 95, 97, 96],
    },
    {
      name: "Designer",
      color: "#ffffff",
      badge: "#ffffff",
      badgeText: "#151312",
      badgeBelow: true,
      dashed: true,
      values: [42, 45, 48, 52, 55, 58, 61, 60, 63, 66, 68, 70, 69, 72, 73, 75],
    },
  ],
};
