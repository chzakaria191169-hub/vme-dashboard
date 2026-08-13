import React from 'react';
import { Building, Mail, Globe, Shield, ChevronRight, Plus } from 'lucide-react';

const workspaces = [
  { name: 'Voxora Main Workspace', slug: 'voxora-main', plan: 'ENTERPRISE', mailboxes: 180, domains: 15, status: 'ACTIVE' },
  { name: 'Client Alpha Operations', slug: 'client-alpha', plan: 'PRO', mailboxes: 60, domains: 6, status: 'ACTIVE' }
];

export default function VmeWorkspaces() {
  return (
    <>
      <div className="vme-page-header">
        <div>
          <h1 className="vme-page-title">Workspace Management &amp; Multi-Tenancy</h1>
          <p className="vme-page-subtitle">Isolated workspaces for multi-tenant data segregation and access control</p>
        </div>
        <div className="vme-page-actions">
          <button className="vme-btn vme-btn-primary">
            <Plus size={13} />
            Create Workspace
          </button>
        </div>
      </div>

      <div className="vme-kpi-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="vme-kpi-card info">
          <div className="vme-kpi-label">Total Workspaces</div>
          <div className="vme-kpi-value mono">{workspaces.length}</div>
          <Building size={22} color="var(--status-active)" className="vme-kpi-icon" />
        </div>
        <div className="vme-kpi-card healthy">
          <div className="vme-kpi-label">Total Mailboxes</div>
          <div className="vme-kpi-value mono">{workspaces.reduce((a, w) => a + w.mailboxes, 0)}</div>
          <Mail size={22} color="var(--status-healthy)" className="vme-kpi-icon" />
        </div>
        <div className="vme-kpi-card info">
          <div className="vme-kpi-label">Total Domains</div>
          <div className="vme-kpi-value mono">{workspaces.reduce((a, w) => a + w.domains, 0)}</div>
          <Globe size={22} color="var(--status-active)" className="vme-kpi-icon" />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
        {workspaces.map((w, i) => (
          <div key={i} className="glass-card" style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <Building size={16} color="var(--status-active)" style={{ marginBottom: 8, opacity: 0.7 }} />
                <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)' }}>{w.name}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--text-muted)', marginTop: 4 }}>/{w.slug}</div>
              </div>
              <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                <span className="vme-badge active" style={{ fontSize: 9 }}>{w.plan}</span>
                <span className="vme-badge healthy" style={{ fontSize: 9 }}><span className="vme-badge-dot" />{w.status}</span>
              </div>
            </div>

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div className="glass-panel" style={{ padding: '10px 14px' }}>
                <div style={{ fontSize: 9.5, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>Mailboxes</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 20, fontWeight: 700, color: 'var(--text-primary)' }}>{w.mailboxes}</div>
              </div>
              <div className="glass-panel" style={{ padding: '10px 14px' }}>
                <div style={{ fontSize: 9.5, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>Domains</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 20, fontWeight: 700, color: 'var(--text-primary)' }}>{w.domains}</div>
              </div>
            </div>

            {/* Action */}
            <button className="vme-btn vme-btn-secondary" style={{ justifyContent: 'space-between', width: '100%' }}>
              <span>Open Workspace</span>
              <ChevronRight size={13} />
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
