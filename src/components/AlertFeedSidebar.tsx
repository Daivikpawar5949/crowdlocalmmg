import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, Info, AlertTriangle, Trash2, Users } from 'lucide-react';
import { useDashboardStore, Alert, StaffMember } from '../store';

export const AlertFeedSidebar: React.FC = () => {
  const { alerts, staff, clearAlerts } = useDashboardStore();

  const getAlertIcon = (severity: Alert['severity']) => {
    switch (severity) {
      case 'critical':
        return <AlertCircle size={16} className="text-critical-red" />;
      case 'warning':
        return <AlertTriangle size={16} className="text-warning-amber" />;
      case 'info':
        return <Info size={16} className="text-neon-blue" />;
    }
  };

  const getSeverityColor = (severity: Alert['severity']) => {
    switch (severity) {
      case 'critical':
        return 'border-critical-red/50 bg-critical-red/5';
      case 'warning':
        return 'border-warning-amber/50 bg-warning-amber/5';
      case 'info':
        return 'border-neon-blue/50 bg-neon-blue/5';
    }
  };

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  return (
    <div className="w-96 bg-navy-800/50 border-l border-neon-blue/20 flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="border-b border-neon-blue/20 p-4">
        <h2 className="text-sm font-bold text-neon-blue uppercase tracking-wider mb-2">Alert Feed</h2>
        <p className="text-xs text-neon-blue/60">{alerts.length} active alerts</p>
      </div>

      {/* Alerts */}
      <div className="flex-1 overflow-y-auto space-y-2 p-4">
        <AnimatePresence mode="popLayout">
          {alerts.length === 0 ? (
            <motion.div
              className="h-full flex items-center justify-center text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div>
                <AlertCircle size={32} className="mx-auto mb-2 text-neon-green/50" />
                <p className="text-xs text-neon-blue/60">No active alerts</p>
              </div>
            </motion.div>
          ) : (
            alerts.map((alert) => (
              <motion.div
                key={alert.id}
                className={`backdrop-blur-md border rounded-lg p-3 text-xs ${getSeverityColor(alert.severity)}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                layout
              >
                <div className="flex gap-2 items-start">
                  <div className="flex-shrink-0 mt-0.5">{getAlertIcon(alert.severity)}</div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-neon-blue">{alert.zone}</p>
                    <p className="text-neon-blue/80 mt-1">{alert.message}</p>
                    <p className="text-neon-blue/50 mt-1">{formatTime(alert.timestamp)}</p>
                  </div>
                </div>
                <button className="mt-2 w-full bg-neon-green/20 hover:bg-neon-green/30 text-neon-green py-1.5 rounded text-xs font-bold uppercase transition">
                  Respond
                </button>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      {/* Staff Status */}
      <div className="border-t border-neon-blue/20 p-4">
        <h3 className="text-xs font-bold text-neon-blue uppercase tracking-wider mb-3 flex items-center gap-2">
          <Users size={14} />
          Staff Status
        </h3>
        <div className="space-y-2">
          {staff.slice(0, 5).map((member) => (
            <motion.div
              key={member.id}
              className="flex items-center gap-2 text-xs p-2 bg-navy-700/30 rounded border border-neon-blue/20"
              whileHover={{ backgroundColor: '#1a1f3a' }}
            >
              <div
                className={`w-2 h-2 rounded-full ${
                  member.status === 'available'
                    ? 'bg-neon-green'
                    : member.status === 'busy'
                    ? 'bg-warning-amber'
                    : 'bg-neon-blue/40'
                }`}
              />
              <span className="text-neon-blue/80">{member.name}</span>
              <span className="text-neon-blue/40">{member.zone}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Footer */}
      {alerts.length > 0 && (
        <div className="border-t border-neon-blue/20 p-4">
          <button
            onClick={clearAlerts}
            className="w-full flex items-center justify-center gap-2 text-xs text-neon-blue/60 hover:text-neon-blue transition py-2"
          >
            <Trash2 size={14} />
            Clear Alerts
          </button>
        </div>
      )}
    </div>
  );
};
