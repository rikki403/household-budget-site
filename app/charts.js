// Hearth & Ledger — hand-drawn SVG charts. No libraries: the spending donut
// is a ring of stroked circles and each budget bar is two SVG rectangles.
// Both take plain numbers and return SVG strings the views drop into place.

const DONUT_SIZE = 220;
const DONUT_RADIUS = 80;
const DONUT_WIDTH = 34;
const DONUT_CIRCUMFERENCE = 2 * Math.PI * DONUT_RADIUS;

// segments: [{ label, color, amount }] in the order they should run
// clockwise from twelve o'clock. centerTop/centerBottom are the two lines
// of text in the middle of the ring, already formatted by the caller.
function donutChart(segments, total, centerTop, centerBottom) {
  const cx = DONUT_SIZE / 2;
  const cy = DONUT_SIZE / 2;
  let offset = 0;
  let rings = '';
  for (const seg of segments) {
    if (!seg.amount || seg.amount <= 0 || total <= 0) continue;
    const frac = seg.amount / total;
    const len = frac * DONUT_CIRCUMFERENCE;
    rings += '<circle cx="' + cx + '" cy="' + cy + '" r="' + DONUT_RADIUS +
      '" fill="none" stroke="' + seg.color + '" stroke-width="' + DONUT_WIDTH +
      '" stroke-dasharray="' + len.toFixed(2) + ' ' + DONUT_CIRCUMFERENCE.toFixed(2) +
      '" stroke-dashoffset="' + (-offset).toFixed(2) +
      '" transform="rotate(-90 ' + cx + ' ' + cy + ')"/>';
    offset += len;
  }
  return '<svg class="donut" viewBox="0 0 ' + DONUT_SIZE + ' ' + DONUT_SIZE +
    '" role="img" aria-label="Spending by category donut chart">' + rings +
    '<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" class="donut-total">' + centerTop + '</text>' +
    '<text x="' + cx + '" y="' + (cy + 18) + '" text-anchor="middle" class="donut-sub">' + centerBottom + '</text></svg>';
}

// A horizontal budget bar as SVG: a pale track with a filled portion.
// color is resolved by the caller (red when the category is over its limit).
// The fill is capped at the full width; the percent is shown beside the bar.
function budgetBar(spent, limit, color) {
  const pct = limit > 0 ? spent / limit : 0;
  const fill = Math.max(0, Math.min(1, pct)) * 100;
  return '<svg class="bar" viewBox="0 0 100 10" preserveAspectRatio="none" role="img" aria-label="Budget used ' +
    Math.round(pct * 100) + ' percent">' +
    '<rect x="0" y="0" width="100" height="10" rx="5" fill="#e9e2cf"/>' +
    '<rect x="0" y="0" width="' + fill.toFixed(1) + '" height="10" rx="5" fill="' + color + '"/>' +
    '</svg>';
}
