// Routing, shared state and control wiring for Hearth & Ledger.
// State lives in memory only: edits (new transactions, budget limits,
// goal contributions, paid bills) update every page until reload.

import { BILLS, CATEGORIES, GOALS, TRANSACTIONS } from './data.js';
import { billsView, budgetsView, dashboardView, goalsView, transactionsView } from './views.js';

const view = document.getElementById('view');

// Deep-copy the seed rows so edits never mutate the imported data.
const state = {
  transactions: TRANSACTIONS.map((t) => ({ ...t })),
  budgets: Object.fromEntries(CATEGORIES.map((c) => [c.id, c.budget])),
  goals: GOALS.map((g) => ({ ...g })),
  bills: BILLS.map((b) => ({ ...b })),
  nextTxId: Math.max(...TRANSACTIONS.map((t) => t.id)) + 1,
  txFilter: { category: 'all', query: '' },
};

const ROUTE_TITLES = {
  dashboard: 'Hearth & Ledger — Household Budget',
  transactions: 'Transactions — Hearth & Ledger',
  budgets: 'Budgets — Hearth & Ledger',
  goals: 'Savings Goals — Hearth & Ledger',
  bills: 'Bills — Hearth & Ledger',
};

function currentRoute() {
  const hash = location.hash.replace(/^#\/?/, '');
  return ['transactions', 'budgets', 'goals', 'bills'].includes(hash) ? hash : 'dashboard';
}

function render() {
  const route = currentRoute();
  document.title = ROUTE_TITLES[route] || ROUTE_TITLES.dashboard;
  document.querySelectorAll('.mainnav a').forEach((a) => {
    const active = a.dataset.route === route;
    a.classList.toggle('active', active);
    if (active) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  if (route === 'transactions') view.innerHTML = transactionsView(state, state.txFilter);
  else if (route === 'budgets') view.innerHTML = budgetsView(state);
  else if (route === 'goals') view.innerHTML = goalsView(state);
  else if (route === 'bills') view.innerHTML = billsView(state);
  else view.innerHTML = dashboardView(state);
  wireControls(route);
  window.scrollTo(0, 0);
}

function wireControls(route) {
  if (route === 'transactions') {
    const filter = document.getElementById('tx-filter');
    const search = document.getElementById('tx-search');
    filter.addEventListener('change', () => {
      state.txFilter.category = filter.value;
      render();
    });
    search.addEventListener('input', () => {
      state.txFilter.query = search.value;
      // Re-render the list without losing the caret: only the list + totals.
      const fresh = document.createElement('div');
      fresh.innerHTML = transactionsView(state, state.txFilter);
      const oldList = view.querySelector('.tx-list');
      const newList = fresh.querySelector('.tx-list');
      if (oldList && newList) oldList.replaceWith(newList);
      const oldCount = view.querySelector('.count');
      const newCount = fresh.querySelector('.count');
      if (oldCount && newCount) oldCount.replaceWith(newCount);
      const oldTotals = view.querySelector('.totals-line');
      const newTotals = fresh.querySelector('.totals-line');
      if (oldTotals && newTotals) oldTotals.replaceWith(newTotals);
    });
    const form = document.getElementById('tx-add');
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const amount = Number(data.get('amount'));
      if (!Number.isFinite(amount) || amount <= 0) return;
      state.transactions.push({
        id: state.nextTxId++,
        date: String(data.get('date') || '2026-11-27'),
        payee: String(data.get('payee') || '').trim() || 'Untitled',
        category: String(data.get('category') || 'groceries'),
        type: String(data.get('type') || 'expense'),
        amount: Math.round(amount * 100) / 100,
        note: String(data.get('note') || '').trim(),
      });
      document.getElementById('tx-status').textContent = 'Added — totals on every page are updated.';
      form.reset();
      form.querySelector('input[name="date"]').value = '2026-11-27';
      render();
    });
  }

  if (route === 'budgets') {
    view.querySelectorAll('.budget-edit').forEach((form) => {
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        const limit = Number(new FormData(form).get('limit'));
        if (!Number.isFinite(limit) || limit < 0) return;
        state.budgets[form.dataset.category] = Math.round(limit);
        render();
      });
    });
  }

  if (route === 'goals') {
    view.querySelectorAll('.goal-add').forEach((form) => {
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        const amount = Number(new FormData(form).get('amount'));
        if (!Number.isFinite(amount) || amount <= 0) return;
        const goal = state.goals.find((g) => g.id === form.dataset.goal);
        if (goal) goal.saved = Math.round((goal.saved + amount) * 100) / 100;
        render();
      });
    });
  }

  if (route === 'bills') {
    view.querySelectorAll('.pay-btn').forEach((button) => {
      button.addEventListener('click', () => {
        const bill = state.bills.find((b) => b.id === button.dataset.bill);
        if (bill) bill.paid = true;
        render();
      });
    });
  }
}

window.addEventListener('hashchange', render);
render();
