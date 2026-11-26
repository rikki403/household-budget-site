// Hearth & Ledger — routing and wiring. The state is a private copy of the
// seed data; every control mutates it and re-renders, so the dashboard, the
// chart and the budget bars always agree. No network, no storage, no cookies.

const state = JSON.parse(JSON.stringify({
  categories: CATEGORIES,
  transactions: TRANSACTIONS,
  goals: GOALS,
  bills: BILLS,
}));

const ui = { route: 'dashboard', txFilter: 'all', txQuery: '' };

const ROUTES = {
  '': 'dashboard',
  '/': 'dashboard',
  '/transactions': 'transactions',
  '/budgets': 'budgets',
  '/goals': 'goals',
  '/bills': 'bills',
};

const TITLES = {
  dashboard: 'Dashboard',
  transactions: 'Transactions',
  budgets: 'Budgets',
  goals: 'Goals',
  bills: 'Bills',
};

function sortTransactions() {
  state.transactions.sort(function (a, b) {
    if (a.date !== b.date) return a.date < b.date ? 1 : -1;
    return b.id - a.id;
  });
}

function currentRoute() {
  const hash = window.location.hash.replace(/^#/, '');
  return ROUTES[hash] || 'dashboard';
}

function render() {
  ui.route = currentRoute();
  const app = document.getElementById('app');
  if (ui.route === 'transactions') app.innerHTML = renderTransactions(state, ui);
  else if (ui.route === 'budgets') app.innerHTML = renderBudgets(state);
  else if (ui.route === 'goals') app.innerHTML = renderGoals(state);
  else if (ui.route === 'bills') app.innerHTML = renderBills(state);
  else app.innerHTML = renderDashboard(state);
  const links = document.querySelectorAll('.nav a');
  for (const link of links) {
    link.classList.toggle('active', link.getAttribute('data-route') === ui.route);
  }
  document.title = 'Hearth & Ledger \u2014 ' + TITLES[ui.route];
}

// Filter/search refresh only the list, the summary and the count, so the
// search box never loses focus while the user is typing in it.
function refreshTxList() {
  const list = document.getElementById('tx-list');
  const summary = document.getElementById('tx-summary');
  const count = document.getElementById('tx-count');
  if (list) list.innerHTML = txListHTML(state, ui.txFilter, ui.txQuery);
  if (summary) summary.innerHTML = txSummaryHTML(state, ui.txFilter, ui.txQuery);
  if (count) count.textContent = filteredTransactions(state, ui.txFilter, ui.txQuery).length + ' shown of ' + state.transactions.length;
}

function addTransaction(form) {
  const date = form.date.value;
  const name = form.name.value.trim();
  const category = form.category.value;
  const type = form.type.value;
  const amount = Number(form.amount.value);
  const note = form.note.value.trim();
  if (!date || !name || !isFinite(amount) || amount <= 0) return;
  const id = state.transactions.reduce(function (m, t) { return Math.max(m, t.id); }, 0) + 1;
  state.transactions.push({
    id: id,
    date: date,
    name: name,
    note: note || 'Added by hand',
    category: type === 'income' ? 'income' : category,
    amount: type === 'income' ? amount : -amount,
  });
  sortTransactions();
  ui.txFilter = 'all';
  ui.txQuery = '';
  render();
}

function init() {
  sortTransactions();
  render();
  window.addEventListener('hashchange', render);
  const app = document.getElementById('app');
  app.addEventListener('click', function (event) {
    const btn = event.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.getAttribute('data-action');
    if (action === 'save-limit') {
      const card = btn.closest('.budget-card');
      const input = card ? card.querySelector('.limit-input') : null;
      const value = input ? Number(input.value) : NaN;
      if (!isFinite(value) || value < 0) return;
      const cat = state.categories.find(function (c) { return c.key === btn.getAttribute('data-key'); });
      if (cat) { cat.limit = value; render(); }
    } else if (action === 'add-goal') {
      const card = btn.closest('.goal-card');
      const input = card ? card.querySelector('.goal-input') : null;
      const value = input ? Number(input.value) : NaN;
      if (!isFinite(value) || value <= 0) return;
      const goal = state.goals.find(function (g) { return g.id === btn.getAttribute('data-id'); });
      if (goal) { goal.saved += value; render(); }
    } else if (action === 'mark-paid') {
      const bill = state.bills.find(function (b) { return b.id === btn.getAttribute('data-id'); });
      if (bill) { bill.paid = true; render(); }
    }
  });
  app.addEventListener('submit', function (event) {
    if (event.target.id === 'add-tx-form') {
      event.preventDefault();
      addTransaction(event.target);
    }
  });
  app.addEventListener('input', function (event) {
    if (event.target.id === 'tx-search') {
      ui.txQuery = event.target.value;
      refreshTxList();
    }
  });
  app.addEventListener('change', function (event) {
    if (event.target.id === 'tx-filter') {
      ui.txFilter = event.target.value;
      refreshTxList();
    }
  });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
