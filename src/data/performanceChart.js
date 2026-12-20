// Scores out of 100 by period, for the Intro performance card.
// PLACEHOLDER values: each is the average of that period's yearly scores.
// Replace with real scores. Developer peaks after 2020.
// `color` is the line and legend colour; `badge` is the value-label fill;
// `badgeText` is the value-label text colour; `badgeBelow` puts labels under the points.

export const performanceChart = {
  title: "Performance",
  subtitle: "Average scores out of 100, by period",
  labels: ["2011–2013", "2014–2017", "2018–2021", "2022–2025", "2026"],
  series: [
    {
      name: "Developer",
      color: "#f46c38",
      badge: "#c2410c",
      badgeText: "#ffffff",
      values: [50, 65, 83, 96, 96],
    },
    {
      name: "Designer",
      color: "#ffffff",
      badge: "#ffffff",
      badgeText: "#151312",
      badgeBelow: true,
      dashed: true,
      values: [45, 57, 64, 71, 75],
    },
  ],
};
