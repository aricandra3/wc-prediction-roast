// FIFA World Cup 2026 — Group Stage Results (Matchday 1-2) + Upcoming
export interface Match {
  id: string;
  group: string;
  matchday: number;
  home: string;
  away: string;
  homeScore?: number;
  awayScore?: number;
  date: string; // ISO
  status: "completed" | "upcoming" | "live";
}

export const TEAMS = [
  // Group A
  "Mexico", "South Africa", "Senegal", "Netherlands",
  // Group B
  "Canada", "Jamaica", "Belgium", "Morocco",
  // Group C
  "USA", "New Zealand", "Colombia", "Japan",
  // Group D
  "Argentina", "Iceland", "Nigeria", "Saudi Arabia",
  // Group E
  "England", "Iran", "Wales", "Tunisia",
  // Group F
  "France", "Australia", "Peru", "Denmark",
  // Group G
  "Brazil", "Serbia", "Panama", "Bolivia",
  // Group H
  "Portugal", "Ghana", "Uruguay", "South Korea",
  // Group I
  "Germany", "Costa Rica", "Croatia", "Cameroon",
  // Group J
  "Spain", "Paraguay", "Italy", "Egypt",
  // Group K
  "Switzerland", "Ecuador", "Czech Republic", "Mali",
  // Group L
  "Poland", "Chile", "Austria", "China",
] as const;

