import React, { useState } from 'react';
import { BarChart2, Calendar, Download, Layers, Globe, Mail } from 'lucide-react';

export default function VmeMetrics() {
  const [level, setLevel] = useState('WORKSPACE');
  const [range, setRange] = useState('30d');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Title & Actions */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '20px', fontWeight: '700', color: '#f8fafc', margin: 0 }}>Metrics & Derived Analytics</h1>
          <p style={{ fontSize: '13px', color: '#64748b', margin: '4px 0 0' }}>3-level hierarchy analytics derived directly from the `EventLog` Source of Truth</p>
        </div>
        <button style={{ padding: '8px 14px', borderRadius: '6px', backgroundColor: '#1e293b', border: '1px solid #334155', color: '#f8fafc', fontSize: '12px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Download size={14} /> Export CSV / JSON Report
        </button>
      </div>

      {/* LEVEL & TIME RANGE CONTROLS */}
      <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', padding: '14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Level Tabs */}
        <div style={{ display: 'flex', gap: '8px' }}>
          {[
            { id: 'WORKSPACE', label: 'Workspace Metrics', icon: Layers },
            { id: 'DOMAIN', label: 'Domain Metrics', icon: Globe },
            { id: 'MAILBOX', label: 'Mailbox Metrics', icon: Mail }
          ].map(t => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setLevel(t.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 14px',
                  borderRadius: '6px',
                  border: '1px solid',
                  borderColor: level === t.id ? '#38bdf8' : '#1e293b',
                  backgroundColor: level === t.id ? 'rgba(56, 189, 248, 0.1)' : '#020617',
                  color: level === t.id ? '#38bdf8' : '#64748b',
                  fontSize: '12px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                <Icon size={14} /> {t.label}
              </button>
            );
          })}
        </div>

        {/* Time Range Selector */}
        <div style={{ display: 'flex', gap: '6px' }}>
          {['7d', '30d', '90d', 'Custom'].map(r => (
            <button
              key={r}
              onClick={() => setRange(r)}
              style={{
                padding: '4px 10px',
                borderRadius: '4px',
                border: '1px solid',
                borderColor: range === r ? '#38bdf8' : '#1e293b',
                backgroundColor: range === r ? '#1e293b' : '#020617',
                color: range === r ? '#f8fafc' : '#64748b',
                fontSize: '11px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* METRICS STATS CARDS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
        <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', padding: '18px' }}>
          <div style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase', fontWeight: '700' }}>TOTAL MESSAGES PROCESSED</div>
          <div style={{ fontSize: '24px', fontWeight: '700', color: '#f8fafc', marginTop: '8px', fontFamily: "'JetBrains Mono', monospace" }}>428,190</div>
        </div>
        <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', padding: '18px' }}>
          <div style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase', fontWeight: '700' }}>INBOX PLACEMENT RATE</div>
          <div style={{ fontSize: '24px', fontWeight: '700', color: '#10b981', marginTop: '8px', fontFamily: "'JetBrains Mono', monospace" }}>99.4%</div>
        </div>
        <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', padding: '18px' }}>
          <div style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase', fontWeight: '700' }}>SPAM RESCUE SUCCESS</div>
          <div style={{ fontSize: '24px', fontWeight: '700', color: '#38bdf8', marginTop: '8px', fontFamily: "'JetBrains Mono', monospace" }}>1,420</div>
        </div>
        <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', padding: '18px' }}>
          <div style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase', fontWeight: '700' }}>BOUNCE RATE</div>
          <div style={{ fontSize: '24px', fontWeight: '700', color: '#f43f5e', marginTop: '8px', fontFamily: "'JetBrains Mono', monospace" }}>0.38%</div>
        </div>
      </div>
    </div>
  );
}
