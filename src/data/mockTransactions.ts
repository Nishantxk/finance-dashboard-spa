import type { Transaction } from '../types';

const getDate = (monthOffset: number, day: number) => {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(1);
  date.setMonth(date.getMonth() - monthOffset);
  const maxDays = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  date.setDate(Math.min(day, maxDays));
  return date.toISOString();
};

export const mockTransactions: Transaction[] = [
  { id: 't1', date: getDate(5, 2), amount: 92000, category: 'Salary', type: 'income', description: 'Monthly salary credit' },
  { id: 't2', date: getDate(5, 4), amount: 3500, category: 'Freelance', type: 'income', description: 'Logo design project' },
  { id: 't3', date: getDate(5, 5), amount: 1250, category: 'Investment', type: 'income', description: 'Mutual fund dividend' },
  { id: 't4', date: getDate(5, 7), amount: 1800, category: 'Food', type: 'expense', description: 'Grocery run' },
  { id: 't5', date: getDate(5, 10), amount: 950, category: 'Transport', type: 'expense', description: 'Cab rides and metro card' },
  { id: 't6', date: getDate(5, 13), amount: 4200, category: 'Shopping', type: 'expense', description: 'Winter clothing' },

  { id: 't7', date: getDate(4, 1), amount: 92000, category: 'Salary', type: 'income', description: 'Monthly salary credit' },
  { id: 't8', date: getDate(4, 6), amount: 4700, category: 'Freelance', type: 'income', description: 'Landing page build' },
  { id: 't9', date: getDate(4, 8), amount: 980, category: 'Investment', type: 'income', description: 'Bond coupon payout' },
  { id: 't10', date: getDate(4, 10), amount: 2200, category: 'Food', type: 'expense', description: 'Dining and groceries' },
  { id: 't11', date: getDate(4, 12), amount: 1400, category: 'Utilities', type: 'expense', description: 'Electricity bill' },
  { id: 't12', date: getDate(4, 17), amount: 760, category: 'Health', type: 'expense', description: 'Pharmacy purchase' },

  { id: 't13', date: getDate(3, 2), amount: 94000, category: 'Salary', type: 'income', description: 'Monthly salary credit' },
  { id: 't14', date: getDate(3, 5), amount: 2100, category: 'Investment', type: 'income', description: 'ETF dividend' },
  { id: 't15', date: getDate(3, 7), amount: 3000, category: 'Freelance', type: 'income', description: 'Copywriting assignment' },
  { id: 't16', date: getDate(3, 9), amount: 2500, category: 'Shopping', type: 'expense', description: 'Household items' },
  { id: 't17', date: getDate(3, 14), amount: 1280, category: 'Transport', type: 'expense', description: 'Fuel and tolls' },
  { id: 't18', date: getDate(3, 21), amount: 1900, category: 'Entertainment', type: 'expense', description: 'Weekend outing' },

  { id: 't19', date: getDate(2, 1), amount: 94000, category: 'Salary', type: 'income', description: 'Monthly salary credit' },
  { id: 't20', date: getDate(2, 5), amount: 4000, category: 'Freelance', type: 'income', description: 'SEO audit project' },
  { id: 't21', date: getDate(2, 8), amount: 1100, category: 'Investment', type: 'income', description: 'REIT distribution' },
  { id: 't22', date: getDate(2, 11), amount: 2600, category: 'Food', type: 'expense', description: 'Festival groceries' },
  { id: 't23', date: getDate(2, 13), amount: 1650, category: 'Utilities', type: 'expense', description: 'Internet and mobile bill' },
  { id: 't24', date: getDate(2, 18), amount: 2100, category: 'Health', type: 'expense', description: 'Dental checkup' },

  { id: 't25', date: getDate(1, 1), amount: 96000, category: 'Salary', type: 'income', description: 'Monthly salary credit' },
  { id: 't26', date: getDate(1, 6), amount: 2600, category: 'Investment', type: 'income', description: 'Stock dividends' },
  { id: 't27', date: getDate(1, 7), amount: 5200, category: 'Freelance', type: 'income', description: 'Dashboard consulting' },
  { id: 't28', date: getDate(1, 10), amount: 3100, category: 'Shopping', type: 'expense', description: 'Home decor items' },
  { id: 't29', date: getDate(1, 15), amount: 1400, category: 'Transport', type: 'expense', description: 'Airport transfers' },
  { id: 't30', date: getDate(1, 23), amount: 2400, category: 'Entertainment', type: 'expense', description: 'Concert tickets' },

  { id: 't31', date: getDate(0, 1), amount: 96000, category: 'Salary', type: 'income', description: 'Monthly salary credit' },
  { id: 't32', date: getDate(0, 3), amount: 4800, category: 'Freelance', type: 'income', description: 'App UX review' },
  { id: 't33', date: getDate(0, 4), amount: 1500, category: 'Investment', type: 'income', description: 'Index fund dividend' },
  { id: 't34', date: getDate(0, 9), amount: 2900, category: 'Food', type: 'expense', description: 'Monthly groceries' },
  { id: 't35', date: getDate(0, 14), amount: 1850, category: 'Utilities', type: 'expense', description: 'Water and power bills' },
  { id: 't36', date: getDate(0, 20), amount: 2650, category: 'Health', type: 'expense', description: 'Annual health check package' },
];
