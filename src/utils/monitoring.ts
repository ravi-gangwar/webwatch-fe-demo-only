import { RegionLatency, MonitoringResult } from '../types';

const REGIONS = ['US-East', 'Europe-West', 'Asia-South', 'Australia', 'South America'];

export const generateLatencyData = (): RegionLatency[] => {
  return REGIONS.map(region => ({
    region,
    latency: Math.floor(Math.random() * 300) + 20,
    status: Math.random() > 0.1 ? 'up' : 'down' as 'up' | 'down'
  }));
};

export const calculateAvgLatency = (regions: RegionLatency[]): number => {
  const sum = regions.reduce((acc, r) => acc + r.latency, 0);
  return Math.floor(sum / regions.length);
};

export const generateAIInsight = (regions: RegionLatency[]): string => {
  const slowestRegion = regions.reduce((prev, current) =>
    prev.latency > current.latency ? prev : current
  );

  const insights = [
    `Latency spike detected in ${slowestRegion.region} region — may indicate network routing delay.`,
    `Optimal performance detected across all regions. Network conditions are favorable.`,
    `${slowestRegion.region} showing elevated response times. Consider CDN optimization for this region.`,
    `All regions responding within acceptable parameters. System health is excellent.`,
    `Minor fluctuations in ${slowestRegion.region} — typical for peak traffic hours.`
  ];

  return slowestRegion.latency > 200
    ? insights[0]
    : insights[Math.floor(Math.random() * insights.length)];
};

export const saveMonitoringResult = (result: MonitoringResult) => {
  const stored = localStorage.getItem('webwatch-results');
  const results: MonitoringResult[] = stored ? JSON.parse(stored) : [];

  const existingIndex = results.findIndex(r => r.url === result.url);
  if (existingIndex >= 0) {
    results[existingIndex] = result;
  } else {
    results.push(result);
  }

  localStorage.setItem('webwatch-results', JSON.stringify(results));
};

export const getMonitoringResults = (): MonitoringResult[] => {
  const stored = localStorage.getItem('webwatch-results');
  return stored ? JSON.parse(stored) : [];
};

export const deleteMonitoringResult = (id: string) => {
  const results = getMonitoringResults();
  const filtered = results.filter(r => r.id !== id);
  localStorage.setItem('webwatch-results', JSON.stringify(filtered));
};

export const getDomainFromUrl = (url: string): string => {
  try {
    const urlObj = new URL(url.startsWith('http') ? url : `https://${url}`);
    return urlObj.hostname;
  } catch {
    return url;
  }
};
