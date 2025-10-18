"use client";

import { useMemo, useState } from 'react';

export type Worker = {
  id: string;
  name: string;
  server: string;
  status: 'RUNNING' | 'IDLE' | 'SUSPENDED' | 'OFFLINE';
  level: number;
  ageDays: number;
  activity: string;
  gemsPerMin?: number;
  pingMs?: number;
  gems?: number;
  malady?: string;
  inventory?: string;
};

export default function WorkerStatusPanel({ initialWorkers }: { initialWorkers: Worker[] }) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('');

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return initialWorkers
      .filter(w => (statusFilter ? w.status === statusFilter : true))
      .filter(w =>
        q
          ? [w.name, w.server, w.activity, w.malady, w.inventory]
              .filter(Boolean)
              .some(v => String(v).toLowerCase().includes(q))
          : true
      );
  }, [initialWorkers, query, statusFilter]);

  return (
    <div className="card shadow-sm border-0">
      <div className="card-body p-0">
        <div className="p-3 border-bottom d-flex flex-wrap align-items-center gap-3">
          <div>
            <div className="page-title">Worker Status</div>
            <div className="page-subtitle">All your workers including idle/offline</div>
          </div>
          <div className="ms-auto d-flex gap-2">
            <input className="form-control" placeholder="Search…" value={query} onChange={e=>setQuery(e.target.value)} style={{width:260}} />
            <select className="form-select" value={statusFilter} onChange={e=>setStatusFilter(e.target.value)} style={{width:180}}>
              <option value="">All statuses</option>
              <option>RUNNING</option>
              <option>IDLE</option>
              <option>SUSPENDED</option>
              <option>OFFLINE</option>
            </select>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table table-dark table-hover align-middle mb-0">
            <thead>
              <tr>
                <th style={{minWidth:180}}>Username</th>
                <th>Server</th>
                <th>Status</th>
                <th>Level</th>
                <th>Age</th>
                <th>Activity</th>
                <th>Gems /m</th>
                <th>Ping</th>
                <th>Gems</th>
                <th>Malady</th>
                <th>Inventory</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(w => (
                <tr key={w.id}>
                  <td className="text-bright">{w.name}</td>
                  <td className="text-faint">{w.server}</td>
                  <td>
                    <span className={`status-pill ${statusClass(w.status)}`}>{w.status}</span>
                  </td>
                  <td>Lv. {w.level}</td>
                  <td>{w.ageDays} days</td>
                  <td className="text-faint">{w.activity}</td>
                  <td>{w.gemsPerMin ?? '—'}</td>
                  <td>{w.pingMs ? `${w.pingMs}ms` : '—'}</td>
                  <td>{w.gems?.toLocaleString() ?? '—'}</td>
                  <td className="text-faint">{w.malady ?? '—'}</td>
                  <td className="text-faint">{w.inventory ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <style jsx>{`
        .status-pill { color: #0c1118; }
        .status-running { background: #2ecc71; }
        .status-idle { background: #f6c56b; }
        .status-suspended { background: #ff8a8a; }
        .status-offline { background: #7a8aa0; }
      `}</style>
    </div>
  );
}

function statusClass(s: Worker['status']): string {
  switch (s) {
    case 'RUNNING': return 'status-running';
    case 'IDLE': return 'status-idle';
    case 'SUSPENDED': return 'status-suspended';
    case 'OFFLINE': return 'status-offline';
  }
}
