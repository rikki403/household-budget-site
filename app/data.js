// Seeded figures for the fictional Alvarez household, November 2026.
// Every total on the site is computed from these rows, so the dashboard,
// the category chart and the budget bars always agree with each other.
// Amounts are US dollars. type is "income" or "expense".

export const HOUSEHOLD = {
  name: 'The Alvarez household',
  month: 'November 2026',
  members: 'Mara & Tomas Alvarez, two kids',
  currency: 'USD',
};

export const CATEGORIES = [
  { id: 'housing', label: 'Housing', color: '#2f6b4f', budget: 1500 },
  { id: 'groceries', label: 'Groceries', color: '#7a9e3f', budget: 620 },
  { id: 'transport', label: 'Transport', color: '#c98a2e', budget: 320 },
  { id: 'utilities', label: 'Utilities', color: '#4a7fa5', budget: 260 },
  { id: 'dining', label: 'Dining out', color: '#b4552d', budget: 220 },
  { id: 'entertainment', label: 'Entertainment', color: '#7d5ba6', budget: 150 },
  { id: 'health', label: 'Health', color: '#3f8f7b', budget: 180 },
  { id: 'savings', label: 'Savings', color: '#8a6d3b', budget: 500 },
];

// 30 transactions: 4 income rows and 26 expense rows.
// Income: 2450 + 2450 + 650 + 300 = $5,850.
// Expenses by category: Housing 1442, Groceries 557.65, Transport 189.85,
// Utilities 281.00, Dining 109.45, Entertainment 95.99, Health 158.40,
// Savings 500. Total spent $3,334.34; left over $2,515.66.
export const TRANSACTIONS = [
  { id: 1, date: '2026-11-01', payee: 'Riverside School District — payroll', category: 'income', type: 'income', amount: 2450.00, note: 'Mara, first November paycheck' },
  { id: 2, date: '2026-11-01', payee: 'Maple Street Rentals', category: 'housing', type: 'expense', amount: 1350.00, note: 'November rent, 3-bed house' },
  { id: 3, date: '2026-11-01', payee: 'Ironworks Gym', category: 'health', type: 'expense', amount: 45.00, note: 'Family membership, monthly' },
  { id: 4, date: '2026-11-01', payee: 'Auto-transfer to savings', category: 'savings', type: 'expense', amount: 400.00, note: 'Payday transfer to emergency fund' },
  { id: 5, date: '2026-11-02', payee: 'City Metro', category: 'transport', type: 'expense', amount: 85.00, note: 'Monthly transit pass, Tomas' },
  { id: 6, date: '2026-11-03', payee: 'GreenMart Supermarket', category: 'groceries', type: 'expense', amount: 148.20, note: 'Weekly shop, incl. school lunches' },
  { id: 7, date: '2026-11-03', payee: 'Streamline Video', category: 'entertainment', type: 'expense', amount: 15.99, note: 'Streaming subscription' },
  { id: 8, date: '2026-11-04', payee: 'QuickFuel Station', category: 'transport', type: 'expense', amount: 42.10, note: 'Petrol, family car' },
  { id: 9, date: '2026-11-05', payee: 'SafeHome Insurance', category: 'housing', type: 'expense', amount: 92.00, note: 'Home insurance, monthly premium' },
  { id: 10, date: '2026-11-06', payee: 'NorthNet Internet', category: 'utilities', type: 'expense', amount: 65.00, note: 'Broadband, monthly' },
  { id: 11, date: '2026-11-07', payee: 'Weekend design work', category: 'income', type: 'income', amount: 650.00, note: 'Tomas, freelance logo job' },
  { id: 12, date: '2026-11-08', payee: 'GreenMart Supermarket', category: 'groceries', type: 'expense', amount: 96.45, note: 'Weekly shop' },
  { id: 13, date: '2026-11-09', payee: 'Bistro Verde', category: 'dining', type: 'expense', amount: 46.50, note: 'Family dinner out' },
  { id: 14, date: '2026-11-10', payee: 'City Power & Light', category: 'utilities', type: 'expense', amount: 118.40, note: 'Electricity, October usage' },
  { id: 15, date: '2026-11-11', payee: 'Corner Pharmacy', category: 'health', type: 'expense', amount: 28.40, note: 'Prescriptions and vitamins' },
  { id: 16, date: '2026-11-12', payee: 'Downtown Parking', category: 'transport', type: 'expense', amount: 24.00, note: 'Saturday market parking' },
  { id: 17, date: '2026-11-14', payee: 'FreshCo Market', category: 'groceries', type: 'expense', amount: 132.80, note: 'Weekly shop, incl. baking supplies' },
  { id: 18, date: '2026-11-14', payee: 'Riverside Cinema', category: 'entertainment', type: 'expense', amount: 32.00, note: 'Movie night, four tickets' },
  { id: 19, date: '2026-11-15', payee: 'Riverside School District — payroll', category: 'income', type: 'income', amount: 2450.00, note: 'Mara, second November paycheck' },
  { id: 20, date: '2026-11-15', payee: 'City Water Works', category: 'utilities', type: 'expense', amount: 42.60, note: 'Water bill, monthly' },
  { id: 21, date: '2026-11-15', payee: 'Auto-transfer to savings', category: 'savings', type: 'expense', amount: 100.00, note: 'Mid-month top-up, vacation fund' },
  { id: 22, date: '2026-11-16', payee: 'Pizza Napoli', category: 'dining', type: 'expense', amount: 28.75, note: 'Takeaway pizza, Friday night' },
  { id: 23, date: '2026-11-17', payee: 'QuickFuel Station', category: 'transport', type: 'expense', amount: 38.75, note: 'Petrol, family car' },
  { id: 24, date: '2026-11-18', payee: 'CallWave Mobile', category: 'utilities', type: 'expense', amount: 55.00, note: 'Two phone lines, monthly' },
  { id: 25, date: '2026-11-19', payee: 'Bright Smile Dental', category: 'health', type: 'expense', amount: 85.00, note: 'Kids check-up, co-pay' },
  { id: 26, date: '2026-11-20', payee: 'Energy rebate', category: 'income', type: 'income', amount: 300.00, note: 'City rebate for LED upgrade' },
  { id: 27, date: '2026-11-21', payee: 'GreenMart Supermarket', category: 'groceries', type: 'expense', amount: 121.30, note: 'Weekly shop' },
  { id: 28, date: '2026-11-21', payee: 'Community Theatre', category: 'entertainment', type: 'expense', amount: 48.00, note: 'Saturday show, family of four' },
  { id: 29, date: '2026-11-23', payee: 'Corner Cafe', category: 'dining', type: 'expense', amount: 34.20, note: 'Coffee and pastries' },
  { id: 30, date: '2026-11-26', payee: 'Corner Market', category: 'groceries', type: 'expense', amount: 58.90, note: 'Thanksgiving week top-up shop' },
];

