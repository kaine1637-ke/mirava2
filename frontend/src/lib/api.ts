export type { Worker } from '@/components/WorkerStatusPanel';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

export async function fetchWorkers(): Promise<Worker[]> {
  try {
    const res = await fetch(`${API_BASE}/api/workers?user_id=1`, { next: { revalidate: 10 } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return data.workers as Worker[];
  } catch (err) {
    // Fallback mock for template usage
    return mockWorkers(18);
  }
}

function mockWorkers(n: number) {
  const statuses = ['RUNNING','IDLE','SUSPENDED','OFFLINE'] as const;
  return Array.from({ length: n }).map((_, i) => ({
    id: `w${i+1}`,
    name: `worker-${(i+1).toString().padStart(3,'0')}`,
    server: `srv-${100 + (i%4)}`,
    status: statuses[i % statuses.length],
    level: 24,
    ageDays: 1 + (i % 4),
    activity: i % 2 ? 'FARMING (BREAKING)' : 'IDLE',
    gemsPerMin: i % 2 ? 600 + (i*7)%200 : undefined,
    pingMs: 500,
    gems: 15000 + i*321,
    malady: i % 3 === 0 ? 'None' : 'Grumbleteeth (reduced speed)' ,
    inventory: `${20 + (i%10)}/56`
  }));
}
