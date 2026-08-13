import React from 'react';
import { Building, Users, Shield, Layers } from 'lucide-react';

export default function VmeWorkspaces() {
  const workspaces = [
    { name: 'Voxora Main Workspace', slug: 'voxora-main', plan: 'ENTERPRISE', mailboxes: 180, domains: 15, status: 'ACTIVE' },
    { name: 'Client Alpha Operations', slug: 'client-alpha', plan: 'PRO', mailboxes: 60, domains: 6, status: 'ACTIVE' }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h1 style={{ fontSize: '20px', fontWeight: '700', color: '#f8fafc', margin: 0 }}>Workspace Management & Multi-Tenancy</h1>
        <p style={{ fontSize: '13px', color: '#64748b', margin: '4px 0 0' }}>Isolated workspaces for multi-tenant data segregation</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
        {workspaces.map((w, i) => (
          <div key={i} style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontWeight: '700', color: '#f8fafc', fontSize: '16px' }}>{w.name}</div>
              <span style={{ fontSize: '10px', fontWeight: '700', fontFamily: "'JetBrains Mono', monospace", padding: '2px 8px', borderRadius: '4px', backgroundColor: 'rgba(56, 189, 248, 0.1)', color: '#38bdf8' }}>
                {w.plan}
              </span>
            </div>
            <div style={{ fontSize: '12px', color: '#64748b', fontFamily: "'JetBrains Mono', monospace" }}>Slug: {w.slug}</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '12px', color: '#94a3b8', marginTop: '4px' }}>
              <div>Mailboxes: <span style={{ color: '#f8fafc', fontWeight: '600' }}>{w.mailboxes}</span></div>
              <div>Domains: <span style={{ color: '#f8fafc', fontWeight: '600' }}>{w.domains}</span></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
