import React from 'react';
import { Flame, RefreshCw, Clock } from 'lucide-react';

const warmupMailboxes = [
  { email: 'amelia@voxora.work', group: 'SHIFT_1', target: 20, sent: 18, received: 14, successRate: 100.0, health: 100.0, nextAction: 'Send in 12 mins' },
  { email: 'support@voxora.agency', group: 'SHIFT_2', target: 20, sent: 12, received: 9, successRate: 98.4, health: 84.5, nextAction: 'Active in Shift 2' },
  { email: 'sales@voxoraforge.com', group: 'SHIFT_1', target: 20, sent: 0, received: 0, successRate: 0, health: 42.0, nextAction: 'Paused (Auth Error)' },
  { email: 'seed20@gmail.com', group: 'PERMANENT_ANCHOR_247', target: 50, sent: 48, received: 45, successRate: 100.0, health: 95.0, nextAction: 'Active 24/7' }
];

const shiftPools = [
  { label: 'PERMANENT ANCHOR POOL', sub: '24/7', count: 40, detail: '20 Gmail + 20 Outlook', status: 'active', cls: 'healthy', color: 'var(--status-healthy)' },
  { label: 'SHIFT 1', sub: '00:00–08:00 UTC', count: 60, detail: 'Completed (Standby)', status: 'standby', cls: 'neutral', color: 'var(--text-muted)' },
  { label: 'SHIFT 2', sub: '08:00–16:00 UTC', count: 60, detail: '03h 22m remaining', status: 'RUNNING', cls: 'active', color: 'var(--status-active)', active: true },
  { label: 'SHIFT 3', sub: '16:00–24:00 UTC', count: 60, detail: 'Next Shift Pool', status: 'standby', cls: 'neutral', color: 'var(--text-muted)' },
];

export default function VmeWarmup() {
  return (
    <>
      <div className="vme-page-header">
        <div>
          <h1 className="vme-page-title">Peer-to-Peer Warmup Engine &amp; Shift Rotation</h1>
          <p className="vme-page-subtitle">8-Hour Shift Rotation architecture with 24/7 Permanent Anchor Seeds</p>
        </div>
        <div className="vme-page-actions">
          <button className="vme-btn vme-btn-primary">
            <RefreshCw size={13} />
            Force Shift Swap Now
          </button>
        </div>
      </div>

      {/* Shift Distribution KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
        {shiftPools.map((s, i) => (
          <div
            key={i}
            className={`vme-kpi-card ${s.cls}`}
            style={s.active ? { borderColor: 'rgba(56,189,248,0.25)', '--card-glow': 'rgba(14,165,233,0.14)' } : {}}
          >
            <div className="vme-kpi-label" style={{ color: s.color }}>{s.label}</div>
            <div className="vme-kpi-value mono" style={{ color: s.color, fontSize: 22 }}>
              {s.count} <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 400 }}>mailboxes</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
              <Clock size={11} color="var(--text-muted)" />
              <span style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>{s.sub}</span>
            </div>
            <div style={{ fontSize: 11, color: s.active ? 'var(--status-active)' : 'var(--text-muted)', marginTop: 4 }}>{s.detail}</div>
            {s.active && <span className="vme-badge active" style={{ position: 'absolute', top: 16, right: 16, fontSize: 9 }}><span className="vme-badge-dot" />RUNNING</span>}
          </div>
        ))}
      </div>

      {/* Warmup Performance Table */}
      <div className="vme-table-container">
        <div className="vme-table-header">
          <div className="vme-table-title">
            <Flame size={14} color="var(--status-warning)" />
            Warmup Mailbox Performance Tracker
          </div>
        </div>
        <table className="vme-table">
          <thead>
            <tr>
              <th>Mailbox</th>
              <th>Shift Group</th>
              <th>Target</th>
              <th>Sent</th>
              <th>Received</th>
              <th>Success Rate</th>
              <th>Health Score</th>
              <th>Next Action</th>
            </tr>
          </thead>
          <tbody>
            {warmupMailboxes.map((m, i) => {
              const healthColor = m.health > 80 ? 'var(--status-healthy)' :
                m.health > 50 ? 'var(--status-warning)' : 'var(--status-error)';
              return (
                <tr key={i}>
                  <td className="text-primary" style={{ fontWeight: 600 }}>{m.email}</td>
                  <td className="mono">{m.group}</td>
                  <td className="mono">{m.target}</td>
                  <td className="mono" style={{ color: 'var(--status-healthy)' }}>{m.sent}</td>
                  <td className="mono" style={{ color: 'var(--status-active)' }}>{m.received}</td>
                  <td className="mono" style={{ color: m.successRate > 90 ? 'var(--status-healthy)' : 'var(--status-warning)' }}>
                    {m.successRate}%
                  </td>
                  <td className="mono" style={{ color: healthColor, fontWeight: 700 }}>{m.health}%</td>
                  <td className="mono" style={{ fontSize: 10.5 }}>{m.nextAction}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
