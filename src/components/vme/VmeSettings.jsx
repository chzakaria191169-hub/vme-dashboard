import React, { useState } from 'react';
import { Settings, Lock, Shield, Key, Database, Terminal, Save } from 'lucide-react';

const sections = [
  {
    icon: <Lock size={15} color="var(--status-error)" />,
    title: 'AES-256 Secret Encryption Key',
    desc: 'Master key used to encrypt all stored SMTP and IMAP password credentials.',
    content: (
      <div className="vme-input-wrap" style={{ maxWidth: 380 }}>
        <Lock size={12} color="var(--text-muted)" />
        <input
          type="password"
          readOnly
          value="vme-secret-aes-key-prod-992182741"
          className="vme-input"
          style={{ fontFamily: 'var(--font-mono)', color: 'var(--status-error)', fontSize: 11 }}
        />
      </div>
    )
  },
  {
    icon: <Key size={15} color="var(--status-warning)" />,
    title: 'Default Warmup Daily Target',
    desc: 'Maximum daily emails sent per domain mailbox during active shifts.',
    content: (
      <div className="vme-input-wrap" style={{ maxWidth: 120 }}>
        <input
          type="number"
          defaultValue={20}
          className="vme-input"
          style={{ fontFamily: 'var(--font-mono)', fontSize: 13 }}
        />
      </div>
    )
  },
  {
    icon: <Database size={15} color="var(--status-active)" />,
    title: 'Database Connection Pool',
    desc: 'PostgreSQL connection pool settings for the Prisma ORM layer.',
    content: (
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-secondary)' }}>
        <div>Pool Min: <span style={{ color: 'var(--text-primary)' }}>5</span></div>
        <div style={{ marginTop: 4 }}>Pool Max: <span style={{ color: 'var(--text-primary)' }}>20</span></div>
      </div>
    )
  },
];

export default function VmeSettings() {
  return (
    <>
      <div className="vme-page-header">
        <div>
          <h1 className="vme-page-title">VME System Settings &amp; Security Defaults</h1>
          <p className="vme-page-subtitle">Manage AES-256 encryption keys, rate limits, and API tokens</p>
        </div>
        <div className="vme-page-actions">
          <button className="vme-btn vme-btn-primary">
            <Save size={13} />
            Save Changes
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {sections.map((s, i) => (
          <div key={i} className="vme-table-container">
            <div className="vme-table-header">
              <div className="vme-table-title">
                {s.icon}
                {s.title}
              </div>
            </div>
            <div style={{ padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 10 }}>
              <p style={{ fontSize: 12, color: 'var(--text-muted)', margin: 0 }}>{s.desc}</p>
              {s.content}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
