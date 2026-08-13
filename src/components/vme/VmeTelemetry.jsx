import React from 'react';
import { Radio, ShieldCheck, Activity, Cpu, Database, Server } from 'lucide-react';

export default function VmeTelemetry() {
  const telemetryMetrics = [
    { title: 'OVERALL SYSTEM HEALTH', score: '98.7%', status: 'HEALTHY', color: '#10b981' },
    { title: 'SMTP HANDSHAKE RELIABILITY', score: '99.4%', status: 'HEALTHY', color: '#10b981' },
    { title: 'IMAP LISTENER RELIABILITY', score: '98.9%', status: 'HEALTHY', color: '#10b981' },
    { title: 'MESSAGE PROCESSING PIPELINE', score: '99.8%', status: 'HEALTHY', color: '#10b981' },
    { title: 'EVENT LOG ENGINE', score: '100.0%', status: 'OPTIMAL', color: '#38bdf8' },
    { title: 'METRICS AGGREGATOR PIPELINE', score: '99.7%', status: 'HEALTHY', color: '#10b981' }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Title */}
      <div>
        <h1 style={{ fontSize: '20px', fontWeight: '700', color: '#f8fafc', margin: 0 }}>System Telemetry & Real-Time Observability</h1>
        <p style={{ fontSize: '13px', color: '#64748b', margin: '4px 0 0' }}>Answering: "Is my email infrastructure healthy right now?"</p>
      </div>

      {/* TELEMETRY SCORE CARDS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
        {telemetryMetrics.map((item, i) => (
          <div key={i} style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase' }}>{item.title}</div>
            <div style={{ fontSize: '32px', fontWeight: '700', color: item.color, fontFamily: "'JetBrains Mono', monospace" }}>{item.score}</div>
            <div style={{ fontSize: '11px', color: '#10b981', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10b981' }} />
              {item.status} (0 Incidents reported in 24h)
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
