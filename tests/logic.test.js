'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { AREAS, sampleComplaints, rankAreas } = require('../src/logic');

const data = [
  { area: 'Uttara', type: 'No signal' },
  { area: 'Mirpur', type: 'Slow data' },
  { area: 'Mirpur', type: 'Slow data' },
  { area: 'Unknown', type: 'Call drop' },
];

test('ranks by severity, not just count', () => {
  assert.strictEqual(rankAreas(data)[0].area, 'Uttara');
});
test('filters by complaint type', () => {
  assert.strictEqual(rankAreas(data, 'Slow data')[0].count, 2);
});
test('ignores unknown areas', () => {
  const total = rankAreas(data).reduce((sum, row) => sum + row.count, 0);
  assert.strictEqual(total, 3);
});
test('returns every area for empty input', () => {
  assert.strictEqual(rankAreas([]).length, Object.keys(AREAS).length);
});
test('sample data is reproducible', () => {
  assert.deepStrictEqual(sampleComplaints(20), sampleComplaints(20));
});
