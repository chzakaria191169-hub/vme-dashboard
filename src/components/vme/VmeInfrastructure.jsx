import React from 'react';
import { Server, Lock, RefreshCw } from 'lucide-react';

const smtpNodes = [
  { host: 'mail.voxora.work', port: 465, tls: 'SSL/TLS', auth: 'AUTHENTICATED', latency: '42ms', status: 'CONNECTED', failures: 0 },
  { host: 'smtppro.zoho.com', port: 465, tls: 'SSL/TLS', auth: 'AUTHENTICATED', latency: '110ms', status: 'CONNECTED', failures: 0 },
  { host: 'mail.voxoraforge.com', port: 465, tls: 'SSL/TLS', auth: 'FAILED_535', latency: 'TIMEOUT', status: 'FAILED', failures: 5 },
];

const imapNodes = [
  { host: 'mail.voxora.work', port: 993, tls: 'TLS 1.3', state: 'POLLING_IDLE', syncInterval: '5 min', lastSync: '1m ago', exceptions: 0, status: 'CONNECTED' },
  { host: 'imappro.zoho.com', port: 993, tls: 'TLS 1.3', state: 'POLLING_IDLE', syncInterval: '5 min', lastSync: '3m ago', exceptions: 0, status: 'CONNECTED' },
  { host: 'mail.voxoraforge.com', port: 993, tls: 'TLS 1.3', state: 'LISTENING', syncInterval: '5 min', lastSync: '10m ago', exceptions: 2, status: 'DEGRADED' },
];

function NodeCard({ node, type }) {
  const isHealthy = node.status === 'CONNECTED';
  const isDegraded = node.status === 'DEGRADED';
  const cls = isHealthy ? 'healthy' : isDegraded ? 'warning' : 'error';
  return (
    <div className="glass-card" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 700, color: 'var(--text-primary)' }}>{node.host}</div>
        <span className={`vme-badge ${cls}`} style={{ fontSize: 9, flexShrink: 0, marginLeft: 8 }}>
          <span className="vme-badge-dot" />{node.status}
        </span>
      </div>
      <div className="vme-code-block" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, padding: '10px 12px' }}>
        <div>
          <span style={{ color: 'var(--text-muted)' }}>Port </span>
          <span style={{ color: 'var(--text-primary)' }}>:{node.port}</span>
        </div>
        <div>
          <span style={{ color: 'var(--text-muted)' }}>{type === 'smtp' ? 'Auth ' : 'State '}</span>
          <span style={{ color: type === 'smtp'
            ? (node.auth === 'AUTHENTICATED' ? 'var(--status-healthy)' : 'var(--status-error)')
            : 'var(--status-active)' }}>
            {type === 'smtp' ? node.auth : node.state}
          </span>
        </div>
        <div>
          <span style={{ color: 'var(--text-muted)' }}>{type === 'smtp' ? 'Latency ' : 'Last Sync '}</span>
          <span style={{ color: 'var(--status-active)' }}>{type === 'smtp' ? node.latency : node.lastSync}</span>
        </div>
        <div>
          <span style={{ color: 'var(--text-muted)' }}>{type === 'smtp' ? 'Failures ' : 'Exceptions '}</span>
          <span style={{ color: (type === 'smtp' ? node.failures : node.exceptions) === 0 ? 'var(--status-healthy)' : 'var(--status-error)' }}>
            {type === 'smtp' ? node.failures : node.exceptions}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function VmeInfrastructure() {
  return (
    <>
      <div className="vme-page-header">
        <div>
          <h1 className="vme-page-title">Protocol Infrastructure Health</h1>
          <p className="vme-page-subtitle">Real-time connection verification for SMTP and IMAP server nodes</p>
        </div>
      </div>

      {/* Security Policy Banner */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 12,
        padding: '12px 18px',
        background: 'rgba(14, 165, 233, 0.05)',
        border: '1px solid rgba(14, 165, 233, 0.15)',
        borderRadius: 'var(--radius-md)',
        backdropFilter: 'blur(10px)'
      }}>
        <Lock size={16} color="var(--status-active)" style={{ flexShrink: 0 }} />
        <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          <strong style={{ color: 'var(--text-primary)' }}>Security Policy:</strong>
          {' '}All credentials encrypted via{' '}
          <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--status-healthy)' }}>AES-256</span>
          {' '}in PostgreSQL. Secrets (••••••••) never rendered in plain text or emitted to logs.
        </div>
      </div>

      {/* SMTP Grid */}
      <div>
        <div className="vme-section-label" style={{ marginBottom: 12 }}>
          <Server size={12} color="var(--status-healthy)" />
          SMTP Servers &amp; Relays Grid
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
          {smtpNodes.map((node, i) => <NodeCard key={i} node={node} type="smtp" />)}
        </div>
      </div>

      {/* IMAP Grid */}
      <div>
        <div className="vme-section-label" style={{ marginBottom: 12 }}>
          <RefreshCw size={12} color="var(--status-active)" />
          IMAP Listeners &amp; Sync Grid
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
          {imapNodes.map((node, i) => <NodeCard key={i} node={node} type="imap" />)}
        </div>
      </div>
    </>
  );
}
