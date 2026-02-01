import { motion } from 'framer-motion';
import { Menu, X, BarChart3, Map, Users, Settings, LogOut } from 'lucide-react';
import { useState } from 'react';

interface NavigationSidebarProps {
  isOpen: boolean;
  onToggle: (open: boolean) => void;
}

export const NavigationSidebar: React.FC<NavigationSidebarProps> = ({ isOpen, onToggle }) => {
  const menuItems = [
    { icon: <Map size={18} />, label: 'Live Map', href: '#' },
    { icon: <BarChart3 size={18} />, label: 'Analytics', href: '#' },
    { icon: <Users size={18} />, label: 'Staff', href: '#' },
    { icon: <Settings size={18} />, label: 'Settings', href: '#' },
  ];

  return (
    <>
      {/* Mobile toggle button */}
      <button
        onClick={() => onToggle(!isOpen)}
        className="fixed top-4 left-4 z-40 md:hidden bg-neon-green text-navy-900 p-2 rounded hover:bg-neon-green/80 transition"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Sidebar */}
      <motion.div
        initial={{ x: -300 }}
        animate={{ x: isOpen ? 0 : -300 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="fixed left-0 top-0 w-64 h-screen bg-navy-900 border-r border-neon-blue/20 flex flex-col z-30 md:static md:translate-x-0"
      >
        {/* Logo */}
        <div className="p-6 border-b border-neon-blue/20">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h1 className="text-2xl font-bold text-neon-green tracking-wider">CROWD</h1>
            <p className="text-xs text-neon-blue/60 tracking-widest uppercase mt-1">Local Admin</p>
          </motion.div>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item, index) => (
            <motion.a
              key={item.label}
              href={item.href}
              className="flex items-center gap-3 text-sm text-neon-blue/80 hover:text-neon-green hover:bg-navy-800/50 rounded px-3 py-2 transition group relative overflow-hidden"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              whileHover={{ paddingLeft: 16 }}
            >
              <motion.div
                className="absolute inset-0 bg-neon-green/5 -z-10 opacity-0 group-hover:opacity-100"
                initial={false}
              />
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </motion.a>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-neon-blue/20 space-y-2">
          <motion.button
            className="w-full flex items-center justify-center gap-2 text-xs text-neon-blue/60 hover:text-critical-red transition py-2 font-bold uppercase tracking-wider"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <LogOut size={16} />
            Logout
          </motion.button>
          <p className="text-xs text-neon-blue/40 text-center mt-2">v1.0.0</p>
        </div>
      </motion.div>

      {/* Overlay */}
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => onToggle(false)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />
      )}
    </>
  );
};
