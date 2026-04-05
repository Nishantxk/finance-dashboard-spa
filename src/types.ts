export type TransactionType = 'income' | 'expense';

export type ExpenseCategory =
  | 'Food'
  | 'Transport'
  | 'Shopping'
  | 'Entertainment'
  | 'Utilities'
  | 'Health';

export type IncomeCategory = 'Salary' | 'Freelance' | 'Investment';

export type TransactionCategory = ExpenseCategory | IncomeCategory;

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  category: TransactionCategory;
  type: TransactionType;
  description: string;
}

export type Role = 'viewer' | 'admin';

export type PageName = 'dashboard' | 'transactions' | 'insights';

export interface Filters {
  search: string;
  category: string;
  type: '' | TransactionType;
  month: string;
}

export const expenseCategories: ExpenseCategory[] = [
  'Food',
  'Transport',
  'Shopping',
  'Entertainment',
  'Utilities',
  'Health',
];

export const incomeCategories: IncomeCategory[] = ['Salary', 'Freelance', 'Investment'];

export const allCategories: TransactionCategory[] = [...expenseCategories, ...incomeCategories];
