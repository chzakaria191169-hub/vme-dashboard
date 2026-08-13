import React, { useState } from 'react';
import { BarChart2, Download, Layers, Globe, Mail } from 'lucide-react';

const kpis = [
  { label: 'Total Messages Processed', value: '428,190', cls: 'info', color: 'var(--text-primary)' },
  { label: 'Inbox Placement Rate', value: '99.4%', cls: 'healthy', color: 'var(--status-healthy)' },
  { label: 'Spam Rescue Success', value: '1,420', cls: 'active', color: 'var(--status-active)' },
  { label: 'Bounce Rate', value: '0.38%', cls: 'error', color: 'var(--status-error)' },
];

const levels = [
  { id: 'WORKSPACE', label: 'Workspace', icon: Layers },
  { id: 'DOMAIN', label: 'Domain', icon: Globe },
  { id: 'MAILBOX', label: 'Mailbox', icon: Mail },
];

export default function VmeMetrics() {
  const [level, setLevel] = useState('WORKSPACE');
  const [range, setRange] = useState('30d');

  return (
    <>
      <div className="vme-page-header">
        <div>
          <h1 className="vme-page-title">Metrics &amp; Derived Analytics</h1>
          <p className="vme-page-subtitle">3-level hierarchy analytics derived from the EventLog Source of Truth</p>
        </div>
        <div className="vme-page-actions">
          <button className="vme-btn vme-btn-secondary">
            <Download size={13} />
            Export CSV / JSON
          </button>
        </div>
      </div>

      {/* Controls */}
      <div className="vme-filter-bar">
        <div className="vme-filter-group">
          <div className="vme-tabs">
            {levels.map(t => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  className={`vme-tab${level === t.id ? ' active' : ''}`}
                  onClick={() => setLevel(t.id)}
                  style={{ display: 'flex', alignItems: 'center', gap: 5 }}
                >
                  <Icon size={12} />{t.label}
                </button>
              );
            })}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {['7d', '30d', '90d', 'Custom'].map(r => (
            <button
              key={r}
              className={`vme-tab${range === r ? ' active' : ''}`}
              onClick={() => setRange(r)}
              style={{ padding: '4px 10px', fontSize: 10.5 }}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
        {kpis.map((k, i) => (
          <div key={i} className={`vme-kpi-card ${k.cls}`}>
            <div className="vme-kpi-label">{k.label}</div>
            <div className="vme-kpi-value mono" style={{ color: k.color }}>{k.value}</div>
            <BarChart2 size={22} color={k.color} className="vme-kpi-icon" style={{ opacity: 0.2 }} />
          </div>
        ))}
      </div>

      {/* Empty chart placeholder */}
      <div className="vme-table-container">
        <div className="vme-table-header">
          <div className="vme-table-title">
            <BarChart2 size={14} color="var(--text-muted)" />
            {level} Analytics — {range}
          </div>
          <span className="vme-badge active" style={{ fontSize: 9 }}>
            <span className="vme-badge-dot" />{level} LEVEL
          </span>
        </div>
        <div className="vme-empty-state" style={{ padding: '50px 20px' }}>
          <BarChart2 size={32} color="var(--text-dim)" />
          <div className="vme-empty-state-title">Analytics Chart</div>
          <div className="vme-empty-state-desc">
            {level} metrics for the last {range} will render here once the metrics aggregator pipeline emits data points.
          </div>
        </div>
      </div>
    </>
  );
}
