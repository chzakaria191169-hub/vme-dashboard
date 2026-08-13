import React from 'react';
import { Globe, CheckCircle2, XCircle, RefreshCw, Plus } from 'lucide-react';

const domains = [
  { domain: 'voxora.agency', mailboxesCount: 80, spf: true, dkim: true, dmarc: true, mx: true, status: 'HEALTHY' },
  { domain: 'voxora.work', mailboxesCount: 60, spf: true, dkim: true, dmarc: true, mx: true, status: 'HEALTHY' },
  { domain: 'voxoraforge.com', mailboxesCount: 40, spf: true, dkim: false, dmarc: true, mx: true, status: 'WARNING' }
];

function DnsCheck({ pass }) {
  return pass
    ? <span className="vme-badge healthy" style={{ fontSize: 9 }}><span className="vme-badge-dot" />PASS</span>
    : <span className="vme-badge error" style={{ fontSize: 9 }}><span className="vme-badge-dot" />FAIL</span>;
}

export default function VmeDomains() {
  return (
    <>
      <div className="vme-page-header">
        <div>
          <h1 className="vme-page-title">Domains &amp; DNS Records Validation</h1>
          <p className="vme-page-subtitle">SPF, DKIM, DMARC, and MX record verification across all sending domains</p>
        </div>
        <div className="vme-page-actions">
          <button className="vme-btn vme-btn-secondary">
            <RefreshCw size={13} />
            Re-Verify All
          </button>
          <button className="vme-btn vme-btn-primary">
            <Plus size={13} />
            Add Domain
          </button>
        </div>
      </div>

      {/* Summary KPIs */}
      <div className="vme-kpi-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        <div className="vme-kpi-card info">
          <div className="vme-kpi-label">Total Domains</div>
          <div className="vme-kpi-value mono">{domains.length}</div>
          <Globe size={22} color="var(--status-active)" className="vme-kpi-icon" />
        </div>
        <div className="vme-kpi-card healthy">
          <div className="vme-kpi-label">Healthy Domains</div>
          <div className="vme-kpi-value mono">{domains.filter(d => d.status === 'HEALTHY').length}</div>
          <CheckCircle2 size={22} color="var(--status-healthy)" className="vme-kpi-icon" />
        </div>
        <div className="vme-kpi-card warning">
          <div className="vme-kpi-label">DNS Warnings</div>
          <div className="vme-kpi-value mono">{domains.filter(d => d.status === 'WARNING').length}</div>
          <XCircle size={22} color="var(--status-warning)" className="vme-kpi-icon" />
        </div>
        <div className="vme-kpi-card info">
          <div className="vme-kpi-label">Total Mailboxes</div>
          <div className="vme-kpi-value mono">{domains.reduce((a, d) => a + d.mailboxesCount, 0)}</div>
        </div>
      </div>

      {/* Domain DNS Table */}
      <div className="vme-table-container">
        <div className="vme-table-header">
          <div className="vme-table-title">
            <Globe size={14} color="var(--text-muted)" />
            Domain DNS Matrix
          </div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)' }}>
            {domains.length} domains registered
          </span>
        </div>
        <table className="vme-table">
          <thead>
            <tr>
              <th>Domain Name</th>
              <th>Mailboxes</th>
              <th>SPF Record</th>
              <th>DKIM Key</th>
              <th>DMARC Policy</th>
              <th>MX Record</th>
              <th>Overall Status</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {domains.map((d, i) => (
              <tr key={i} className="clickable">
                <td>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 700, color: 'var(--text-primary)' }}>{d.domain}</div>
                </td>
                <td className="mono" style={{ color: 'var(--text-secondary)' }}>{d.mailboxesCount}</td>
                <td><DnsCheck pass={d.spf} /></td>
                <td><DnsCheck pass={d.dkim} /></td>
                <td><DnsCheck pass={d.dmarc} /></td>
                <td><DnsCheck pass={d.mx} /></td>
                <td>
                  <span className={`vme-badge ${d.status === 'HEALTHY' ? 'healthy' : 'warning'}`}>
                    <span className="vme-badge-dot" />
                    {d.status}
                  </span>
                </td>
                <td style={{ textAlign: 'right' }}>
                  <button className="vme-btn vme-btn-secondary" style={{ padding: '4px 10px', fontSize: 11 }}>
                    <RefreshCw size={10} /> Verify
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
