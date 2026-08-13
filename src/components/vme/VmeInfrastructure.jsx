import React from 'react';
import { Server, ShieldCheck, Zap, Lock, RefreshCw, AlertOctagon } from 'lucide-react';

export default function VmeInfrastructure() {
  const smtpNodes = [
    { host: 'mail.voxora.work', port: 465, tls: 'SSL/TLS', auth: 'AUTHENTICATED', latency: '42ms', status: 'CONNECTED', lastSend: '2m ago', failures: 0 },
    { host: 'smtppro.zoho.com', port: 465, tls: 'SSL/TLS', auth: 'AUTHENTICATED', latency: '110ms', status: 'CONNECTED', lastSend: '5m ago', failures: 0 },
    { host: 'mail.voxoraforge.com', port: 465, tls: 'SSL/TLS', auth: 'FAILED_535', latency: 'TIMEOUT', status: 'FAILED', lastSend: '2h ago', failures: 5 }
  ];

  const imapNodes = [
    { host: 'mail.voxora.work', port: 993, tls: 'TLS 1.3', state: 'POLLING_IDLE', syncInterval: '5 min', lastSync: '1m ago', exceptions: 0, status: 'CONNECTED' },
    { host: 'imappro.zoho.com', port: 993, tls: 'TLS 1.3', state: 'POLLING_IDLE', syncInterval: '5 min', lastSync: '3m ago', exceptions: 0, status: 'CONNECTED' },
    { host: 'mail.voxoraforge.com', port: 993, tls: 'TLS 1.3', state: 'LISTENING', syncInterval: '5 min', lastSync: '10m ago', exceptions: 2, status: 'DEGRADED' }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Title */}
      <div>
        <h1 style={{ fontSize: '20px', fontWeight: '700', color: '#f8fafc', margin: 0 }}>Protocol Infrastructure Health</h1>
        <p style={{ fontSize: '13px', color: '#64748b', margin: '4px 0 0' }}>Real-time connection verification for SMTP and IMAP servers</p>
      </div>

      {/* Security Banner */}
      <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', padding: '14px 18px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <Lock size={18} color="#38bdf8" />
        <div style={{ fontSize: '12px', color: '#94a3b8' }}>
          <strong style={{ color: '#f8fafc' }}>Credentials & Protocol Security Policy:</strong> All passwords stored via <span style={{ color: '#10b981', fontFamily: "'JetBrains Mono', monospace" }}>AES-256</span> encryption in PostgreSQL database. Secrets (`••••••••`) are never rendered in plain text or emitted to logs.
        </div>
      </div>

      {/* SMTP CONNECTION GRID */}
      <div>
        <div style={{ fontSize: '12px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Server size={14} color="#10b981" /> SMTP SERVERS & RELAYS GRID
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
          {smtpNodes.map((node, i) => (
            <div key={i} style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', padding: '18px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontWeight: '700', color: '#f8fafc', fontSize: '14px', fontFamily: "'JetBrains Mono', monospace" }}>{node.host}</div>
                <span style={{ fontSize: '10px', fontWeight: '700', fontFamily: "'JetBrains Mono', monospace", padding: '2px 8px', borderRadius: '4px', backgroundColor: node.status === 'CONNECTED' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(244, 63, 94, 0.1)', color: node.status === 'CONNECTED' ? '#10b981' : '#f43f5e', border: `1px solid ${node.status === 'CONNECTED' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(244, 63, 94, 0.2)'}` }}>
                  {node.status}
                </span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '11px', fontFamily: "'JetBrains Mono', monospace", color: '#94a3b8' }}>
                <div>Port: <span style={{ color: '#f8fafc' }}>{node.port}</span></div>
                <div>Auth: <span style={{ color: node.auth === 'AUTHENTICATED' ? '#10b981' : '#f43f5e' }}>{node.auth}</span></div>
                <div>Latency: <span style={{ color: '#38bdf8' }}>{node.latency}</span></div>
                <div>Failures: <span style={{ color: node.failures === 0 ? '#10b981' : '#f43f5e' }}>{node.failures}</span></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* IMAP CONNECTION GRID */}
      <div>
        <div style={{ fontSize: '12px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <RefreshCw size={14} color="#38bdf8" /> IMAP LISTENERS & SYNC GRID
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
          {imapNodes.map((node, i) => (
            <div key={i} style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', padding: '18px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontWeight: '700', color: '#f8fafc', fontSize: '14px', fontFamily: "'JetBrains Mono', monospace" }}>{node.host}</div>
                <span style={{ fontSize: '10px', fontWeight: '700', fontFamily: "'JetBrains Mono', monospace", padding: '2px 8px', borderRadius: '4px', backgroundColor: node.status === 'CONNECTED' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)', color: node.status === 'CONNECTED' ? '#10b981' : '#f59e0b', border: `1px solid ${node.status === 'CONNECTED' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(245, 158, 11, 0.2)'}` }}>
                  {node.status}
                </span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '11px', fontFamily: "'JetBrains Mono', monospace", color: '#94a3b8' }}>
                <div>Port: <span style={{ color: '#f8fafc' }}>{node.port}</span></div>
                <div>Listener: <span style={{ color: '#38bdf8' }}>{node.state}</span></div>
                <div>Sync: <span style={{ color: '#f8fafc' }}>{node.lastSync}</span></div>
                <div>Exceptions: <span style={{ color: node.exceptions === 0 ? '#10b981' : '#f59e0b' }}>{node.exceptions}</span></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
