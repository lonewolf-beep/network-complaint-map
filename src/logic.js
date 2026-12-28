'use strict';

/** Severity weight per complaint type. */
const WEIGHTS = Object.freeze({ 'No signal': 3, 'Call drop': 2, 'Slow data': 1 });

/** Approximate position of each area on a 100x100 schematic of Dhaka. */
const AREAS = Object.freeze({
  Uttara: [52, 10], Mirpur: [30, 32], Gulshan: [66, 36], Mohammadpur: [22, 55],
  Dhanmondi: [34, 66], Motijheel: [62, 76], Jatrabari: [80, 90],
});

/** Deterministic sample data, so results are reproducible. */
function sampleComplaints(count = 300, seed = 7) {
  let state = seed;
  const random = () => (state = (state * 16807) % 2147483647) / 2147483647;
  const pick = (list) => list[Math.floor(random() * list.length)];
  return Array.from({ length: count }, () => ({
    area: pick(Object.keys(AREAS)),
    type: pick(Object.keys(WEIGHTS)),
  }));
}

/** Group complaints by area and rank by total severity (highest first). */
function rankAreas(complaints, type = 'All') {
  const totals = new Map(
    Object.keys(AREAS).map((area) => [area, { area, count: 0, score: 0 }]),
  );
  for (const complaint of complaints) {
    const row = totals.get(complaint.area);
    const weight = WEIGHTS[complaint.type];
    if (!row || !weight || (type !== 'All' && complaint.type !== type)) continue;
    row.count += 1;
    row.score += weight;
  }
  return [...totals.values()].sort(
    (a, b) => b.score - a.score || a.area.localeCompare(b.area),
  );
}

if (typeof module !== 'undefined') {
  module.exports = { WEIGHTS, AREAS, sampleComplaints, rankAreas };
}
