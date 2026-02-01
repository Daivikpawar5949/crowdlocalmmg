import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Send, AlertTriangle, Radio } from 'lucide-react';
import { useDashboardStore } from '../store';

interface FABProps {
  onDispatch?: () => void;
  onBroadcast?: () => void;
  onEmergency?: () => void;
}

export const FloatingActionButton: React.FC<FABProps> = ({
  onDispatch,
  onBroadcast,
  onEmergency,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const { toggleChaosMode } = useDashboardStore();

  const actions = [
    {
      label: 'Broadcast',
      icon: <Radio size={20} />,
      color: 'bg-neon-blue',
      onClick: () => {
        onBroadcast?.();
        setIsOpen(false);
      },
    },
    {
      label: 'Dispatch',
      icon: <Send size={20} />,
      color: 'bg-neon-green',
      onClick: () => {
        onDispatch?.();
        setIsOpen(false);
      },
    },
    {
      label: 'Emergency',
      icon: <AlertTriangle size={20} />,
      color: 'bg-critical-red',
      onClick: () => {
        onEmergency?.();
        setIsOpen(false);
      },
    },
  ];

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="absolute bottom-20 right-0 space-y-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {actions.map((action, index) => (
              <motion.button
                key={action.label}
                className={`flex items-center gap-2 ${action.color} text-white py-3 px-4 rounded-full shadow-lg hover:shadow-xl transition-shadow font-bold text-sm`}
                onClick={action.onClick}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                {action.icon}
                {action.label}
              </motion.button>
            ))}

            {/* Secret Chaos Mode trigger */}
            <motion.button
              className="flex items-center gap-2 bg-purple-600 text-white py-2 px-3 rounded-full text-xs font-bold opacity-50 hover:opacity-100 transition"
              onClick={() => {
                toggleChaosMode();
                setIsOpen(false);
              }}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 0.5, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.05 }}
              title="Secret: Toggle Chaos Mode"
            >
              ⚡ Chaos
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        className="bg-neon-green text-navy-900 w-16 h-16 rounded-full shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center font-bold text-2xl"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <motion.div animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.2 }}>
          <Plus size={24} />
        </motion.div>
      </motion.button>
    </div>
  );
};
