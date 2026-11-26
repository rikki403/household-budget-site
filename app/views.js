// Page views: each function returns the HTML for one hash route.
// All numbers come from the shared state (see main.js), so every page
// agrees with every other page. User-typed text is escaped before render.

import { CATEGORIES, GOALS, money, shortDate, spentByCategory, totalIncome, totalSpent } from './data.js';
import { budgetBars, spendingDonut, spendingLegend } from './charts.js';

export function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function categoryLabel(id) {
  const found = CATEGORIES.find((c) => c.id === id);
  return found ? found.label : id;
}

function transactionRow(t) {
  const sign = t.type === 'income' ? '+' : '−';
  return `<li class="tx-row">
    <span class="tx-date">${shortDate(t.date)}</span>
    <span class="tx-main"><strong>${escapeHtml(t.payee)}</strong><small>${escapeHtml(t.note || '')}</small></span>
    <span class="tx-cat">${t.type === 'income' ? 'Income' : categoryLabel(t.category)}</span>
    <span class="tx-amount ${t.type}">${sign}${money(t.amount).slice(1)}</span>
  </li>`;
}

function upcomingBillsList(bills, limit) {
  const upcoming = bills.filter((b) => !b.paid).sort((a, b) => a.due.localeCompare(b.due)).slice(0, limit);
  if (!upcoming.length) return '<p class="empty">All bills are paid. Nothing is due.</p>';
  return '<ul class="bill-list">' + upcoming.map((b) => `<li>
    <span class="bill-due">${shortDate(b.due)}</span>
    <span class="bill-main"><strong>${escapeHtml(b.payee)}</strong><small>${escapeHtml(b.note || '')}</small></span>
    <span class="bill-amount">${money(b.amount)}</span>
  </li>`).join('') + '</ul>';
}

// --- Dashboard: the month at a glance ---
export function dashboardView(state) {
  const income = totalIncome(state.transactions);
  const spent = totalSpent(state.transactions);
  const saved = spentByCategory(state.transactions).savings || 0;
  const left = income - spent;
  const byCat = spentByCategory(state.transactions);
  const recent = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id).slice(0, 6);
  const totalBudget = CATEGORIES.reduce((s, c) => s + (state.budgets[c.id] || 0), 0);
  return `
  <section class="summary">
    <div class="stat"><span class="stat-label">Income · Nov</span><strong class="stat-value">${money(income)}</strong><small>Paychecks, freelance &amp; rebate</small></div>
    <div class="stat"><span class="stat-label">Spent · Nov</span><strong class="stat-value">${money(spent)}</strong><small>Across ${state.transactions.filter((t) => t.type === 'expense').length} expenses</small></div>
    <div class="stat good"><span class="stat-label">Saved · Nov</span><strong class="stat-value">${money(saved)}</strong><small>${Math.round((saved / income) * 100)}% of income set aside</small></div>
    <div class="stat good"><span class="stat-label">Left over</span><strong class="stat-value">${money(left)}</strong><small>Free to save or spend</small></div>
  </section>
  <div class="grid-two">
    <section class="card">
      <h2>Where the money went</h2>
      <div class="donut-wrap">${spendingDonut(byCat)}<ul class="legend">${spendingLegend(byCat)}</ul></div>
      <p class="card-note">Housing is the biggest slice at ${money(byCat.housing)} — rent plus insurance. <a href="#/budgets">See every budget →</a></p>
    </section>
    <section class="card">
      <h2>Budgets at a glance</h2>
      ${budgetBars(byCat, state.budgets)}
      <p class="card-note">${money(spent)} spent of ${money(totalBudget)} budgeted. Utilities ran over — the electric bill was higher than usual. <a href="#/budgets">Adjust a budget →</a></p>
    </section>
  </div>
  <div class="grid-two">
    <section class="card">
      <h2>Recent transactions</h2>
      <ul class="tx-list">${recent.map(transactionRow).join('')}</ul>
      <p class="card-note"><a href="#/transactions">All ${state.transactions.length} transactions →</a></p>
    </section>
    <section class="card">
      <h2>Upcoming bills</h2>
      ${upcomingBillsList(state.bills, 4)}
      <p class="card-note">December bills total ${money(state.bills.filter((b) => !b.paid).reduce((s, b) => s + b.amount, 0))}. <a href="#/bills">Manage bills →</a></p>
    </section>
  </div>`;
}

