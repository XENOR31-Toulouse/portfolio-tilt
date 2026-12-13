/** « 2025 — 2026 » → « 2025 → 2026 » ; « 2024 — en cours » → « 2024 » + en cours. */
export function period(date?: string) {
  const [start = "", end] = (date ?? "").split(/\s+[—–-]\s+/);
  const live = /en cours/i.test(end ?? "");
  return { label: end && !live ? `${start} → ${end}` : start, live };
}

/** Année de fin, pour le tri (un projet en cours passe en tête). */
export function endYear(date?: string) {
  const { live } = period(date);
  if (live) return 9999;
  const years = (date ?? "").match(/\d{4}/g) ?? ["0"];
  return Number(years[years.length - 1]);
}
