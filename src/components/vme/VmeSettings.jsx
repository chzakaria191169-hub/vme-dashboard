import React from 'react';
import { Settings, Lock, Shield, Key, Database, Terminal } from 'lucide-react';

export default function VmeSettings() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h1 style={{ fontSize: '20px', fontWeight: '700', color: '#f8fafc', margin: 0 }}>VME System Settings & Security Defaults</h1>
        <p style={{ fontSize: '13px', color: '#64748b', margin: '4px 0 0' }}>Manage AES-256 encryption keys, rate limits, and API tokens</p>
      </div>

      <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div>
          <div style={{ fontSize: '14px', fontWeight: '700', color: '#f8fafc', marginBottom: '6px' }}>AES-256 Secret Encryption Key</div>
          <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '8px' }}>Master key used to encrypt all stored SMTP and IMAP password credentials.</div>
          <input
            type="password"
            readOnly
            value="vme-secret-aes-key-prod-992182741"
            style={{ width: '100%', maxWidth: '400px', backgroundColor: '#020617', border: '1px solid #1e293b', color: '#f43f5e', padding: '8px 12px', borderRadius: '6px', fontSize: '12px', fontFamily: "'JetBrains Mono', monospace" }}
          />
        </div>

        <div style={{ borderTop: '1px solid #1e293b', paddingTop: '20px' }}>
          <div style={{ fontSize: '14px', fontWeight: '700', color: '#f8fafc', marginBottom: '6px' }}>Default Warmup Daily Target</div>
          <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '8px' }}>Maximum daily emails sent per domain mailbox during active shifts.</div>
          <input
            type="number"
            defaultValue={20}
            style={{ width: '100%', maxWidth: '120px', backgroundColor: '#020617', border: '1px solid #1e293b', color: '#f8fafc', padding: '8px 12px', borderRadius: '6px', fontSize: '13px', fontFamily: "'JetBrains Mono', monospace" }}
          />
        </div>
      </div>
    </div>
  );
}
