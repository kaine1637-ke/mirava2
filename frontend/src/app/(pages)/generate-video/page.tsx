"use client";

import { useState } from 'react';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

export default function GenerateVideoPage() {
  const [prompt, setPrompt] = useState('');
  const [duration, setDuration] = useState(5);
  const [isSubmitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setMessage(null);
    try {
      const res = await fetch(`${API_BASE}/api/jobs/video`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, duration })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.detail || 'Failed');
      setMessage(`Queued job ${data.job_id || ''}`);
      setPrompt('');
    } catch (err: any) {
      setMessage(err.message || 'Request failed');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="row g-4">
      <div className="col-12 col-lg-8">
        <div className="card border-0 shadow-sm">
          <div className="card-body">
            <h1 className="page-title mb-3">Generate Video</h1>
            <p className="page-subtitle mb-4">Describe your video and queue a render job.</p>
            <form className="vstack gap-3" onSubmit={onSubmit}>
              <div>
                <label className="form-label">Prompt</label>
                <textarea className="form-control" rows={4} required value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="A neon-lit cityscape at night with flying cars"/>
              </div>
              <div className="row g-3">
                <div className="col-6 col-md-4">
                  <label className="form-label">Duration (sec)</label>
                  <input type="number" min={1} max={30} className="form-control" value={duration} onChange={e=>setDuration(Number(e.target.value))}/>
                </div>
              </div>
              <div className="d-flex gap-3">
                <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                  {isSubmitting ? 'Queuing…' : 'Queue Job'}
                </button>
                {message && <div className="align-self-center text-faint">{message}</div>}
              </div>
            </form>
          </div>
        </div>
      </div>
      <div className="col-12 col-lg-4">
        <div className="card border-0 h-100">
          <div className="card-body">
            <div className="fw-bold mb-2">Tips</div>
            <ul className="small text-faint mb-0">
              <li>Jobs run on your available workers.</li>
              <li>Keep prompts specific for better results.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
