import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Toast from './components/Toast';
import { useAppContext } from './context/AppContext';
import Dashboard from './pages/Dashboard';
import Insights from './pages/Insights';
import Transactions from './pages/Transactions';

const LoadingSkeleton = () => {
  return (
    <div className="space-y-4 p-4 md:p-6">
      <div className="grid animate-pulse gap-4 md:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="h-28 rounded-2xl bg-slate-200 dark:bg-slate-800" />
        ))}
      </div>
      <div className="grid animate-pulse gap-4 xl:grid-cols-2">
        <div className="h-72 rounded-2xl bg-slate-200 dark:bg-slate-800" />
        <div className="h-72 rounded-2xl bg-slate-200 dark:bg-slate-800" />
      </div>
      <div className="h-72 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
    </div>
  );
};

const App = () => {
  const { activePage, setActivePage, darkMode, toast, clearToast } = useAppContext();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const page = useMemo(() => {
    if (activePage === 'transactions') return <Transactions />;
    if (activePage === 'insights') return <Insights />;
    return <Dashboard />;
  }, [activePage]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-50">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(251,191,36,0.15),_transparent_55%),radial-gradient(circle_at_90%_10%,_rgba(14,165,233,0.12),_transparent_40%)]" />
      <Navbar onMobileMenuToggle={() => setMobileNavOpen(true)} />

      <div className="mx-auto flex max-w-7xl">
        <Sidebar
          activePage={activePage}
          onChange={setActivePage}
          mobileOpen={mobileNavOpen}
          onCloseMobile={() => setMobileNavOpen(false)}
        />

        <main className="min-h-[calc(100vh-65px)] flex-1 p-4 pb-24 md:p-6 md:pb-6">
          {loading ? (
            <LoadingSkeleton />
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={activePage}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
              >
                {page}
              </motion.div>
            </AnimatePresence>
          )}
        </main>
      </div>

      <Toast message={toast?.message ?? null} onClose={clearToast} />
    </div>
  );
};

export default App;
