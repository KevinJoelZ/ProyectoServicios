'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

interface SuccessNotificationProps {
  show: boolean;
  message?: string;
  duration?: number;
  onClose?: () => void;
}

export function SuccessNotification({
  show,
  message = 'Datos guardados con éxito',
  duration = 3000,
  onClose,
}: SuccessNotificationProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (show) {
      setIsVisible(true);
      const timer = setTimeout(() => {
        setIsVisible(false);
        onClose?.();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [show, duration, onClose]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -50, scale: 0.9 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="fixed top-24 right-4 z-50 max-w-sm"
        >
          <div className="bg-sky-400 dark:bg-sky-600 text-white px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3 border-2 border-sky-300 dark:border-sky-500">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            >
              <CheckCircle className="w-6 h-6" />
            </motion.div>
            <span className="font-semibold text-sm">{message}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
