// Hearth & Ledger — the pages. Each renderer takes the live state and returns
// an HTML string; main.js drops it into #app and wires the controls. Every
// figure is computed from the state, so the dashboard, the chart and the
// budget bars always agree. No page ever shows a placeholder.

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const OVER_COLOR = '#b3382e';

function money(n) {
  return '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function signed(n) {
  const sign = n >= 0 ? '+' : '\u2212';
  return sign + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function shortDate(iso) {
  const parts = iso.split('-');
  return MONTHS[Number(parts[1]) - 1] + ' ' + Number(parts[2]);
}

function categoryByKey(state, key) {
  if (key === 'income') return { key: 'income', label: 'Income', color: '#2f6b4f' };
  return state.categories.find(function (c) { return c.key === key; }) || { key: key, label: key, color: '#7a7566' };
}

// All month figures, derived from the transactions in state.
function computeTotals(state) {
  let income = 0;
  let spent = 0;
  let expenseCount = 0;
  const byCategory = {};
  for (const cat of state.categories) byCategory[cat.key] = 0;
  for (const tx of state.transactions) {
    if (tx.amount >= 0) {
      income += tx.amount;
    } else {
      spent += -tx.amount;
      expenseCount += 1;
      if (tx.category in byCategory) byCategory[tx.category] += -tx.amount;
    }
  }
  const saved = byCategory.savings || 0;
  const totalBudget = state.categories.reduce(function (s, c) { return s + c.limit; }, 0);
  return { income: income, spent: spent, expenseCount: expenseCount, saved: saved, left: income - spent, byCategory: byCategory, totalBudget: totalBudget };
}

function pctOf(spent, limit) {
  if (limit <= 0) return 0;
  return Math.round((spent / limit) * 100);
}

// The category that ran furthest over its limit, with its largest bill.
function worstOverrun(state, totals) {
  let worst = null;
  for (const cat of state.categories) {
    const spent = totals.byCategory[cat.key] || 0;
    const over = spent - cat.limit;
    if (over > 0 && (!worst || over > worst.over)) {
      let biggest = null;
      for (const tx of state.transactions) {
        if (tx.category === cat.key && tx.amount < 0 && (!biggest || -tx.amount > -biggest.amount)) biggest = tx;
      }
      worst = { cat: cat, spent: spent, over: over, biggest: biggest };
    }
  }
  return worst;
}

function txRowHTML(tx, state) {
  const cat = categoryByKey(state, tx.category);
  const cls = tx.amount >= 0 ? 'amount in' : 'amount out';
  return '<li class="tx-row">' +
    '<span class="tx-date">' + shortDate(tx.date) + '</span>' +
    '<span class="tx-main"><strong>' + esc(tx.name) + '</strong><span class="tx-note">' + esc(tx.note) + '</span></span>' +
    '<span class="pill" style="--pill:' + cat.color + '">' + esc(cat.label) + '</span>' +
    '<span class="' + cls + '">' + signed(tx.amount) + '</span></li>';
}

function filteredTransactions(state, filter, query) {
  const q = (query || '').trim().toLowerCase();
  return state.transactions.filter(function (tx) {
    if (filter && filter !== 'all' && tx.category !== filter) return false;
    if (q && (tx.name.toLowerCase().indexOf(q) === -1 && tx.note.toLowerCase().indexOf(q) === -1)) return false;
    return true;
  });
}

function txListHTML(state, filter, query) {
  const rows = filteredTransactions(state, filter, query);
  if (rows.length === 0) return '<li class="empty">No transactions match that filter. Clear the search or pick another category.</li>';
  return rows.map(function (tx) { return txRowHTML(tx, state); }).join('');
}

function txSummaryHTML(state, filter, query) {
  const rows = filteredTransactions(state, filter, query);
  let inn = 0;
  let out = 0;
  for (const tx of rows) {
    if (tx.amount >= 0) inn += tx.amount; else out += -tx.amount;
  }
  return 'Showing: <strong>' + money(inn) + ' in</strong> \u00b7 <strong>' + money(out) + ' out</strong>';
}

function renderDashboard(state) {
  const t = computeTotals(state);
  const segments = state.categories.map(function (c) {
    return { label: c.label, color: c.color, amount: t.byCategory[c.key] || 0 };
  });
  const donut = donutChart(segments, t.spent, money(t.spent), 'spent in Nov');
  let legend = '';
  for (const c of state.categories) {
    const amount = t.byCategory[c.key] || 0;
    const pct = t.spent > 0 ? Math.round((amount / t.spent) * 100) : 0;
    legend += '<li><span class="dot" style="background:' + c.color + '"></span>' +
      '<span class="legend-label">' + esc(c.label) + '</span>' +
      '<strong>' + money(amount) + '</strong><span class="legend-pct">' + pct + '%</span></li>';
  }
  let biggest = null;
  for (const c of state.categories) {
    const amount = t.byCategory[c.key] || 0;
    if (!biggest || amount > biggest.amount) biggest = { cat: c, amount: amount };
  }
  let biggestTx = null;
  for (const tx of state.transactions) {
    if (tx.category === biggest.cat.key && tx.amount < 0 && (!biggestTx || -tx.amount > -biggestTx.amount)) biggestTx = tx;
  }
  const over = worstOverrun(state, t);
  let glance = '';
  for (const c of state.categories) {
    const spent = t.byCategory[c.key] || 0;
    const pct = pctOf(spent, c.limit);
    const isOver = spent > c.limit;
    const color = isOver ? OVER_COLOR : c.color;
    glance += '<li><span class="glance-name">' + esc(c.label) + '</span>' +
      budgetBar(spent, c.limit, color) +
      '<span class="glance-figures">' + money(spent) + ' of ' + money(c.limit) + '</span>' +
      '<span class="glance-pct' + (isOver ? ' over' : '') + '">' + pct + '%</span></li>';
  }
  const recent = state.transactions.slice(0, 5).map(function (tx) { return txRowHTML(tx, state); }).join('');
  const unpaidBills = state.bills.filter(function (b) { return !b.paid; });
  const billsDueTotal = unpaidBills.reduce(function (s, b) { return s + b.amount; }, 0);
  const upcoming = unpaidBills.slice(0, 3).map(function (b) {
    const cat = categoryByKey(state, b.category);
    return '<li class="tx-row"><span class="tx-date">' + shortDate(b.due) + '</span>' +
      '<span class="tx-main"><strong>' + esc(b.name) + '</strong><span class="tx-note">' + esc(b.note) + '</span></span>' +
      '<span class="pill" style="--pill:' + cat.color + '">' + esc(cat.label) + '</span>' +
      '<span class="amount out">' + money(b.amount) + '</span></li>';
  }).join('');
  const savedPct = t.income > 0 ? Math.round((t.saved / t.income) * 100) : 0;
  return '' +
    '<section class="stats">' +
    '<div class="stat"><span class="stat-label">Income \u00b7 Nov</span><strong>' + money(t.income) + '</strong><span class="stat-sub">Paychecks, freelance &amp; rebate</span></div>' +
    '<div class="stat"><span class="stat-label">Spent \u00b7 Nov</span><strong>' + money(t.spent) + '</strong><span class="stat-sub">Across ' + t.expenseCount + ' expenses</span></div>' +
    '<div class="stat"><span class="stat-label">Saved \u00b7 Nov</span><strong>' + money(t.saved) + '</strong><span class="stat-sub">' + savedPct + '% of income set aside</span></div>' +
    '<div class="stat"><span class="stat-label">Left over</span><strong>' + money(t.left) + '</strong><span class="stat-sub">Free to save or spend</span></div>' +
    '</section>' +
    '<section class="grid-2">' +
    '<div class="panel"><h2>Where the money went</h2><div class="donut-wrap">' + donut +
    '<ul class="legend">' + legend + '</ul></div>' +
    '<p class="panel-note">' + esc(biggest.cat.label) + ' is the biggest slice at ' + money(biggest.amount) +
    ' \u2014 the largest single expense is ' + esc(biggestTx.name) + ' at ' + money(-biggestTx.amount) + '. ' +
    '<a href="#/budgets">See every budget \u2192</a></p></div>' +
    '<div class="panel"><h2>Budgets at a glance</h2><ul class="glance">' + glance + '</ul>' +
    '<p class="panel-note">' + money(t.spent) + ' spent of ' + money(t.totalBudget) + ' budgeted. ' +
    (over ? esc(over.cat.label) + ' ran over \u2014 the largest bill was ' + esc(over.biggest.name) + ' at ' + money(-over.biggest.amount) + '. ' : 'Every category is inside its limit this month. ') +
    '<a href="#/budgets">Adjust a budget \u2192</a></p></div>' +
    '</section>' +
    '<section class="grid-2">' +
    '<div class="panel"><h2>Recent transactions</h2><ul class="tx-list">' + recent + '</ul>' +
    '<p class="panel-note"><a href="#/transactions">See all transactions \u2192</a></p></div>' +
    '<div class="panel"><h2>Upcoming bills</h2><ul class="tx-list">' + upcoming + '</ul>' +
    '<p class="panel-note">Total due: <strong>' + money(billsDueTotal) + '</strong> across ' + unpaidBills.length + ' unpaid bill' + (unpaidBills.length === 1 ? '' : 's') + '. <a href="#/bills">See all bills \u2192</a></p></div>' +
    '</section>';
}

function renderTransactions(state, ui) {
  const filter = ui.txFilter || 'all';
  const query = ui.txQuery || '';
  const shown = filteredTransactions(state, filter, query).length;
  let options = '<option value="all">All categories</option>';
  options += '<option value="income">Income</option>';
  for (const c of state.categories) {
    options += '<option value="' + c.key + '"' + (filter === c.key ? ' selected' : '') + '>' + esc(c.label) + '</option>';
  }
  if (filter === 'income') options = options.replace('<option value="income">Income</option>', '<option value="income" selected>Income</option>');
  return '' +
    '<section class="panel wide"><h2>Transactions <span class="count" id="tx-count">' + shown + ' shown of ' + state.transactions.length + '</span></h2>' +
    '<p class="intro">Every dollar in and out for November 2026. Filter by category, search by name, or add a new one \u2014 totals update everywhere at once.</p>' +
    '<div class="filter-row">' +
    '<label>Category<select id="tx-filter">' + options + '</select></label>' +
    '<label>Search<input id="tx-search" type="search" placeholder="e.g. GreenMart" value="' + esc(query) + '"></label>' +
    '</div>' +
    '<p class="summary" id="tx-summary">' + txSummaryHTML(state, filter, query) + '</p>' +
    '<form id="add-tx-form" class="add-form">' +
    '<label>Date<input name="date" type="date" value="2026-11-26" required></label>' +
    '<label>Name<input name="name" type="text" placeholder="e.g. Corner Market" required maxlength="80"></label>' +
    '<label>Category<select name="category">' + state.categories.map(function (c) { return '<option value="' + c.key + '">' + esc(c.label) + '</option>'; }).join('') + '</select></label>' +
    '<label>Type<select name="type"><option value="expense">Expense</option><option value="income">Income</option></select></label>' +
    '<label>Amount ($)<input name="amount" type="number" min="0.01" step="0.01" placeholder="0.00" required></label>' +
    '<label>Note<input name="note" type="text" placeholder="What was it for?" maxlength="120"></label>' +
    '<button class="btn" type="submit">Add transaction</button>' +
    '</form>' +
    '<ul class="tx-list" id="tx-list">' + txListHTML(state, filter, query) + '</ul>' +
    '</section>';
}

function renderBudgets(state) {
  const t = computeTotals(state);
  const over = worstOverrun(state, t);
  let lowest = null;
  for (const c of state.categories) {
    const pct = pctOf(t.byCategory[c.key] || 0, c.limit);
    if (!lowest || pct < lowest.pct) lowest = { cat: c, pct: pct };
  }
  let tip;
  if (over) {
    tip = 'Tip: ' + over.cat.label + ' ran ' + money(over.over) + ' over this month \u2014 the largest bill was ' + over.biggest.name + ' at ' + money(-over.biggest.amount) + '. Raising that limit, or trimming ' + lowest.cat.label.toLowerCase() + ', keeps the plan honest.';
  } else {
    tip = 'Tip: every category is inside its limit \u2014 the plan is holding. Keep it that way by logging each expense as it happens.';
  }
  let cards = '';
  for (const c of state.categories) {
    const spent = t.byCategory[c.key] || 0;
    const pct = pctOf(spent, c.limit);
    const isOver = spent > c.limit;
    const color = isOver ? OVER_COLOR : c.color;
    const remain = c.limit - spent;
    const remainText = isOver
      ? '<span class="over">' + money(-remain) + ' over budget</span>'
      : money(remain) + ' left';
    cards += '<article class="budget-card">' +
      '<div class="budget-head"><h3><span class="dot" style="background:' + c.color + '"></span>' + esc(c.label) + '</h3>' +
      '<span class="pct' + (isOver ? ' over' : '') + '">' + pct + '%</span></div>' +
      budgetBar(spent, c.limit, color) +
      '<p class="budget-line"><strong>' + money(spent) + '</strong> spent of <strong>' + money(c.limit) + '</strong> \u00b7 ' + remainText + '</p>' +
      '<label class="limit-label">Monthly limit ($)<span class="limit-row">' +
      '<input type="number" class="limit-input" data-key="' + c.key + '" value="' + c.limit + '" min="0" step="1">' +
      '<button class="btn" data-action="save-limit" data-key="' + c.key + '">Save limit</button></span></label>' +
      '</article>';
  }
  return '' +
    '<section class="panel wide"><h2>Budgets for November</h2>' +
    '<p class="intro">Each category gets a monthly limit. Change a limit and the dashboard, the chart and the progress bars all follow. Total budgeted: <strong>' + money(t.totalBudget) + '</strong> \u00b7 spent so far: <strong>' + money(t.spent) + '</strong>.</p>' +
    '<p class="tip">' + esc(tip) + '</p></section>' +
    '<section class="grid-2">' + cards + '</section>';
}

function renderGoals(state) {
  let totalSaved = 0;
  let totalTarget = 0;
  let cards = '';
  for (const g of state.goals) {
    totalSaved += g.saved;
    totalTarget += g.target;
    const pct = g.target > 0 ? Math.round((g.saved / g.target) * 100) : 0;
    const done = g.saved >= g.target;
    const remain = Math.max(0, g.target - g.saved);
    const monthsToGo = remain > 0 && g.monthly > 0 ? Math.ceil(remain / g.monthly) : 0;
    cards += '<article class="goal-card">' +
      '<h3>' + esc(g.name) + '</h3>' +
      '<p class="muted">' + esc(g.note) + '</p>' +
      '<p class="goal-amounts"><strong>' + money(g.saved) + '</strong> of ' + money(g.target) + ' \u00b7 ' + Math.min(100, pct) + '%</p>' +
      budgetBar(g.saved, g.target, '#2f6b4f') +
      '<p class="goal-meta">' + money(g.monthly) + ' a month \u00b7 ' + (done ? 'Fully funded' : money(remain) + ' to go \u00b7 about ' + monthsToGo + ' month' + (monthsToGo === 1 ? '' : 's') + ' at this rate') + '</p>' +
      '<label class="limit-label">Add a contribution ($)<span class="limit-row">' +
      '<input type="number" class="goal-input" data-id="' + g.id + '" min="0" step="1" placeholder="e.g. 50">' +
      '<button class="btn" data-action="add-goal" data-id="' + g.id + '">Add</button></span></label>' +
      '</article>';
  }
  return '' +
    '<section class="panel wide"><h2>Savings goals</h2>' +
    '<p class="intro">Three things the household is saving toward. Add a contribution and the bar, the percentage and the remaining amount all move at once. Saved so far across all goals: <strong>' + money(totalSaved) + '</strong> of <strong>' + money(totalTarget) + '</strong>.</p></section>' +
    '<section class="grid-3">' + cards + '</section>';
}

function renderBills(state) {
  const unpaid = state.bills.filter(function (b) { return !b.paid; });
  const dueTotal = unpaid.reduce(function (s, b) { return s + b.amount; }, 0);
  const sorted = state.bills.slice().sort(function (a, b) {
    if (a.paid !== b.paid) return a.paid ? 1 : -1;
    return a.due < b.due ? -1 : a.due > b.due ? 1 : 0;
  });
  let rows = '';
  for (const b of sorted) {
    const cat = categoryByKey(state, b.category);
    rows += '<li class="tx-row' + (b.paid ? ' paid' : '') + '">' +
      '<span class="tx-date">' + shortDate(b.due) + '</span>' +
      '<span class="tx-main"><strong>' + esc(b.name) + '</strong><span class="tx-note">' + esc(b.note) + '</span></span>' +
      '<span class="pill" style="--pill:' + cat.color + '">' + esc(cat.label) + '</span>' +
      '<span class="amount out">' + money(b.amount) + '</span>' +
      (b.paid
        ? '<span class="paid-badge">Paid</span>'
        : '<button class="btn small" data-action="mark-paid" data-id="' + b.id + '">Mark paid</button>') +
      '</li>';
  }
  return '' +
    '<section class="panel wide"><h2>Bills</h2>' +
    '<p class="intro">What is due next and what is already settled. Marking a bill paid moves it to the bottom and takes it off the total due.</p>' +
    '<p class="summary">Total due: <strong>' + money(dueTotal) + '</strong> across <strong>' + unpaid.length + ' unpaid bill' + (unpaid.length === 1 ? '' : 's') + '</strong>' +
    (unpaid.length === 0 ? ' \u2014 everything is paid.' : '.') + '</p>' +
    '<ul class="tx-list">' + rows + '</ul></section>';
}
