import { useEffect, useState, useRef } from 'react';
import { useDashboardStore, Zone, StaffMember } from '../store';
import { SimulationEngine } from '../SimulationEngine';
import { StatusRibbon } from './StatusRibbon';
import { DigitalTwinMap } from './DigitalTwinMap';
import { ZoneCard } from './ZoneCard';
import { FloatingActionButton } from './FloatingActionButton';
import { AlertFeedSidebar } from './AlertFeedSidebar';
import { NavigationSidebar } from './NavigationSidebar';
import { motion } from 'framer-motion';

const INITIAL_ZONES: Zone[] = [
  {
    id: 'zone-1',
    name: 'Main Stage',
    x: 200,
    y: 150,
    currentPeople: 1500,
    capacity: 3000,
    status: 'green',
    temperature: 22,
  },
  {
    id: 'zone-2',
    name: 'Gate North',
    x: 500,
    y: 100,
    currentPeople: 800,
    capacity: 2000,
    status: 'green',
    temperature: 20,
  },
  {
    id: 'zone-3',
    name: 'Food Court',
    x: 300,
    y: 400,
    currentPeople: 2100,
    capacity: 2500,
    status: 'amber',
    temperature: 24,
  },
  {
    id: 'zone-4',
    name: 'Parking Lot',
    x: 700,
    y: 350,
    currentPeople: 500,
    capacity: 1500,
    status: 'green',
    temperature: 19,
  },
  {
    id: 'zone-5',
    name: 'VIP Area',
    x: 450,
    y: 250,
    currentPeople: 300,
    capacity: 500,
    status: 'green',
    temperature: 21,
  },
];

const INITIAL_STAFF: StaffMember[] = [
  { id: 's1', name: 'John Davis', zone: 'Main Stage', status: 'available', x: 200, y: 150 },
  { id: 's2', name: 'Sarah Chen', zone: 'Gate North', status: 'busy', x: 500, y: 100 },
  { id: 's3', name: 'Mike Johnson', zone: 'Food Court', status: 'available', x: 300, y: 400 },
  { id: 's4', name: 'Emma Wilson', zone: 'Parking Lot', status: 'offline', x: 700, y: 350 },
  { id: 's5', name: 'Alex Kumar', zone: 'VIP Area', status: 'available', x: 450, y: 250 },
];

export const Dashboard: React.FC = () => {
  const { zones, updateZones, addAlert, selectZone, selectedZone, updateStaff, chaosMode } =
    useDashboardStore();
  const [navOpen, setNavOpen] = useState(false);
  const [zonesTrend, setZonesTrend] = useState<Map<string, { time: string; occupancy: number }[]>>(
    new Map()
  );
  const simulationRef = useRef<SimulationEngine | null>(null);

  useEffect(() => {
    // Initialize simulation engine
    simulationRef.current = new SimulationEngine(INITIAL_ZONES);
    updateZones(INITIAL_ZONES);
    updateStaff(INITIAL_STAFF);

    // Start simulation
    simulationRef.current.start((newZones, alerts) => {
      // Apply chaos mode if active
      const processedZones = chaosMode
        ? newZones.map((z) =>
            ['zone-1', 'zone-2', 'zone-3'].includes(z.id)
              ? { ...z, status: 'red' as const, currentPeople: z.capacity * 1.2 }
              : z
          )
        : newZones;

      updateZones(processedZones);

      // Track trends
      setZonesTrend((prev) => {
        const newTrend = new Map(prev);
        processedZones.forEach((zone) => {
          const cdi = (zone.currentPeople / zone.capacity) * 100;
          const currentTrend = newTrend.get(zone.id) || [];
          newTrend.set(zone.id, [
            ...currentTrend.slice(-9),
            {
              time: new Date().toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
              }),
              occupancy: Math.round(cdi),
            },
          ]);
        });
        return newTrend;
      });

      // Add new alerts
      alerts.forEach((alert) => addAlert(alert));
    });

    return () => {
      simulationRef.current?.stop();
    };
  }, [updateZones, addAlert, updateStaff, chaosMode]);

  const handleMapZoneClick = (zone: Zone) => {
    selectZone(zone.id);
  };

  return (
    <div className="w-screen h-screen bg-navy-900 overflow-hidden flex">
      {/* Navigation Sidebar */}
      <NavigationSidebar isOpen={navOpen} onToggle={setNavOpen} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Status Ribbon */}
        <StatusRibbon />

        {/* Main Layout */}
        <div className="flex-1 flex gap-0 overflow-hidden">
          {/* Left Panel - Zone Cards */}
          <motion.div
            className="w-72 bg-navy-800/20 border-r border-neon-blue/20 overflow-y-auto p-4 space-y-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-xs font-bold text-neon-blue uppercase tracking-wider mb-4">
              Zone Status
            </h3>
            {zones.map((zone) => (
              <ZoneCard
                key={zone.id}
                zone={zone}
                onSelect={handleMapZoneClick}
                trend={zonesTrend.get(zone.id)}
              />
            ))}
          </motion.div>

          {/* Center - Digital Twin Map */}
          <motion.div
            className="flex-1 overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <DigitalTwinMap zones={zones} onZoneClick={handleMapZoneClick} selectedZone={selectedZone} />
          </motion.div>

          {/* Right Panel - Alert Feed */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <AlertFeedSidebar />
          </motion.div>
        </div>
      </div>

      {/* Floating Action Button */}
      <FloatingActionButton
        onDispatch={() => alert('🚨 Dispatch modal would open here')}
        onBroadcast={() => alert('📻 Broadcast modal would open here')}
        onEmergency={() => alert('🆘 Emergency protocol activated')}
      />
    </div>
  );
};