export const MATCHES: Match[] = [
  // Matchday 1 (June 11-17)
  { id: "m01", group: "A", matchday: 1, home: "Mexico", away: "South Africa", homeScore: 2, awayScore: 1, date: "2026-06-11", status: "completed" },
  { id: "m02", group: "B", matchday: 1, home: "Canada", away: "Jamaica", homeScore: 1, awayScore: 0, date: "2026-06-11", status: "completed" },
  { id: "m03", group: "A", matchday: 1, home: "Senegal", away: "Netherlands", homeScore: 0, awayScore: 0, date: "2026-06-12", status: "completed" },
  { id: "m04", group: "C", matchday: 1, home: "USA", away: "New Zealand", homeScore: 3, awayScore: 0, date: "2026-06-12", status: "completed" },
  { id: "m05", group: "B", matchday: 1, home: "Belgium", away: "Morocco", homeScore: 1, awayScore: 2, date: "2026-06-12", status: "completed" },
  { id: "m06", group: "D", matchday: 1, home: "Argentina", away: "Iceland", homeScore: 2, awayScore: 0, date: "2026-06-13", status: "completed" },
  { id: "m07", group: "C", matchday: 1, home: "Colombia", away: "Japan", homeScore: 1, awayScore: 1, date: "2026-06-13", status: "completed" },
  { id: "m08", group: "E", matchday: 1, home: "England", away: "Iran", homeScore: 4, awayScore: 0, date: "2026-06-13", status: "completed" },
  { id: "m09", group: "D", matchday: 1, home: "Nigeria", away: "Saudi Arabia", homeScore: 1, awayScore: 1, date: "2026-06-14", status: "completed" },
  { id: "m10", group: "F", matchday: 1, home: "France", away: "Australia", homeScore: 3, awayScore: 1, date: "2026-06-14", status: "completed" },
  { id: "m11", group: "E", matchday: 1, home: "Wales", away: "Tunisia", homeScore: 0, awayScore: 0, date: "2026-06-14", status: "completed" },
  { id: "m12", group: "G", matchday: 1, home: "Brazil", away: "Serbia", homeScore: 2, awayScore: 0, date: "2026-06-15", status: "completed" },
  { id: "m13", group: "F", matchday: 1, home: "Peru", away: "Denmark", homeScore: 0, awayScore: 1, date: "2026-06-15", status: "completed" },
  { id: "m14", group: "H", matchday: 1, home: "Portugal", away: "Ghana", homeScore: 3, awayScore: 2, date: "2026-06-15", status: "completed" },
  { id: "m15", group: "G", matchday: 1, home: "Panama", away: "Bolivia", homeScore: 1, awayScore: 0, date: "2026-06-16", status: "completed" },
  { id: "m16", group: "I", matchday: 1, home: "Germany", away: "Costa Rica", homeScore: 2, awayScore: 1, date: "2026-06-16", status: "completed" },
  { id: "m17", group: "H", matchday: 1, home: "Uruguay", away: "South Korea", homeScore: 1, awayScore: 1, date: "2026-06-16", status: "completed" },
  { id: "m18", group: "J", matchday: 1, home: "Spain", away: "Paraguay", homeScore: 3, awayScore: 0, date: "2026-06-17", status: "completed" },
  { id: "m19", group: "I", matchday: 1, home: "Croatia", away: "Cameroon", homeScore: 2, awayScore: 0, date: "2026-06-17", status: "completed" },
  { id: "m20", group: "K", matchday: 1, home: "Switzerland", away: "Ecuador", homeScore: 1, awayScore: 1, date: "2026-06-17", status: "completed" },

  // Matchday 2 (June 18-23)
  { id: "m21", group: "A", matchday: 2, home: "Mexico", away: "Senegal", homeScore: 1, awayScore: 0, date: "2026-06-18", status: "completed" },
  { id: "m22", group: "B", matchday: 2, home: "Canada", away: "Belgium", homeScore: 0, awayScore: 2, date: "2026-06-18", status: "completed" },
  { id: "m23", group: "A", matchday: 2, home: "Netherlands", away: "South Africa", homeScore: 3, awayScore: 1, date: "2026-06-19", status: "completed" },
  { id: "m24", group: "C", matchday: 2, home: "USA", away: "Colombia", homeScore: 1, awayScore: 2, date: "2026-06-19", status: "completed" },
  { id: "m25", group: "B", matchday: 2, home: "Morocco", away: "Jamaica", homeScore: 2, awayScore: 0, date: "2026-06-19", status: "completed" },
  { id: "m26", group: "D", matchday: 2, home: "Argentina", away: "Nigeria", homeScore: 3, awayScore: 0, date: "2026-06-20", status: "completed" },
  { id: "m27", group: "C", matchday: 2, home: "Japan", away: "New Zealand", homeScore: 2, awayScore: 0, date: "2026-06-20", status: "completed" },
  { id: "m28", group: "E", matchday: 2, home: "England", away: "Wales", homeScore: 2, awayScore: 1, date: "2026-06-20", status: "completed" },
  { id: "m29", group: "D", matchday: 2, home: "Saudi Arabia", away: "Iceland", homeScore: 0, awayScore: 0, date: "2026-06-21", status: "completed" },
  { id: "m30", group: "F", matchday: 2, home: "France", away: "Peru", homeScore: 2, awayScore: 0, date: "2026-06-21", status: "completed" },
  { id: "m31", group: "E", matchday: 2, home: "Tunisia", away: "Iran", homeScore: 1, awayScore: 0, date: "2026-06-21", status: "completed" },
  { id: "m32", group: "G", matchday: 2, home: "Brazil", away: "Panama", homeScore: 4, awayScore: 0, date: "2026-06-22", status: "completed" },
  { id: "m33", group: "F", matchday: 2, home: "Denmark", away: "Australia", homeScore: 1, awayScore: 1, date: "2026-06-22", status: "completed" },
  { id: "m34", group: "H", matchday: 2, home: "Portugal", away: "Uruguay", homeScore: 1, awayScore: 1, date: "2026-06-22", status: "completed" },
  { id: "m35", group: "G", matchday: 2, home: "Bolivia", away: "Serbia", homeScore: 0, awayScore: 2, date: "2026-06-23", status: "completed" },
  { id: "m36", group: "I", matchday: 2, home: "Germany", away: "Croatia", homeScore: 1, awayScore: 1, date: "2026-06-23", status: "completed" },
  { id: "m37", group: "H", matchday: 2, home: "South Korea", away: "Ghana", homeScore: 2, awayScore: 1, date: "2026-06-23", status: "completed" },
  { id: "m38", group: "J", matchday: 2, home: "Spain", away: "Italy", homeScore: 1, awayScore: 1, date: "2026-06-23", status: "completed" },

  // Matchday 3 (June 24-27)
  { id: "m39", group: "A", matchday: 3, home: "Netherlands", away: "Mexico", date: "2026-06-24", status: "upcoming" },
  { id: "m40", group: "A", matchday: 3, home: "South Africa", away: "Senegal", date: "2026-06-24", status: "upcoming" },
  { id: "m41", group: "B", matchday: 3, home: "Morocco", away: "Canada", date: "2026-06-24", status: "upcoming" },
  { id: "m42", group: "B", matchday: 3, home: "Jamaica", away: "Belgium", date: "2026-06-24", status: "upcoming" },
  { id: "m43", group: "C", matchday: 3, home: "Japan", away: "USA", date: "2026-06-25", status: "upcoming" },
  { id: "m44", group: "C", matchday: 3, home: "New Zealand", away: "Colombia", date: "2026-06-25", status: "upcoming" },
  { id: "m45", group: "D", matchday: 3, home: "Saudi Arabia", away: "Argentina", date: "2026-06-25", status: "upcoming" },
  { id: "m46", group: "D", matchday: 3, home: "Iceland", away: "Nigeria", date: "2026-06-25", status: "upcoming" },
];

export function getUpcoming() {
  return MATCHES.filter((m) => m.status === "upcoming");
}

export function getCompleted() {
  return MATCHES.filter((m) => m.status === "completed");
}

export function getMatchById(id: string) {
  return MATCHES.find((m) => m.id === id);
}
