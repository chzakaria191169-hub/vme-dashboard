import React from 'react';
import { Radio, Activity, Cpu, Database, Server, ShieldCheck } from 'lucide-react';

const metrics = [
  { title: 'Overall System Health', score: '98.7%', status: 'HEALTHY', cls: 'healthy', pct: 98.7,
    icon: <ShieldCheck size={18} color="var(--status-healthy)" /> },
  { title: 'SMTP Handshake Reliability', score: '99.4%', status: 'HEALTHY', cls: 'healthy', pct: 99.4,
    icon: <Server size={18} color="var(--status-healthy)" /> },
  { title: 'IMAP Listener Reliability', score: '98.9%', status: 'HEALTHY', cls: 'healthy', pct: 98.9,
    icon: <Activity size={18} color="var(--status-healthy)" /> },
  { title: 'Message Processing Pipeline', score: '99.8%', status: 'HEALTHY', cls: 'healthy', pct: 99.8,
    icon: <Cpu size={18} color="var(--status-healthy)" /> },
  { title: 'Event Log Engine', score: '100.0%', status: 'OPTIMAL', cls: 'active', pct: 100,
    icon: <Database size={18} color="var(--status-active)" /> },
  { title: 'Metrics Aggregator Pipeline', score: '99.7%', status: 'HEALTHY', cls: 'healthy', pct: 99.7,
    icon: <Radio size={18} color="var(--status-healthy)" /> },
];

export default function VmeTelemetry() {
  return (
    <>
      <div className="vme-page-header">
        <div>
          <h1 className="vme-page-title">System Telemetry &amp; Real-Time Observability</h1>
          <p className="vme-page-subtitle">Is my email infrastructure healthy right now?</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="vme-live"><span className="vme-live-dot" />LIVE TELEMETRY</span>
        </div>
      </div>

      {/* Gauge Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
        {metrics.map((m, i) => (
          <div key={i} className="vme-gauge-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <div className="vme-gauge-label">{m.title}</div>
              {m.icon}
            </div>
            <div className="vme-gauge-value" style={{ color: m.cls === 'active' ? 'var(--status-active)' : 'var(--status-healthy)' }}>
              {m.score}
            </div>
            <div className="vme-gauge-bar-track" style={{ marginBottom: 10 }}>
              <div className={`vme-gauge-bar-fill ${m.cls === 'active' ? 'healthy' : 'healthy'}`} style={{ width: `${m.pct}%` }} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <span className={`vme-badge ${m.cls}`} style={{ fontSize: 9 }}>
                <span className="vme-badge-dot" />{m.status}
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: 'var(--text-muted)' }}>
                0 incidents in 24h
              </span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
