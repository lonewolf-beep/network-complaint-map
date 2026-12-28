# Network Complaint Map

Ranks Dhaka areas by network complaint severity to suggest where engineers should go first.
Independent student prototype built with AI assistance. All data is synthetic.

## Run
Open `index.html` in a browser.

## Test
`npm test` (Node 18 or later)

## Scoring
No signal = 3, Call drop = 2, Slow data = 1. These weights are assumptions.

## Structure
- `src/logic.js`: data and ranking (no DOM, unit tested)
- `src/app.js`: rendering
- `tests/`: unit tests

## Limitations
Schematic positions, no timestamps, and no adjustment for subscribers per area.
