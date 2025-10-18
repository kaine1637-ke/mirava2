import WorkerStatusPanel from '@/components/WorkerStatusPanel';
import { fetchWorkers } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const workers = await fetchWorkers();

  return (
    <div className="d-flex flex-column gap-4">
      <WorkerStatusPanel initialWorkers={workers} />
    </div>
  );
}
