import React from 'react';
import { Globe, CheckCircle2, ShieldCheck, RefreshCw } from 'lucide-react';

export default function VmeDomains() {
  const domains = [
    { domain: 'voxora.agency', mailboxesCount: 80, spf: true, dkim: true, dmarc: true, mx: true, status: 'HEALTHY' },
    { domain: 'voxora.work', mailboxesCount: 60, spf: true, dkim: true, dmarc: true, mx: true, status: 'HEALTHY' },
    { domain: 'voxoraforge.com', mailboxesCount: 40, spf: true, dkim: false, dmarc: true, mx: true, status: 'WARNING' }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h1 style={{ fontSize: '20px', fontWeight: '700', color: '#f8fafc', margin: 0 }}>Domains & DNS Records Validation</h1>
        <p style={{ fontSize: '13px', color: '#64748b', margin: '4px 0 0' }}>SPF, DKIM, DMARC, and MX record verification across all sending domains</p>
      </div>

      <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px' }}>
          <thead>
            <tr style={{ backgroundColor: '#020617', borderBottom: '1px solid #1e293b', color: '#64748b', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace" }}>
              <th style={{ padding: '12px 16px' }}>Domain Name</th>
              <th style={{ padding: '12px 16px' }}>Mailboxes</th>
              <th style={{ padding: '12px 16px' }}>SPF Record</th>
              <th style={{ padding: '12px 16px' }}>DKIM Key</th>
              <th style={{ padding: '12px 16px' }}>DMARC Policy</th>
              <th style={{ padding: '12px 16px' }}>MX Record</th>
              <th style={{ padding: '12px 16px' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {domains.map((d, i) => (
              <tr key={i} style={{ borderBottom: '1px solid #1e293b' }}>
                <td style={{ padding: '14px 16px', fontWeight: '700', color: '#f8fafc', fontFamily: "'JetBrains Mono', monospace" }}>{d.domain}</td>
                <td style={{ padding: '14px 16px', color: '#94a3b8', fontFamily: "'JetBrains Mono', monospace" }}>{d.mailboxesCount} boxes</td>
                <td style={{ padding: '14px 16px', color: d.spf ? '#10b981' : '#f43f5e', fontFamily: "'JetBrains Mono', monospace" }}>{d.spf ? '🟢 PASS' : '🔴 FAIL'}</td>
                <td style={{ padding: '14px 16px', color: d.dkim ? '#10b981' : '#f43f5e', fontFamily: "'JetBrains Mono', monospace" }}>{d.dkim ? '🟢 PASS' : '🔴 FAIL'}</td>
                <td style={{ padding: '14px 16px', color: d.dmarc ? '#10b981' : '#f43f5e', fontFamily: "'JetBrains Mono', monospace" }}>{d.dmarc ? '🟢 PASS' : '🔴 FAIL'}</td>
                <td style={{ padding: '14px 16px', color: d.mx ? '#10b981' : '#f43f5e', fontFamily: "'JetBrains Mono', monospace" }}>{d.mx ? '🟢 PASS' : '🔴 FAIL'}</td>
                <td style={{ padding: '14px 16px' }}>
                  <span style={{ fontSize: '10px', fontWeight: '700', fontFamily: "'JetBrains Mono', monospace", padding: '2px 8px', borderRadius: '4px', backgroundColor: d.status === 'HEALTHY' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)', color: d.status === 'HEALTHY' ? '#10b981' : '#f59e0b' }}>
                    {d.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
