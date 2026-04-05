import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import type { PropsWithChildren } from 'react';
import { mockTransactions } from '../data/mockTransactions';
import type { Filters, PageName, Role, Transaction } from '../types';

interface ToastState {
  id: number;
  message: string;
}

interface AppContextType {
  transactions: Transaction[];
  role: Role;
  filters: Filters;
  activePage: PageName;
  darkMode: boolean;
  toast: ToastState | null;
  setRole: (role: Role) => void;
  setFilters: (next: Partial<Filters>) => void;
  clearFilter: (key: keyof Filters) => void;
  clearAllFilters: () => void;
  setActivePage: (page: PageName) => void;
  setDarkMode: (enabled: boolean) => void;
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  editTransaction: (id: string, updates: Omit<Transaction, 'id'>) => void;
  deleteTransaction: (id: string) => void;
  clearToast: () => void;
}

const STORAGE_KEYS = {
  transactions: 'finance-dashboard-transactions',
  role: 'finance-dashboard-role',
  darkMode: 'finance-dashboard-dark-mode',
};

const defaultFilters: Filters = {
  search: '',
  category: '',
  type: '',
  month: '',
};

const AppContext = createContext<AppContextType | null>(null);

const readFromStorage = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
};

export const AppProvider = ({ children }: PropsWithChildren) => {
  const [transactions, setTransactions] = useState<Transaction[]>(() =>
    readFromStorage<Transaction[]>(STORAGE_KEYS.transactions, mockTransactions)
  );
  const [roleState, setRoleState] = useState<Role>(() =>
    readFromStorage<Role>(STORAGE_KEYS.role, 'viewer')
  );
  const [filtersState, setFiltersState] = useState<Filters>(defaultFilters);
  const [activePageState, setActivePageState] = useState<PageName>('dashboard');
  const [darkModeState, setDarkModeState] = useState<boolean>(() =>
    readFromStorage<boolean>(STORAGE_KEYS.darkMode, false)
  );
  const [toast, setToast] = useState<ToastState | null>(null);

  const persistTransactions = useCallback((next: Transaction[]) => {
    setTransactions(next);
    localStorage.setItem(STORAGE_KEYS.transactions, JSON.stringify(next));
  }, []);

  const setRole = useCallback((nextRole: Role) => {
    setRoleState(nextRole);
    localStorage.setItem(STORAGE_KEYS.role, JSON.stringify(nextRole));
  }, []);

  const setDarkMode = useCallback((enabled: boolean) => {
    setDarkModeState(enabled);
    localStorage.setItem(STORAGE_KEYS.darkMode, JSON.stringify(enabled));
  }, []);

  const setFilters = useCallback((next: Partial<Filters>) => {
    setFiltersState((prev) => ({ ...prev, ...next }));
  }, []);

  const clearFilter = useCallback((key: keyof Filters) => {
    setFiltersState((prev) => ({ ...prev, [key]: '' }));
  }, []);

  const clearAllFilters = useCallback(() => {
    setFiltersState(defaultFilters);
  }, []);

  const setActivePage = useCallback((page: PageName) => {
    setActivePageState(page);
  }, []);

  const showToast = useCallback((message: string) => {
    setToast({ id: Date.now(), message });
  }, []);

  const addTransaction = useCallback(
    (transaction: Omit<Transaction, 'id'>) => {
      const next: Transaction = { ...transaction, id: crypto.randomUUID() };
      persistTransactions([next, ...transactions]);
      showToast('Transaction added successfully.');
    },
    [persistTransactions, showToast, transactions]
  );

  const editTransaction = useCallback(
    (id: string, updates: Omit<Transaction, 'id'>) => {
      const next = transactions.map((transaction) =>
        transaction.id === id ? { ...updates, id } : transaction
      );
      persistTransactions(next);
      showToast('Transaction updated successfully.');
    },
    [persistTransactions, showToast, transactions]
  );

  const deleteTransaction = useCallback(
    (id: string) => {
      const next = transactions.filter((transaction) => transaction.id !== id);
      persistTransactions(next);
      showToast('Transaction removed successfully.');
    },
    [persistTransactions, showToast, transactions]
  );

  const clearToast = useCallback(() => setToast(null), []);

  const value = useMemo<AppContextType>(
    () => ({
      transactions,
      role: roleState,
      filters: filtersState,
      activePage: activePageState,
      darkMode: darkModeState,
      toast,
      setRole,
      setFilters,
      clearFilter,
      clearAllFilters,
      setActivePage,
      setDarkMode,
      addTransaction,
      editTransaction,
      deleteTransaction,
      clearToast,
    }),
    [
      activePageState,
      clearAllFilters,
      clearFilter,
      clearToast,
      darkModeState,
      deleteTransaction,
      editTransaction,
      filtersState,
      roleState,
      setActivePage,
      setDarkMode,
      setFilters,
      setRole,
      toast,
      transactions,
      addTransaction,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};
