import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { useDashboardStore } from '../store';

export const StatusRibbon: React.FC = () => {
  const { zones, chaosMode } = useDashboardStore();

  const hasAlert = zones.some((z) => z.status === 'red');
  const hasWarning = zones.some((z) => z.status === 'amber');
  const isHealthy = !hasAlert && !hasWarning;

  const pulseColor = chaosMode || hasAlert ? 'bg-critical-red' : hasWarning ? 'bg-warning-amber' : 'bg-neon-green';
  const statusText = chaosMode ? 'SYSTEM OVERLOAD' : hasAlert ? 'CRITICAL ALERT' : hasWarning ? 'WARNING' : 'SYSTEM HEALTHY';

  return (
    <div className="bg-navy-800 border-b border-neon-blue/30 px-6 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <motion.div
            className={`w-4 h-4 rounded-full ${pulseColor}`}
            animate={{
              boxShadow: [
                `0 0 0 0 rgba(${hasAlert || chaosMode ? '220, 38, 38' : hasWarning ? '251, 191, 36' : '0, 255, 65'}, 0.7)`,
                `0 0 0 10px rgba(${hasAlert || chaosMode ? '220, 38, 38' : hasWarning ? '251, 191, 36' : '0, 255, 65'}, 0)`,
              ],
            }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <div>
            <p className="text-xs text-neon-blue/60 uppercase tracking-wider">System Status</p>
            <p className={`font-bold tracking-wider ${
              chaosMode || hasAlert ? 'text-critical-red' : hasWarning ? 'text-warning-amber' : 'text-neon-green'
            }`}>
              {statusText}
            </p>
          </div>
        </div>

        <div className="flex gap-6 text-sm">
          <div className="text-center">
            <p className="text-neon-blue/60 uppercase text-xs tracking-wider">Active Zones</p>
            <p className="text-2xl font-bold text-neon-blue">{zones.length}</p>
          </div>
          <div className="text-center">
            <p className="text-neon-blue/60 uppercase text-xs tracking-wider">Total Occupancy</p>
            <p className="text-2xl font-bold text-neon-blue">
              {Math.round(zones.reduce((sum, z) => sum + z.currentPeople, 0) / zones.length)}%
            </p>
          </div>
          <div className="text-center">
            <p className="text-neon-blue/60 uppercase text-xs tracking-wider">Alerts</p>
            <p className={`text-2xl font-bold ${
              chaosMode ? 'text-critical-red' : zones.filter(z => z.status === 'red').length > 0 ? 'text-critical-red' : 'text-neon-green'
            }`}>
              {zones.filter(z => z.status === 'red').length}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