// Savings goals. "saved" grows when a contribution is added on the Goals page.
export const GOALS = [
  { id: 'emergency', name: 'Emergency fund', target: 6000, saved: 4250, monthly: 400, note: 'Six months of essentials, kept in a high-yield savings account.' },
  { id: 'vacation', name: 'Summer beach trip', target: 2400, saved: 1180, monthly: 150, note: 'A week at the coast next July — flights, stay and food.' },
  { id: 'car', name: 'Next car down payment', target: 8000, saved: 2600, monthly: 200, note: 'Replacing the 2014 hatchback in about two years.' },
];

// Bills. "paid" ones are November bills already settled; "upcoming" ones are
// December bills the household still has to pay. Marking one paid moves it
// to the paid list and updates the totals on this page.
export const BILLS = [
  { id: 'rent-dec', payee: 'Maple Street Rentals', amount: 1350.00, due: '2026-12-01', category: 'housing', paid: false, note: 'December rent' },
  { id: 'gym-dec', payee: 'Ironworks Gym', amount: 45.00, due: '2026-12-01', category: 'health', paid: false, note: 'Family membership' },
  { id: 'stream-dec', payee: 'Streamline Video', amount: 15.99, due: '2026-12-03', category: 'entertainment', paid: false, note: 'Streaming subscription' },
  { id: 'insurance-dec', payee: 'SafeHome Insurance', amount: 92.00, due: '2026-12-05', category: 'housing', paid: false, note: 'Home insurance premium' },
  { id: 'internet-dec', payee: 'NorthNet Internet', amount: 65.00, due: '2026-12-06', category: 'utilities', paid: false, note: 'Broadband' },
  { id: 'electric-dec', payee: 'City Power & Light', amount: 118.40, due: '2026-12-10', category: 'utilities', paid: false, note: 'Estimated from last month' },
  { id: 'water-dec', payee: 'City Water Works', amount: 42.60, due: '2026-12-15', category: 'utilities', paid: false, note: 'Estimated from last month' },
  { id: 'phone-dec', payee: 'CallWave Mobile', amount: 55.00, due: '2026-12-18', category: 'utilities', paid: false, note: 'Two phone lines' },
  { id: 'rent-nov', payee: 'Maple Street Rentals', amount: 1350.00, due: '2026-11-01', category: 'housing', paid: true, note: 'November rent' },
  { id: 'gym-nov', payee: 'Ironworks Gym', amount: 45.00, due: '2026-11-01', category: 'health', paid: true, note: 'Family membership' },
  { id: 'stream-nov', payee: 'Streamline Video', amount: 15.99, due: '2026-11-03', category: 'entertainment', paid: true, note: 'Streaming subscription' },
  { id: 'internet-nov', payee: 'NorthNet Internet', amount: 65.00, due: '2026-11-06', category: 'utilities', paid: true, note: 'Broadband' },
  { id: 'electric-nov', payee: 'City Power & Light', amount: 118.40, due: '2026-11-10', category: 'utilities', paid: true, note: 'Electricity' },
  { id: 'water-nov', payee: 'City Water Works', amount: 42.60, due: '2026-11-15', category: 'utilities', paid: true, note: 'Water bill' },
  { id: 'phone-nov', payee: 'CallWave Mobile', amount: 55.00, due: '2026-11-18', category: 'utilities', paid: true, note: 'Two phone lines' },
];

// --- Derived figures, computed from the rows above (single source of truth) ---

export function money(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function totalIncome(rows) {
  return rows.filter((r) => r.type === 'income').reduce((s, r) => s + r.amount, 0);
}

export function totalSpent(rows) {
  return rows.filter((r) => r.type === 'expense').reduce((s, r) => s + r.amount, 0);
}

export function spentByCategory(rows) {
  const out = {};
  for (const c of CATEGORIES) out[c.id] = 0;
  for (const r of rows) {
    if (r.type === 'expense' && r.category in out) out[r.category] += r.amount;
  }
  return out;
}

export function shortDate(iso) {
  const d = new Date(iso + 'T12:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
