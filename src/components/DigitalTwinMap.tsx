import { motion } from 'framer-motion';
import { Zone } from '../store';
import { Heart, Droplets, Shield } from 'lucide-react';

interface DigitalTwinMapProps {
  zones: Zone[];
  onZoneClick: (zone: Zone) => void;
  selectedZone?: string | null;
}

export const DigitalTwinMap: React.FC<DigitalTwinMapProps> = ({ zones, onZoneClick, selectedZone }) => {
  const getHeatColor = (cdi: number) => {
    if (cdi < 60) return '#00ff41'; // Neon Green
    if (cdi < 85) return '#fbbf24'; // Amber
    return '#dc2626'; // Red
  };

  const getOpacity = (cdi: number) => {
    return Math.max(0.3, Math.min(1, cdi / 100));
  };

  const renderIsometricZone = (zone: Zone, index: number) => {
    const cdi = (zone.currentPeople / zone.capacity) * 100;
    const heatColor = getHeatColor(cdi);
    const opacity = getOpacity(cdi);
    const isSelected = selectedZone === zone.id;

    // Isometric-like positioning
    const baseX = 100 + index * 180;
    const baseY = 150 + (index % 2) * 120;

    return (
      <motion.g
        key={zone.id}
        onClick={() => onZoneClick(zone)}
        style={{ cursor: 'pointer' }}
        whileHover={{ scale: 1.05 }}
      >
        {/* Isometric box shadow/depth */}
        <motion.polygon
          points={`${baseX},${baseY + 40} ${baseX + 40},${baseY + 60} ${baseX + 80},${baseY + 40} ${baseX + 40},${baseY + 20}`}
          fill={heatColor}
          opacity={opacity * 0.3}
        />

        {/* Main isometric box */}
        <motion.polygon
          points={`${baseX},${baseY} ${baseX + 40},${baseY + 20} ${baseX + 80},${baseY} ${baseX + 40},${baseY - 20}`}
          fill={heatColor}
          opacity={opacity}
          stroke={isSelected ? heatColor : heatColor}
          strokeWidth={isSelected ? 3 : 1}
          animate={{
            opacity: isSelected ? 1 : opacity,
          }}
          transition={{ duration: 0.3 }}
        />

        {/* Zone label */}
        <text
          x={baseX + 40}
          y={baseY + 35}
          textAnchor="middle"
          className="text-xs font-bold fill-white"
        >
          {zone.name}
        </text>

        {/* CDI percentage */}
        <text
          x={baseX + 40}
          y={baseY + 50}
          textAnchor="middle"
          className="text-xs fill-neon-blue"
        >
          {Math.round(cdi)}%
        </text>
      </motion.g>
    );
  };

  return (
    <div className="w-full h-full flex flex-col">
      {/* SVG Map */}
      <svg className="flex-1 w-full" viewBox="0 0 1000 600" style={{ backgroundColor: '#0a0e27' }}>
        {/* Grid background */}
        <defs>
          <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#1a1f3a" strokeWidth="0.5" />
          </pattern>
          <linearGradient id="heatGradient" x1="0%" y1="0%" x2="100%">
            <stop offset="0%" stopColor="#00ff41" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#fbbf24" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#dc2626" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        {/* Background patterns */}
        <rect width="1000" height="600" fill="url(#grid)" />

        {/* POI Legend/Indicators */}
        <g>
          {/* First Aid */}
          <circle cx="150" cy="80" r="15" fill="none" stroke="#dc2626" strokeWidth="2" opacity="0.5" />
          <text x="150" y="110" textAnchor="middle" className="text-xs fill-critical-red">
            🏥 First Aid
          </text>

          {/* Water Stations */}
          <circle cx="850" cy="80" r="15" fill="none" stroke="#00d4ff" strokeWidth="2" opacity="0.5" />
          <text x="850" y="110" textAnchor="middle" className="text-xs fill-neon-blue">
            💧 Water
          </text>

          {/* Security */}
          <circle cx="500" cy="60" r="15" fill="none" stroke="#00ff41" strokeWidth="2" opacity="0.5" />
          <text x="500" y="90" textAnchor="middle" className="text-xs fill-neon-green">
            🛡️ Security
          </text>
        </g>

        {/* Zone visualization */}
        {zones.map((zone, index) => renderIsometricZone(zone, index))}

        {/* Legend */}
        <g transform="translate(800, 500)">
          <rect width="180" height="80" fill="#0a0e27" stroke="#1a1f3a" strokeWidth="1" rx="4" />
          <text x="10" y="18" className="text-xs font-bold fill-neon-blue">
            CDI Status
          </text>
          <rect x="10" y="25" width="12" height="12" fill="#00ff41" />
          <text x="28" y="34" className="text-xs fill-neon-green">
            &lt;60%
          </text>
          <rect x="10" y="45" width="12" height="12" fill="#fbbf24" />
          <text x="28" y="54" className="text-xs fill-warning-amber">
            60-85%
          </text>
          <rect x="10" y="65" width="12" height="12" fill="#dc2626" />
          <text x="28" y="74" className="text-xs fill-critical-red">
            &gt;85%
          </text>
        </g>
      </svg>

      {/* Control hints */}
      <div className="bg-navy-800/50 border-t border-neon-blue/20 px-4 py-2 text-xs text-neon-blue/60">
        Click on zones to select and dispatch resources
      </div>
    </div>
  );
};
