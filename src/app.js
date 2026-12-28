'use strict';

(() => {
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const complaints = sampleComplaints();
  const filter = document.querySelector('#type');
  const map = document.querySelector('#map');
  const list = document.querySelector('#ranking');

  function svg(tag, attributes, text = '') {
    const element = document.createElementNS(SVG_NS, tag);
    Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
    element.textContent = text;
    return element;
  }

  function render() {
    const rows = rankAreas(complaints, filter.value);
    const max = Math.max(1, rows[0].score);
    map.replaceChildren();
    list.replaceChildren();
    rows.forEach((row, index) => {
      const [x, y] = AREAS[row.area];
      const radius = 3 + 7 * Math.sqrt(row.score / max);
      map.append(
        svg('circle', { cx: x, cy: y, r: radius, class: index < 3 ? 'urgent' : 'normal' }),
        svg('text', { x, y: y + 1.2 }, row.area),
      );
      const item = document.createElement('li');
      item.textContent = `${row.area}: ${row.count} complaints, severity ${row.score}`;
      list.append(item);
    });
  }

  ['All', ...Object.keys(WEIGHTS)].forEach((name) => filter.add(new Option(name)));
  filter.addEventListener('change', render);
  render();
})();
