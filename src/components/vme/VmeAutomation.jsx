import React, { useState, useEffect } from 'react';
import { Cpu, Play, ExternalLink, Activity } from 'lucide-react';
import { vmeApi } from '../../services/vmeApi';

export default function VmeAutomation() {
  const [workflows, setWorkflows] = useState([]);

  useEffect(() => {
    vmeApi.getN8nWorkflows().then(setWorkflows);
  }, []);

  return (
    <>
      <div className="vme-page-header">
        <div>
          <h1 className="vme-page-title">Automation &amp; n8n Workflow Observer</h1>
          <p className="vme-page-subtitle">Visibility and operational triggers for backend n8n engine workflows</p>
        </div>
        <div className="vme-page-actions">
          <button className="vme-btn vme-btn-secondary">
            <ExternalLink size={13} />
            Open n8n Editor
          </button>
        </div>
      </div>

      {/* Workflow Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        {workflows.map(wf => (
          <div key={wf.id} className="glass-card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <Cpu size={16} color="var(--status-active)" style={{ marginBottom: 8, opacity: 0.7 }} />
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.3 }}>{wf.name}</div>
              </div>
              <span className={`vme-badge ${wf.status?.toLowerCase() === 'active' ? 'healthy' : 'warning'}`} style={{ flexShrink: 0, marginLeft: 8 }}>
                <span className="vme-badge-dot" />
                {wf.status}
              </span>
            </div>

            {/* Description */}
            <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>{wf.description}</p>

            {/* Stats */}
            <div className="vme-code-block" style={{ display: 'flex', flexDirection: 'column', gap: 5, padding: '10px 12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Trigger</span>
                <span style={{ color: 'var(--status-active)' }}>{wf.triggerType}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Success Rate</span>
                <span style={{ color: 'var(--status-healthy)', fontWeight: 700 }}>{wf.successRate}%</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Active Jobs</span>
                <span style={{ color: 'var(--text-primary)' }}>{wf.activeJobsCount}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Last Run</span>
                <span style={{ color: 'var(--text-secondary)' }}>{wf.lastRunAt}</span>
              </div>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="vme-btn vme-btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
                <Play size={11} />
                Trigger Manual
              </button>
              <button className="vme-btn vme-btn-secondary" style={{ padding: '6px 12px' }}>
                <Activity size={11} />
                Logs
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
