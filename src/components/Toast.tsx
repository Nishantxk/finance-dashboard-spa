import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaCheckCircle } from 'react-icons/fa';

interface ToastProps {
  message: string | null;
  onClose: () => void;
}

const Toast = ({ message, onClose }: ToastProps) => {
  useEffect(() => {
    if (!message) return;
    const timeout = window.setTimeout(onClose, 3000);
    return () => window.clearTimeout(timeout);
  }, [message, onClose]);

  return (
    <div className="pointer-events-none fixed bottom-20 right-4 z-[60] md:bottom-4">
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm text-white shadow-xl dark:bg-slate-100 dark:text-slate-900"
          >
            <FaCheckCircle className="text-emerald-400 dark:text-emerald-600" />
            <span>{message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Toast;