// --- Transactions: full list, filter, search, add form ---
export function transactionsView(state, filter) {
  let rows = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
  if (filter.category && filter.category !== 'all') rows = rows.filter((t) => t.category === filter.category || (filter.category === 'income' && t.type === 'income'));
  if (filter.query) {
    const q = filter.query.toLowerCase();
    rows = rows.filter((t) => (t.payee + ' ' + (t.note || '')).toLowerCase().includes(q));
  }
  const shownSpent = rows.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const shownIncome = rows.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const options = ['all', 'income', ...CATEGORIES.map((c) => c.id)].map((id) =>
    `<option value="${id}"${filter.category === id ? ' selected' : ''}>${id === 'all' ? 'All categories' : id === 'income' ? 'Income' : categoryLabel(id)}</option>`).join('');
  const catOptions = CATEGORIES.map((c) => `<option value="${c.id}">${c.label}</option>`).join('');
  return `
  <section class="card">
    <h2>Transactions <span class="count">${rows.length} shown of ${state.transactions.length}</span></h2>
    <p class="page-intro">Every dollar in and out for November 2026. Filter by category, search by name, or add a new one — totals update everywhere at once.</p>
    <div class="toolbar">
      <label>Category <select id="tx-filter">${options}</select></label>
      <label>Search <input id="tx-search" type="search" placeholder="e.g. GreenMart" value="${escapeHtml(filter.query || '')}"></label>
    </div>
    <p class="totals-line">Showing: <strong>${money(shownIncome)}</strong> in · <strong>${money(shownSpent)}</strong> out</p>
    <ul class="tx-list">${rows.length ? rows.map(transactionRow).join('') : '<li class="empty">No transactions match. Try a different filter or search.</li>'}</ul>
  </section>
  <section class="card">
    <h2>Add a transaction</h2>
    <form id="tx-add" class="form-grid">
      <label>Date <input name="date" type="date" value="2026-11-27" required></label>
      <label>Payee / description <input name="payee" type="text" placeholder="e.g. GreenMart Supermarket" maxlength="80" required></label>
      <label>Type <select name="type"><option value="expense">Expense</option><option value="income">Income</option></select></label>
      <label>Category <select name="category">${catOptions}</select></label>
      <label>Amount ($) <input name="amount" type="number" min="0.01" step="0.01" placeholder="0.00" required></label>
      <label>Note <input name="note" type="text" placeholder="What was it for?" maxlength="120"></label>
      <button type="submit" class="btn">Add transaction</button>
      <p class="form-status" id="tx-status" role="status"></p>
    </form>
  </section>`;
}

// --- Budgets: spent vs limit per category, editable limits ---
export function budgetsView(state) {
  const byCat = spentByCategory(state.transactions);
  const totalBudget = CATEGORIES.reduce((s, c) => s + (state.budgets[c.id] || 0), 0);
  const totalSpentCat = Object.values(byCat).reduce((s, v) => s + v, 0);
  const cards = CATEGORIES.map((cat) => {
    const spent = byCat[cat.id] || 0;
    const limit = state.budgets[cat.id] || 0;
    const pct = limit > 0 ? Math.round((spent / limit) * 100) : 0;
    const remaining = limit - spent;
    const over = spent > limit;
    return `<article class="budget-card">
      <header><span class="dot" style="background:${cat.color}"></span><h3>${cat.label}</h3><span class="bar-pct${over ? ' over' : ''}">${pct}%</span></header>
      <div class="bar-track big"><div class="bar-fill${over ? ' over' : ''}" style="width:${Math.min(100, pct)}%;background:${over ? '#b3372a' : cat.color}"></div></div>
      <p class="budget-figures"><strong>${money(spent)}</strong> spent of <strong>${money(limit)}</strong> · <span class="${over ? 'over' : 'good-text'}">${over ? money(-remaining) + ' over budget' : money(remaining) + ' left'}</span></p>
      <form class="budget-edit" data-category="${cat.id}">
        <label>Monthly limit ($) <input type="number" name="limit" min="0" step="1" value="${limit}" required></label>
        <button type="submit" class="btn small">Save limit</button>
      </form>
    </article>`;
  }).join('');
  return `
  <section class="card">
    <h2>Budgets for November</h2>
    <p class="page-intro">Each category gets a monthly limit. Change a limit and the dashboard, the chart and the progress bars all follow. Total budgeted: <strong>${money(totalBudget)}</strong> · spent so far: <strong>${money(totalSpentCat)}</strong>.</p>
    <p class="tip">Tip: utilities ran ${money(byCat.utilities - state.budgets.utilities)} over this month — the electric bill was $118.40. Raising that limit, or trimming dining out, keeps the plan honest.</p>
  </section>
  <div class="budget-grid">${cards}</div>`;
}

