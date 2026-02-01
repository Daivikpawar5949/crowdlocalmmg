import { motion } from 'framer-motion';
import { ChevronDown, TrendingUp, TrendingDown } from 'lucide-react';
import { Zone } from '../store';
import { useState } from 'react';

interface ZoneCardProps {
  zone: Zone;
  onSelect: (zone: Zone) => void;
  trend?: { time: string; occupancy: number }[];
}

export const ZoneCard: React.FC<ZoneCardProps> = ({ zone, onSelect, trend = [] }) => {
  const [expanded, setExpanded] = useState(false);
  const cdi = (zone.currentPeople / zone.capacity) * 100;
  const trendData = trend.slice(-10);
  const isGrowing =
    trendData.length > 1
      ? trendData[trendData.length - 1].occupancy > trendData[0].occupancy
      : false;

  const statusColor = {
    green: 'border-neon-green bg-neon-green/5',
    amber: 'border-warning-amber bg-warning-amber/5',
    red: 'border-critical-red bg-critical-red/5',
  };

  const textColor = {
    green: 'text-neon-green',
    amber: 'text-warning-amber',
    red: 'text-critical-red',
  };

  return (
    <motion.div
      className={`backdrop-blur-md bg-navy-700/40 border ${statusColor[zone.status]} rounded-lg p-4 cursor-pointer transition-all hover:bg-navy-700/60`}
      onClick={() => {
        setExpanded(!expanded);
        onSelect(zone);
      }}
      layout
    >
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="text-sm font-bold text-neon-blue uppercase tracking-wider">{zone.name}</h3>
          <p className={`text-2xl font-bold ${textColor[zone.status]} mt-1`}>
            {Math.round(cdi)}%
          </p>
        </div>
        <motion.div animate={{ rotate: expanded ? 180 : 0 }}>
          <ChevronDown size={16} className={textColor[zone.status]} />
        </motion.div>
      </div>

      <div className="flex items-center gap-2 mb-3">
        <div className="flex-1 bg-navy-800 rounded h-2 overflow-hidden">
          <motion.div
            className={`h-full ${
              zone.status === 'green'
                ? 'bg-neon-green'
                : zone.status === 'amber'
                ? 'bg-warning-amber'
                : 'bg-critical-red'
            }`}
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(cdi, 100)}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
        <span className="text-xs text-neon-blue/60">
          {zone.currentPeople}/{zone.capacity}
        </span>
      </div>

      {trendData.length > 0 && (
        <div className="mb-3 h-12 bg-navy-800/30 rounded p-2">
          <div className="text-xs text-neon-blue/60">
            Trend: {isGrowing ? '↗️' : '↘️'} {Math.abs(trendData[trendData.length - 1].occupancy - trendData[0].occupancy)}%
          </div>
        </div>
      )}

      <div className="flex items-center gap-1 text-xs">
        {isGrowing ? (
          <>
            <TrendingUp size={12} className="text-warning-amber" />
            <span className="text-warning-amber">Growing</span>
          </>
        ) : (
          <>
            <TrendingDown size={12} className="text-neon-green" />
            <span className="text-neon-green">Stable</span>
          </>
        )}
      </div>

      {expanded && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-4 pt-4 border-t border-neon-blue/20 space-y-2 text-xs"
        >
          <div className="flex justify-between">
            <span className="text-neon-blue/60">Status:</span>
            <span className={textColor[zone.status]}>{zone.status.toUpperCase()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neon-blue/60">Temperature:</span>
            <span className="text-neon-blue">{zone.temperature || '--'}°C</span>
          </div>
          <button className="w-full mt-3 bg-neon-green/20 hover:bg-neon-green/30 text-neon-green py-2 rounded text-xs font-bold uppercase transition">
            Dispatch Resource
          </button>
        </motion.div>
      )}
    </motion.div>
  );
};
