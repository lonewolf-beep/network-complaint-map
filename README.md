# Network Complaint Map

A small web app that ranks areas of Dhaka by network complaints,
to answer one question: where should engineers go first?

## Why I made this
Slow data, call drops and missing signal are problems many of us
know well. Counting complaints alone isn't enough, because having
no signal is worse than having slow internet. I wanted to try
ranking areas by how serious their complaints are.

## Features
- Schematic map of 7 areas: Uttara, Mirpur, Gulshan, Mohammadpur,
  Dhanmondi, Motijheel and Jatrabari
- Bigger circles mean higher severity
- Top three areas are marked in red
- Filter by complaint type
- Ranked list with complaint counts and scores

## How it works
1. Generates 300 sample complaints
2. Gives each one points: No signal = 3, Call drop = 2,
   Slow data = 1
3. Adds up the points for each area
4. Sorts the areas (ties go alphabetically)
5. Draws the map and list

## About the data
All data is **synthetic**. It is created by a seeded pseudorandom
number generator (Park–Miller, a type of Lehmer generator).

Each number comes from the previous one:

    next = (previous × 16807) mod 2147483647

The result is scaled to pick an area and a complaint type. The seed
is fixed at 7, so the same 300 complaints are generated every time,
which makes demos and testing consistent.

There is no live data pipeline. Differences between areas are random,
so the ranking says nothing about real network quality.

## Built with
HTML, CSS, JavaScript and SVG (for drawing the map), with no
external libraries.

## Project structure
- `index.html`: the page
- `src/logic.js`: sample data and ranking
- `src/app.js`: map, list and filter
- `src/styles.css`: styling
- `tests/logic.test.js`: tests

## How to run
Download the project, extract it and open `index.html`
in a browser on a computer.

## Tests
With Node.js 18 or later, run `npm test`. The 5 tests check
severity ranking, filtering, unknown areas, empty input and
reproducible sample data.

## Limitations
- Map positions are approximate
- The point values are my assumptions
- Doesn't account for how many subscribers each area has
- No dates, so it can't show trends
- No machine learning, only a scoring rule

## What I'd like to add
- Real complaint data through an API
- Complaints per 1,000 subscribers
- Input for new complaints
- A model to predict complaint spikes
