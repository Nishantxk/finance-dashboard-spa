import type { ChangeEvent } from 'react';
import { FaMoon, FaSun, FaBars } from 'react-icons/fa';
import { useAppContext } from '../context/AppContext';

interface NavbarProps {
  onMobileMenuToggle: () => void;
}

const Navbar = ({ onMobileMenuToggle }: NavbarProps) => {
  const { role, setRole, darkMode, setDarkMode } = useAppContext();

  const handleRoleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const nextRole = event.target.value === 'admin' ? 'admin' : 'viewer';
    setRole(nextRole);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-slate-950/85 md:px-6">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 md:hidden"
            onClick={onMobileMenuToggle}
            aria-label="Open navigation"
          >
            <FaBars />
          </button>
          <div>
            <p className="font-serif text-xl tracking-wide text-slate-900 dark:text-slate-50">Finance Dashboard</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Smart personal money analytics</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <label className="sr-only" htmlFor="role-switcher">
            Role switcher
          </label>
          <select
            id="role-switcher"
            value={role}
            onChange={handleRoleChange}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 outline-none ring-amber-400 transition focus:ring-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>

          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
