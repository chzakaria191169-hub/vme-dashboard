import React, { useState, useEffect } from 'react';
import {
  Mail, Search, RefreshCw, Zap, Lock, X, Filter
} from 'lucide-react';
import { vmeApi } from '../../services/vmeApi';

function healthClass(h) {
  if (!h) return 'neutral';
  switch (h.toUpperCase()) {
    case 'HEALTHY': return 'healthy';
    case 'WARNING': return 'warning';
    case 'ERROR': return 'error';
    case 'PAUSED': return 'neutral';
    default: return 'neutral';
  }
}

export default function VmeMailboxes() {
  const [mailboxes, setMailboxes] = useState([]);
  const [search, setSearch] = useState('');
  const [groupFilter, setGroupFilter] = useState('ALL');
  const [providerFilter, setProviderFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedMailbox, setSelectedMailbox] = useState(null);
  const [drawerTab, setDrawerTab] = useState('overview');
  const [testingStatus, setTestingStatus] = useState(null);

  useEffect(() => {
    vmeApi.getMailboxes().then(setMailboxes);
  }, []);

  const filtered = mailboxes.filter(m => {
    if (search && !m.email.toLowerCase().includes(search.toLowerCase()) &&
        !m.displayName?.toLowerCase().includes(search.toLowerCase())) return false;
    if (groupFilter !== 'ALL' && m.group !== groupFilter) return false;
    if (providerFilter !== 'ALL' && m.provider !== providerFilter) return false;
    if (statusFilter !== 'ALL' && m.healthState !== statusFilter) return false;
    return true;
  });

  const handleTestConnection = async (id, type) => {
    setTestingStatus(`Testing ${type}...`);
    const res = await vmeApi.testMailboxConnection(id, type);
    setTestingStatus(`${type} verified in ${res.latencyMs}ms ✓`);
    setTimeout(() => setTestingStatus(null), 3000);
  };

  return (
    <>
      {/* Page Header */}
      <div className="vme-page-header">
        <div>
          <h1 className="vme-page-title">Mailbox Infrastructure Management</h1>
          <p className="vme-page-subtitle">Monitor, test, and control active mailboxes and credentials</p>
        </div>
        <div className="vme-page-actions">
          <button className="vme-btn vme-btn-primary">
            <Mail size={13} />
            Add Mailbox / Batch Import
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="vme-filter-bar">
        <div className="vme-filter-group">
          <div className="vme-input-wrap" style={{ width: 260 }}>
            <Search size={13} color="var(--text-muted)" />
            <input
              type="text"
              placeholder="Search email or display name..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="vme-input"
            />
          </div>
          <Filter size={13} color="var(--text-muted)" />
          <select className="vme-select" value={groupFilter} onChange={e => setGroupFilter(e.target.value)}>
            <option value="ALL">All Groups / Shifts</option>
            <option value="PERMANENT_ANCHOR_247">Anchor 24/7 Pool</option>
            <option value="SHIFT_1">Shift 1 (00:00–08:00)</option>
            <option value="SHIFT_2">Shift 2 (08:00–16:00)</option>
            <option value="SHIFT_3">Shift 3 (16:00–24:00)</option>
          </select>
          <select className="vme-select" value={providerFilter} onChange={e => setProviderFilter(e.target.value)}>
            <option value="ALL">All Providers</option>
            <option value="GMAIL">Gmail</option>
            <option value="OUTLOOK">Outlook</option>
            <option value="ZOHO">Zoho</option>
            <option value="CUSTOM_SMTP_IMAP">Custom SMTP/IMAP</option>
          </select>
          <select className="vme-select" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
            <option value="ALL">All Statuses</option>
            <option value="HEALTHY">Healthy</option>
            <option value="WARNING">Warning</option>
            <option value="ERROR">Error</option>
            <option value="PAUSED">Paused</option>
          </select>
        </div>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--text-muted)' }}>
          {filtered.length} / {mailboxes.length} mailboxes
        </span>
      </div>

      {/* Mailbox Table */}
      <div className="vme-table-container">
        <div className="vme-table-header">
          <div className="vme-table-title">
            <Mail size={14} color="var(--text-muted)" />
            Active Mailbox Registry
          </div>
        </div>
        <table className="vme-table">
          <thead>
            <tr>
              <th>Status</th>
              <th>Mailbox Email</th>
              <th>Group / Shift</th>
              <th>SMTP</th>
              <th>IMAP</th>
              <th>Daily Sent / Limit</th>
              <th>Health Score</th>
              <th>Last Sync</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(mbx => {
              const cls = healthClass(mbx.healthState);
              const hScore = mbx.healthScore || 0;
              const scoreColor = hScore > 80 ? 'var(--status-healthy)' :
                hScore > 50 ? 'var(--status-warning)' : 'var(--status-error)';
              return (
                <tr key={mbx.id} className="clickable" onClick={() => { setSelectedMailbox(mbx); setDrawerTab('overview'); }}>
                  <td>
                    <span className={`vme-badge ${cls}`}>
                      <span className="vme-badge-dot" />
                      {mbx.healthState}
                    </span>
                  </td>
                  <td>
                    <div className="text-primary" style={{ fontWeight: 600 }}>{mbx.email}</div>
                    <div style={{ fontSize: 10.5, color: 'var(--text-muted)', marginTop: 2 }}>{mbx.displayName || mbx.provider}</div>
                  </td>
                  <td className="mono">{mbx.group}</td>
                  <td>
                    <span className="mono" style={{ color: mbx.smtpConnected ? 'var(--status-healthy)' : 'var(--status-error)', fontSize: 11 }}>
                      {mbx.smtpConnected ? `● :${mbx.smtpPort}` : '● auth fail'}
                    </span>
                  </td>
                  <td>
                    <span className="mono" style={{ color: mbx.imapConnected ? 'var(--status-healthy)' : 'var(--status-error)', fontSize: 11 }}>
                      {mbx.imapConnected ? `● :${mbx.imapPort}` : '● offline'}
                    </span>
                  </td>
                  <td className="mono">
                    <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{mbx.currentDaySent}</span>
                    <span style={{ color: 'var(--text-muted)' }}> / {mbx.dailyMaxLimit}</span>
                  </td>
                  <td className="mono" style={{ color: scoreColor, fontWeight: 700 }}>
                    {hScore.toFixed(1)}%
                  </td>
                  <td className="mono" style={{ fontSize: 10.5 }}>
                    {mbx.lastSyncAt ? new Date(mbx.lastSyncAt).toLocaleTimeString() : '—'}
                  </td>
                  <td style={{ textAlign: 'right' }} onClick={e => e.stopPropagation()}>
                    <button
                      className="vme-btn vme-btn-secondary"
                      style={{ padding: '4px 10px', fontSize: 11 }}
                      onClick={() => { setSelectedMailbox(mbx); setDrawerTab('overview'); }}
                    >
                      Inspect
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mailbox Inspector Drawer */}
      {selectedMailbox && (
        <>
          <div className="vme-drawer-backdrop" onClick={() => setSelectedMailbox(null)} />
          <div className="vme-drawer" style={{ width: 620 }}>
            <div className="vme-drawer-header">
              <div>
                <div className="vme-drawer-title">{selectedMailbox.email}</div>
                <div style={{ fontSize: 10.5, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', marginTop: 4 }}>
                  ID: {selectedMailbox.id} · Group: {selectedMailbox.group}
                </div>
              </div>
              <button className="vme-drawer-close" onClick={() => setSelectedMailbox(null)}>
                <X size={15} />
              </button>
            </div>

            {/* Quick Actions */}
            <div style={{ padding: '10px 22px', borderBottom: '1px solid var(--edge-subtle)', background: 'rgba(0,0,0,0.1)', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button className="vme-btn vme-btn-success" style={{ padding: '5px 12px', fontSize: 11 }} onClick={() => handleTestConnection(selectedMailbox.id, 'SMTP')}>
                <Zap size={11} /> Test SMTP
              </button>
              <button className="vme-btn vme-btn-primary" style={{ padding: '5px 12px', fontSize: 11 }} onClick={() => handleTestConnection(selectedMailbox.id, 'IMAP')}>
                <RefreshCw size={11} /> Test IMAP
              </button>
              <button className="vme-btn vme-btn-secondary" style={{ padding: '5px 12px', fontSize: 11 }}>
                Sync Mailbox
              </button>
            </div>

            {testingStatus && (
              <div style={{ padding: '8px 22px', background: 'var(--status-active-bg)', borderBottom: '1px solid var(--status-active-border)', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--status-active)' }}>
                {testingStatus}
              </div>
            )}

            {/* Drawer Tabs */}
            <div style={{ display: 'flex', borderBottom: '1px solid var(--edge-subtle)', padding: '0 22px', background: 'rgba(0,0,0,0.08)' }}>
              {['overview', 'activity', 'messages', 'warmup', 'events', 'metrics'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setDrawerTab(tab)}
                  style={{
                    padding: '10px 14px',
                    border: 'none',
                    borderBottom: `2px solid ${drawerTab === tab ? 'var(--status-active)' : 'transparent'}`,
                    background: 'transparent',
                    color: drawerTab === tab ? 'var(--status-active)' : 'var(--text-muted)',
                    fontSize: 11.5,
                    fontWeight: drawerTab === tab ? 700 : 500,
                    cursor: 'pointer',
                    fontFamily: 'var(--font-ui)',
                    textTransform: 'capitalize',
                    transition: 'all 0.15s ease'
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab Body */}
            <div className="vme-drawer-body">
              {drawerTab === 'overview' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {/* Credentials */}
                  <div className="glass-panel" style={{ padding: 16 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 14 }}>
                      <Lock size={13} color="var(--status-active)" />
                      <span className="vme-section-label" style={{ flex: 1 }}>Credentials &amp; Protocol Security (Masked)</span>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                      {[
                        { label: 'SMTP Host / Port', value: `${selectedMailbox.smtpHost}:${selectedMailbox.smtpPort}` },
                        { label: 'IMAP Host / Port', value: `${selectedMailbox.imapHost}:${selectedMailbox.imapPort}` },
                        { label: 'SMTP Password', value: '•••••••••••••••• AES-256', masked: true },
                        { label: 'IMAP Password', value: '•••••••••••••••• AES-256', masked: true },
                      ].map((row, i) => (
                        <div key={i} style={{ background: 'rgba(0,0,0,0.2)', borderRadius: 6, padding: '10px 12px', border: '1px solid var(--edge-subtle)' }}>
                          <div style={{ fontSize: 9.5, color: 'var(--text-muted)', marginBottom: 5, fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>{row.label}</div>
                          <div className={row.masked ? 'vme-secret' : 'mono'} style={{ fontSize: 11.5, color: row.masked ? 'var(--status-error)' : 'var(--text-primary)', fontWeight: 600 }}>{row.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Daily Volume */}
                  <div className="glass-panel" style={{ padding: 16 }}>
                    <div className="vme-section-label" style={{ marginBottom: 12 }}>Daily Volume &amp; Limits</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 22, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 10 }}>
                      {selectedMailbox.currentDaySent}
                      <span style={{ fontSize: 14, color: 'var(--text-muted)', fontWeight: 400 }}> / {selectedMailbox.dailyMaxLimit} sent today</span>
                    </div>
                    <div className="vme-gauge-bar-track">
                      <div className="vme-gauge-bar-fill healthy" style={{ width: `${((selectedMailbox.currentDaySent / selectedMailbox.dailyMaxLimit) * 100).toFixed(0)}%` }} />
                    </div>
                  </div>
                </div>
              )}
              {drawerTab !== 'overview' && (
                <div style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: 12, padding: '20px 0' }}>
                  Loading {drawerTab} stream for <span style={{ color: 'var(--text-primary)' }}>{selectedMailbox.email}</span>...
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
}
