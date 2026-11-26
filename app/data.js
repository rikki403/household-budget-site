// Hearth & Ledger — seeded figures for the Alvarez household, November 2026.
// All names, places and numbers are fictional. Every total the site shows
// (income, spent, saved, left, each category) is computed from these rows,
// so the dashboard, the chart and the budget bars can never disagree.
// Amounts are USD. Expenses are negative, income is positive.
// 'income' is a transaction-only category: it never appears in the donut
// or the budget cards, which cover the eight spending categories.

const HOUSEHOLD = {
  name: 'The Alvarez household',
  month: 'November 2026',
  tagline: 'A month of rent, groceries, school runs and one very high electric bill.',
};

const CATEGORIES = [
  { key: 'housing', label: 'Housing', color: '#2f6b4f', limit: 1500 },
  { key: 'groceries', label: 'Groceries', color: '#7da03c', limit: 620 },
  { key: 'transport', label: 'Transport', color: '#d99a26', limit: 320 },
  { key: 'utilities', label: 'Utilities', color: '#4a7fb5', limit: 260 },
  { key: 'dining', label: 'Dining out', color: '#c05a2e', limit: 220 },
  { key: 'entertainment', label: 'Entertainment', color: '#7b5ea7', limit: 150 },
  { key: 'health', label: 'Health', color: '#3a8a7a', limit: 180 },
  { key: 'savings', label: 'Savings', color: '#8a6d3b', limit: 500 },
];

const TRANSACTIONS = [
  { id: 1, date: '2026-11-26', name: 'Corner Market', note: 'Thanksgiving week top-up shop', category: 'groceries', amount: -58.90 },
  { id: 2, date: '2026-11-24', name: 'City Cab', note: 'Airport run for visiting family', category: 'transport', amount: -57.50 },
  { id: 3, date: '2026-11-23', name: 'Corner Cafe', note: 'Coffee and pastries', category: 'dining', amount: -34.20 },
  { id: 4, date: '2026-11-22', name: 'Ironworks Gym', note: 'Monthly membership', category: 'health', amount: -41.00 },
  { id: 5, date: '2026-11-21', name: 'GreenMart Supermarket', note: 'Weekly shop', category: 'groceries', amount: -121.30 },
  { id: 6, date: '2026-11-21', name: 'Community Theatre', note: 'Saturday show, family of four', category: 'entertainment', amount: -48.00 },
  { id: 7, date: '2026-11-20', name: 'Energy rebate', note: 'City rebate for LED upgrade', category: 'income', amount: 300.00 },
  { id: 8, date: '2026-11-19', name: 'Bright Smile Dental', note: 'Kids check-up, co-pay', category: 'health', amount: -85.00 },
  { id: 9, date: '2026-11-18', name: 'CallWave Mobile', note: 'Two phone lines, monthly', category: 'utilities', amount: -55.00 },
  { id: 10, date: '2026-11-17', name: 'QuickFuel Station', note: 'Petrol, family car', category: 'transport', amount: -38.75 },
  { id: 11, date: '2026-11-16', name: 'GreenMart Supermarket', note: 'Weekly shop', category: 'groceries', amount: -152.80 },
  { id: 12, date: '2026-11-16', name: 'Riverside Cinema', note: 'Family movie night', category: 'entertainment', amount: -32.00 },
  { id: 13, date: '2026-11-15', name: 'Paycheck — Alvarez Studio', note: 'Second November paycheck', category: 'income', amount: 2400.00 },
  { id: 14, date: '2026-11-13', name: 'Riverside Pizza', note: 'Friday pizza night', category: 'dining', amount: -52.75 },
  { id: 15, date: '2026-11-12', name: 'Fix-It Hardware', note: 'Faucet washer and paint', category: 'housing', amount: -42.81 },
  { id: 16, date: '2026-11-12', name: 'City Water', note: 'Water bill, November', category: 'utilities', amount: -28.60 },
  { id: 17, date: '2026-11-09', name: 'Corner Market', note: 'Weekly shop', category: 'groceries', amount: -96.25 },
  { id: 18, date: '2026-11-09', name: 'QuickFuel Station', note: 'Petrol, family car', category: 'transport', amount: -41.60 },
  { id: 19, date: '2026-11-09', name: 'Stream service', note: 'Monthly streaming', category: 'entertainment', amount: -15.99 },
  { id: 20, date: '2026-11-08', name: 'Northside Electric', note: 'Electric bill, November', category: 'utilities', amount: -118.40 },
  { id: 21, date: '2026-11-06', name: 'Corner Cafe', note: 'Coffee and pastries', category: 'dining', amount: -22.50 },
  { id: 22, date: '2026-11-05', name: 'BrightNet Internet', note: 'Internet, monthly', category: 'utilities', amount: -79.00 },
  { id: 23, date: '2026-11-05', name: 'Meadow Insurance', note: 'Home insurance, monthly', category: 'housing', amount: -49.19 },
  { id: 24, date: '2026-11-04', name: 'Pharmacy', note: 'Prescriptions and vitamins', category: 'health', amount: -32.40 },
  { id: 25, date: '2026-11-03', name: 'Metro pass', note: 'Monthly transit passes', category: 'transport', amount: -52.00 },
  { id: 26, date: '2026-11-02', name: 'GreenMart Supermarket', note: 'Weekly shop', category: 'groceries', amount: -128.40 },
  { id: 27, date: '2026-11-02', name: 'Savings transfer', note: 'To the house fund', category: 'savings', amount: -500.00 },
  { id: 28, date: '2026-11-01', name: 'Paycheck — Alvarez Studio', note: 'First November paycheck', category: 'income', amount: 2400.00 },
  { id: 29, date: '2026-11-01', name: 'Maple Street Rentals', note: 'November rent', category: 'housing', amount: -1350.00 },
  { id: 30, date: '2026-11-01', name: 'Freelance design', note: 'Weekend project payment', category: 'income', amount: 750.00 },
];

const GOALS = [
  { id: 'g1', name: 'House fund', note: 'A bigger deposit for the next place', target: 5000, saved: 3400, monthly: 250 },
  { id: 'g2', name: 'Summer trip', note: 'Two weeks by the coast with the kids', target: 1500, saved: 975, monthly: 100 },
  { id: 'g3', name: 'Emergency cushion', note: 'Three months of bills, just in case', target: 3000, saved: 1800, monthly: 150 },
];

const BILLS = [
  { id: 'b1', name: 'Maple Street Rentals', note: 'December rent', category: 'housing', amount: 1350.00, due: '2026-12-01', paid: false },
  { id: 'b2', name: 'Ironworks Gym', note: 'Family membership', category: 'health', amount: 45.00, due: '2026-12-01', paid: false },
  { id: 'b3', name: 'City Water', note: 'Water, December', category: 'utilities', amount: 62.40, due: '2026-12-03', paid: false },
  { id: 'b4', name: 'BrightNet Internet', note: 'Internet, December', category: 'utilities', amount: 79.00, due: '2026-12-05', paid: false },
  { id: 'b5', name: 'CallWave Mobile', note: 'Two phone lines', category: 'utilities', amount: 55.00, due: '2026-12-08', paid: false },
  { id: 'b6', name: 'Northside Electric', note: 'Electric, December', category: 'utilities', amount: 118.40, due: '2026-12-10', paid: false },
  { id: 'b7', name: 'Meadow Insurance', note: 'Home insurance', category: 'housing', amount: 49.19, due: '2026-12-12', paid: false },
  { id: 'b8', name: 'Riverdale School', note: 'School lunch fund', category: 'health', amount: 25.00, due: '2026-12-15', paid: false },
];
