import React, { useState, useEffect } from 'react';
import { Cpu, Play, Pause, ExternalLink, RefreshCw, CheckCircle2 } from 'lucide-react';
import { vmeApi } from '../../services/vmeApi';

export default function VmeAutomation() {
  const [workflows, setWorkflows] = useState([]);

  useEffect(() => {
    vmeApi.getN8nWorkflows().then(setWorkflows);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Title */}
      <div>
        <h1 style={{ fontSize: '20px', fontWeight: '700', color: '#f8fafc', margin: 0 }}>Automation & n8n Workflows Observer</h1>
        <p style={{ fontSize: '13px', color: '#64748b', margin: '4px 0 0' }}>Visibility and operational triggers for the 3 backend n8n engine workflows</p>
      </div>

      {/* WORKFLOW CARDS GRID */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
        {workflows.map(wf => (
          <div key={wf.id} style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontWeight: '700', color: '#f8fafc', fontSize: '15px' }}>{wf.name}</div>
              <span style={{ fontSize: '10px', fontWeight: '700', fontFamily: "'JetBrains Mono', monospace", padding: '2px 8px', borderRadius: '4px', backgroundColor: 'rgba(16, 185, 129, 0.1)', color: '#10b981', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                {wf.status}
              </span>
            </div>

            <div style={{ fontSize: '12px', color: '#94a3b8', lineHeight: '1.5' }}>{wf.description}</div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '11px', fontFamily: "'JetBrains Mono', monospace", color: '#64748b', backgroundColor: '#020617', border: '1px solid #1e293b', borderRadius: '6px', padding: '10px' }}>
              <div>Trigger: <span style={{ color: '#38bdf8' }}>{wf.triggerType}</span></div>
              <div>Success Rate: <span style={{ color: '#10b981' }}>{wf.successRate}%</span></div>
              <div>Active Jobs: <span style={{ color: '#f8fafc' }}>{wf.activeJobsCount}</span></div>
              <div>Last Run: <span style={{ color: '#94a3b8' }}>{wf.lastRunAt}</span></div>
              <div>Actions: <span style={{ color: '#38bdf8' }}>{wf.connectedBackendAction}</span></div>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button style={{ flex: 1, padding: '6px', borderRadius: '4px', backgroundColor: '#1e293b', border: '1px solid #334155', color: '#38bdf8', fontSize: '11px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                <Play size={12} /> Trigger Manual
              </button>
              <button style={{ padding: '6px 10px', borderRadius: '4px', backgroundColor: '#020617', border: '1px solid #1e293b', color: '#64748b', fontSize: '11px', cursor: 'pointer' }}>
                n8n Logs
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