// --- Goals: three savings goals with contributions ---
export function goalsView(state) {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  const cards = state.goals.map((g) => {
    const pct = Math.round((g.saved / g.target) * 100);
    const toGo = g.target - g.saved;
    const months = g.monthly > 0 ? Math.ceil(toGo / g.monthly) : 0;
    return `<article class="goal-card">
      <h3>${escapeHtml(g.name)}</h3>
      <p class="goal-note">${escapeHtml(g.note)}</p>
      <div class="bar-track big"><div class="bar-fill" style="width:${Math.min(100, pct)}%"></div></div>
      <p class="budget-figures"><strong>${money(g.saved)}</strong> of <strong>${money(g.target)}</strong> · ${pct}%</p>
      <p class="goal-meta">${money(toGo)} to go · about ${months} month${months === 1 ? '' : 's'} at ${money(g.monthly)}/month</p>
      <form class="goal-add" data-goal="${g.id}">
        <label>Add contribution ($) <input type="number" name="amount" min="1" step="1" placeholder="50" required></label>
        <button type="submit" class="btn small">Add to goal</button>
      </form>
    </article>`;
  }).join('');
  return `
  <section class="card">
    <h2>Savings goals</h2>
    <p class="page-intro">Three things the household is saving for. Together they hold <strong>${money(totalSaved)}</strong> of a <strong>${money(totalTarget)}</strong> target — ${Math.round((totalSaved / totalTarget) * 100)}% of the way there. Add a contribution and the bar moves right away.</p>
  </section>
  <div class="goal-grid">${cards}</div>`;
}

// --- Bills: upcoming and paid, with mark-paid buttons ---
export function billsView(state) {
  const upcoming = state.bills.filter((b) => !b.paid).sort((a, b) => a.due.localeCompare(b.due));
  const paid = state.bills.filter((b) => b.paid).sort((a, b) => b.due.localeCompare(a.due));
  const upcomingTotal = upcoming.reduce((s, b) => s + b.amount, 0);
  const paidTotal = paid.reduce((s, b) => s + b.amount, 0);
  const row = (b, showButton) => `<li class="bill-row">
    <span class="bill-due">${shortDate(b.due)}</span>
    <span class="bill-main"><strong>${escapeHtml(b.payee)}</strong><small>${escapeHtml(b.note || '')} · ${categoryLabel(b.category)}</small></span>
    <span class="bill-amount">${money(b.amount)}</span>
    ${showButton ? `<button type="button" class="btn small pay-btn" data-bill="${b.id}">Mark paid</button>` : '<span class="paid-tag">Paid ✓</span>'}
  </li>`;
  return `
  <section class="card">
    <h2>Bills</h2>
    <p class="page-intro">December bills still to pay: <strong>${money(upcomingTotal)}</strong> across ${upcoming.length} bills. Paid so far: <strong>${money(paidTotal)}</strong>. Mark a bill paid and it moves to the paid list.</p>
  </section>
  <section class="card">
    <h2>Upcoming</h2>
    ${upcoming.length ? '<ul class="bill-list">' + upcoming.map((b) => row(b, true)).join('') + '</ul>' : '<p class="empty">All bills are paid. Nothing is due.</p>'}
  </section>
  <section class="card">
    <h2>Paid</h2>
    <ul class="bill-list">${paid.map((b) => row(b, false)).join('')}</ul>
  </section>`;
}
