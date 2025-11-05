export interface RegionLatency {
  region: string;
  latency: number;
  status: 'up' | 'down';
}

export interface MonitoringResult {
  id: string;
  url: string;
  timestamp: number;
  uptime: number;
  avgLatency: number;
  regions: RegionLatency[];
  aiInsight?: string;
}
