import type { ReactElement } from 'react';
import { FaChartPie, FaLightbulb, FaListAlt } from 'react-icons/fa';
import type { PageName } from '../types';

interface SidebarProps {
  activePage: PageName;
  onChange: (page: PageName) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const navItems: { page: PageName; label: string; icon: ReactElement }[] = [
  { page: 'dashboard', label: 'Dashboard', icon: <FaChartPie /> },
  { page: 'transactions', label: 'Transactions', icon: <FaListAlt /> },
  { page: 'insights', label: 'Insights', icon: <FaLightbulb /> },
];

const baseButtonClass =
  'flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition';

const Sidebar = ({ activePage, onChange, mobileOpen, onCloseMobile }: SidebarProps) => {
  return (
    <>
      <aside className="hidden w-64 border-r border-slate-200 bg-white/70 p-5 dark:border-slate-800 dark:bg-slate-900/40 md:block">
        <p className="mb-4 text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Navigation</p>
        <nav className="space-y-1">
          {navItems.map((item) => {
            const isActive = activePage === item.page;
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => onChange(item.page)}
                className={`${baseButtonClass} ${
                  isActive
                    ? 'bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-200'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            );
          })}
        </nav>
      </aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm md:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        >
          <aside
            className="h-full w-64 bg-white p-4 dark:bg-slate-950"
            onClick={(event) => event.stopPropagation()}
          >
            <p className="mb-4 text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Menu</p>
            <nav className="space-y-2">
              {navItems.map((item) => {
                const isActive = activePage === item.page;
                return (
                  <button
                    key={item.page}
                    type="button"
                    onClick={() => {
                      onChange(item.page);
                      onCloseMobile();
                    }}
                    className={`${baseButtonClass} w-full ${
                      isActive
                        ? 'bg-amber-100 text-amber-900 dark:bg-amber-500/20 dark:text-amber-200'
                        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                    }`}
                  >
                    {item.icon}
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-slate-200 bg-white/95 px-2 py-2 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90 md:hidden">
        {navItems.map((item) => {
          const isActive = activePage === item.page;
          return (
            <button
              key={item.page}
              type="button"
              onClick={() => onChange(item.page)}
              className={`flex flex-col items-center gap-1 rounded-lg py-2 text-xs font-medium transition ${
                isActive
                  ? 'text-amber-600 dark:text-amber-400'
                  : 'text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
              }`}
            >
              <span className="text-base">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
};

export default Sidebar;
