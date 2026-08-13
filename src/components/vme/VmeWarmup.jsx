import React from 'react';
import { Flame, Clock, RefreshCw, ShieldCheck, Zap, BarChart2 } from 'lucide-react';

export default function VmeWarmup() {
  const warmupMailboxes = [
    { email: 'amelia@voxora.work', group: 'SHIFT_1', target: 20, sent: 18, received: 14, successRate: 100.0, health: 100.0, nextAction: 'Send in 12 mins' },
    { email: 'support@voxora.agency', group: 'SHIFT_2', target: 20, sent: 12, received: 9, successRate: 98.4, health: 84.5, nextAction: 'Active in Shift 2' },
    { email: 'sales@voxoraforge.com', group: 'SHIFT_1', target: 20, sent: 0, received: 0, successRate: 0, health: 42.0, nextAction: 'Paused (Auth Error)' },
    { email: 'seed20@gmail.com', group: 'PERMANENT_ANCHOR_247', target: 50, sent: 48, received: 45, successRate: 100.0, health: 95.0, nextAction: 'Active 24/7' }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Title */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '20px', fontWeight: '700', color: '#f8fafc', margin: 0 }}>Peer-to-Peer Warmup Engine & Shift Rotation</h1>
          <p style={{ fontSize: '13px', color: '#64748b', margin: '4px 0 0' }}>8-Hour Shift Rotation architecture with 24/7 Permanent Anchor Seeds</p>
        </div>
        <button style={{ padding: '8px 14px', borderRadius: '6px', backgroundColor: '#38bdf8', color: '#020617', fontSize: '12px', fontWeight: '700', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <RefreshCw size={14} /> Force Shift Swap Now
        </button>
      </div>

      {/* SHIFT DISTRIBUTION WIDGET */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
        {/* Pool 1: Anchor Seeds */}
        <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', padding: '16px' }}>
          <div style={{ fontSize: '11px', fontWeight: '700', color: '#10b981', textTransform: 'uppercase', marginBottom: '8px' }}>
            PERMANENT ANCHOR POOL (24/7)
          </div>
          <div style={{ fontSize: '22px', fontWeight: '700', color: '#f8fafc', fontFamily: "'JetBrains Mono', monospace" }}>
            40 Mailboxes
          </div>
          <div style={{ fontSize: '11px', color: '#64748b', marginTop: '4px' }}>20 Gmail + 20 Outlook Seeds</div>
        </div>

        {/* Shift 1 */}
        <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', padding: '16px' }}>
          <div style={{ fontSize: '11px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', marginBottom: '8px' }}>
            SHIFT 1 (00:00 - 08:00 UTC)
          </div>
          <div style={{ fontSize: '22px', fontWeight: '700', color: '#f8fafc', fontFamily: "'JetBrains Mono', monospace" }}>
            60 Active
          </div>
          <div style={{ fontSize: '11px', color: '#64748b', marginTop: '4px' }}>Completed (Standby)</div>
        </div>

        {/* Shift 2 */}
        <div style={{ backgroundColor: 'rgba(56, 189, 248, 0.05)', border: '1px solid rgba(56, 189, 248, 0.3)', borderRadius: '8px', padding: '16px' }}>
          <div style={{ fontSize: '11px', fontWeight: '700', color: '#38bdf8', textTransform: 'uppercase', marginBottom: '8px', display: 'flex', justifyContent: 'space-between' }}>
            <span>SHIFT 2 (08:00 - 16:00 UTC)</span>
            <span style={{ color: '#10b981' }}>● RUNNING</span>
          </div>
          <div style={{ fontSize: '22px', fontWeight: '700', color: '#38bdf8', fontFamily: "'JetBrains Mono', monospace" }}>
            60 Active
          </div>
          <div style={{ fontSize: '11px', color: '#38bdf8', marginTop: '4px' }}>03h 22m remaining</div>
        </div>

        {/* Shift 3 */}
        <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', padding: '16px' }}>
          <div style={{ fontSize: '11px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', marginBottom: '8px' }}>
            SHIFT 3 (16:00 - 24:00 UTC)
          </div>
          <div style={{ fontSize: '22px', fontWeight: '700', color: '#f8fafc', fontFamily: "'JetBrains Mono', monospace" }}>
            60 Active
          </div>
          <div style={{ fontSize: '11px', color: '#64748b', marginTop: '4px' }}>Next Shift Pool</div>
        </div>
      </div>

      {/* WARMUP MAILBOX PERFORMANCE TABLE */}
      <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px' }}>
          <thead>
            <tr style={{ backgroundColor: '#020617', borderBottom: '1px solid #1e293b', color: '#64748b', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace" }}>
              <th style={{ padding: '12px 16px' }}>Mailbox</th>
              <th style={{ padding: '12px 16px' }}>Shift Group</th>
              <th style={{ padding: '12px 16px' }}>Today Target</th>
              <th style={{ padding: '12px 16px' }}>Sent</th>
              <th style={{ padding: '12px 16px' }}>Received</th>
              <th style={{ padding: '12px 16px' }}>Success Rate</th>
              <th style={{ padding: '12px 16px' }}>Health Score</th>
              <th style={{ padding: '12px 16px' }}>Next Action</th>
            </tr>
          </thead>
          <tbody>
            {warmupMailboxes.map((m, i) => (
              <tr key={i} style={{ borderBottom: '1px solid #1e293b' }}>
                <td style={{ padding: '14px 16px', fontWeight: '600', color: '#f8fafc' }}>{m.email}</td>
                <td style={{ padding: '14px 16px', fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#94a3b8' }}>{m.group}</td>
                <td style={{ padding: '14px 16px', fontFamily: "'JetBrains Mono', monospace", color: '#f8fafc' }}>{m.target}</td>
                <td style={{ padding: '14px 16px', fontFamily: "'JetBrains Mono', monospace", color: '#10b981' }}>{m.sent}</td>
                <td style={{ padding: '14px 16px', fontFamily: "'JetBrains Mono', monospace", color: '#38bdf8' }}>{m.received}</td>
                <td style={{ padding: '14px 16px', fontFamily: "'JetBrains Mono', monospace", color: m.successRate > 90 ? '#10b981' : '#f59e0b' }}>{m.successRate}%</td>
                <td style={{ padding: '14px 16px', fontFamily: "'JetBrains Mono', monospace", color: m.health > 80 ? '#10b981' : '#f43f5e', fontWeight: '700' }}>{m.health}%</td>
                <td style={{ padding: '14px 16px', fontSize: '11px', color: '#64748b', fontFamily: "'JetBrains Mono', monospace" }}>{m.nextAction}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
