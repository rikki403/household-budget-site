// Inline SVG charts, drawn by hand from the budget figures — no library,
// no network. Both helpers return an SVG string the views drop into the page.

import { CATEGORIES, money } from './data.js';

// Donut of spending by category. Each slice is an arc path; the centre
// shows the month's total spending. Slices with no spending are skipped.
export function spendingDonut(spentByCat) {
  const total = Object.values(spentByCat).reduce((s, v) => s + v, 0);
  const cx = 110, cy = 110, rOuter = 92, rInner = 58;
  let angle = -Math.PI / 2;
  const slices = [];
  for (const cat of CATEGORIES) {
    const value = spentByCat[cat.id] || 0;
    if (value <= 0) continue;
    const sweep = (value / total) * Math.PI * 2;
    const a0 = angle, a1 = angle + sweep;
    angle = a1;
    const large = sweep > Math.PI ? 1 : 0;
    const x0 = cx + rOuter * Math.cos(a0), y0 = cy + rOuter * Math.sin(a0);
    const x1 = cx + rOuter * Math.cos(a1), y1 = cy + rOuter * Math.sin(a1);
    const x2 = cx + rInner * Math.cos(a1), y2 = cy + rInner * Math.sin(a1);
    const x3 = cx + rInner * Math.cos(a0), y3 = cy + rInner * Math.sin(a0);
    slices.push(
      `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${rOuter} ${rOuter} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} A ${rInner} ${rInner} 0 ${large} 0 ${x3.toFixed(1)} ${y3.toFixed(1)} Z" fill="${cat.color}"><title>${cat.label}: ${money(value)}</title></path>`,
    );
  }
  return `<svg viewBox="0 0 220 220" role="img" aria-label="Spending by category, total ${money(total)}" class="donut">
    ${slices.join('')}
    <text x="110" y="104" text-anchor="middle" class="donut-total">${money(total)}</text>
    <text x="110" y="126" text-anchor="middle" class="donut-label">spent in Nov</text>
  </svg>`;
}

// Legend that matches the donut, one row per category with its share.
export function spendingLegend(spentByCat) {
  const total = Object.values(spentByCat).reduce((s, v) => s + v, 0);
  return CATEGORIES.map((cat) => {
    const value = spentByCat[cat.id] || 0;
    const pct = total > 0 ? Math.round((value / total) * 100) : 0;
    return `<li><span class="dot" style="background:${cat.color}"></span><span class="legend-name">${cat.label}</span><span class="legend-value">${money(value)}</span><span class="legend-pct">${pct}%</span></li>`;
  }).join('');
}

// Horizontal bar comparing what each category spent against its budget.
// The bar fills to spent/budget for that category, so the bar and its
// percent label always agree; over-budget bars turn red and cap at full
// width. Each row carries a tooltip with the exact figures.
export function budgetBars(spentByCat, budgets) {
  return CATEGORIES.map((cat) => {
    const spent = spentByCat[cat.id] || 0;
    const limit = budgets[cat.id] || 0;
    const pct = limit > 0 ? Math.round((spent / limit) * 100) : 0;
    const over = spent > limit;
    const width = Math.min(100, pct);
    return `<div class="bar-row" title="${cat.label}: ${money(spent)} of ${money(limit)} (${pct}%)">
      <span class="bar-name">${cat.label}</span>
      <div class="bar-track"><div class="bar-fill${over ? ' over' : ''}" style="width:${width}%;background:${over ? '#b3372a' : cat.color}"></div></div>
      <span class="bar-value">${money(spent)} of ${money(limit)}</span>
      <span class="bar-pct${over ? ' over' : ''}">${pct}%</span>
    </div>`;
  }).join('');
}
