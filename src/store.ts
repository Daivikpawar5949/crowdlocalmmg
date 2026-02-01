import { create } from 'zustand';

export interface Zone {
  id: string;
  name: string;
  x: number;
  y: number;
  currentPeople: number;
  capacity: number;
  status: 'green' | 'amber' | 'red';
  temperature?: number;
}

export interface Alert {
  id: string;
  timestamp: number;
  zone: string;
  message: string;
  severity: 'info' | 'warning' | 'critical';
}

export interface StaffMember {
  id: string;
  name: string;
  zone: string;
  status: 'available' | 'busy' | 'offline';
  x: number;
  y: number;
}

interface DashboardStore {
  zones: Zone[];
  alerts: Alert[];
  staff: StaffMember[];
  chaosMode: boolean;
  selectedZone: string | null;
  updateZones: (zones: Zone[]) => void;
  addAlert: (alert: Alert) => void;
  updateStaff: (staff: StaffMember[]) => void;
  toggleChaosMode: () => void;
  selectZone: (zoneId: string | null) => void;
  clearAlerts: () => void;
}

export const useDashboardStore = create<DashboardStore>((set) => ({
  zones: [],
  alerts: [],
  staff: [],
  chaosMode: false,
  selectedZone: null,
  updateZones: (zones) => set({ zones }),
  addAlert: (alert) =>
    set((state) => ({
      alerts: [alert, ...state.alerts].slice(0, 20),
    })),
  updateStaff: (staff) => set({ staff }),
  toggleChaosMode: () =>
    set((state) => ({
      chaosMode: !state.chaosMode,
      zones: !state.chaosMode
        ? state.zones.map((z) =>
            ['zone-1', 'zone-2', 'zone-3'].includes(z.id)
              ? { ...z, status: 'red' as const, currentPeople: z.capacity * 1.2 }
              : z
          )
        : state.zones,
    })),
  selectZone: (zoneId) => set({ selectedZone: zoneId }),
  clearAlerts: () => set({ alerts: [] }),
}));
