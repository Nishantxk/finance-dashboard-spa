import TransactionTable from '../components/TransactionTable';
import { useAppContext } from '../context/AppContext';

const Transactions = () => {
  const { role } = useAppContext();

  return (
    <div className="space-y-4">
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">Transactions</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Use filters to drill down into your transaction history.
        </p>
        {role === 'viewer' ? (
          <p className="mt-2 text-sm text-amber-700 dark:text-amber-300">
            Viewer mode is read-only. Switch to admin to add, edit, delete, or export data.
          </p>
        ) : null}
      </section>

      <TransactionTable />
    </div>
  );
};

export default Transactions;
