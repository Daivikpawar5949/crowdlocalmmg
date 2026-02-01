import { Zone, Alert } from './store';

export class SimulationEngine {
  private zones: Zone[];
  private interval: NodeJS.Timer | null = null;

  constructor(initialZones: Zone[]) {
    this.zones = initialZones;
  }

  private calculateCDI(currentPeople: number, capacity: number): number {
    return (currentPeople / capacity) * 100;
  }

  private getStatusFromCDI(cdi: number): 'green' | 'amber' | 'red' {
    if (cdi < 60) return 'green';
    if (cdi < 85) return 'amber';
    return 'red';
  }

  private randomWalk(current: number, capacity: number): number {
    // Simulate realistic crowd movement
    const delta = (Math.random() - 0.5) * capacity * 0.08;
    let next = Math.max(0, Math.min(capacity * 1.3, current + delta));
    
    // Slight trend towards normal operation
    next = next + (capacity * 0.5 - next) * 0.02;
    
    return Math.round(next);
  }

  getUpdatedZones(): Zone[] {
    return this.zones.map((zone) => {
      const newPeople = this.randomWalk(zone.currentPeople, zone.capacity);
      const status = this.getStatusFromCDI(
        this.calculateCDI(newPeople, zone.capacity)
      );

      return {
        ...zone,
        currentPeople: newPeople,
        status,
      };
    });
  }

  generateAlert(zone: Zone): Alert | null {
    const cdi = this.calculateCDI(zone.currentPeople, zone.capacity);
    
    if (zone.status === 'red' && cdi > 90) {
      return {
        id: `${Date.now()}-${Math.random()}`,
        timestamp: Date.now(),
        zone: zone.name,
        message: `CRITICAL: ${zone.name} at ${Math.round(cdi)}% capacity`,
        severity: 'critical',
      };
    }

    if (zone.status === 'amber' && cdi > 75) {
      return {
        id: `${Date.now()}-${Math.random()}`,
        timestamp: Date.now(),
        zone: zone.name,
        message: `WARNING: ${zone.name} approaching capacity (${Math.round(cdi)}%)`,
        severity: 'warning',
      };
    }

    return null;
  }

  start(callback: (zones: Zone[], alerts: Alert[]) => void): void {
    this.interval = setInterval(() => {
      this.zones = this.getUpdatedZones();
      const alerts = this.zones
        .map((z) => this.generateAlert(z))
        .filter((a) => a !== null) as Alert[];
      callback(this.zones, alerts);
    }, 3000);
  }

  stop(): void {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }

  setZones(zones: Zone[]): void {
    this.zones = zones;
  }
}
