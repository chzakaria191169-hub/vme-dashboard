import React, { useState, useEffect } from 'react';
import {
  Mail, Search, Filter, RefreshCw, Play, Pause, Shield, CheckCircle2,
  AlertTriangle, AlertOctagon, ExternalLink, Zap, Eye, Lock, Key, Activity,
  Database, Server
} from 'lucide-react';
import { vmeApi } from '../../services/vmeApi';

export default function VmeMailboxes() {
  const [mailboxes, setMailboxes] = useState([]);
  const [search, setSearch] = useState('');
  const [groupFilter, setGroupFilter] = useState('ALL');
  const [providerFilter, setProviderFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedMailbox, setSelectedMailbox] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [testingStatus, setTestingStatus] = useState(null);

  useEffect(() => {
    vmeApi.getMailboxes().then(setMailboxes);
  }, []);

  const filtered = mailboxes.filter(m => {
    if (search && !m.email.toLowerCase().includes(search.toLowerCase()) && !m.displayName?.toLowerCase().includes(search.toLowerCase())) return false;
    if (groupFilter !== 'ALL' && m.group !== groupFilter) return false;
    if (providerFilter !== 'ALL' && m.provider !== providerFilter) return false;
    if (statusFilter !== 'ALL' && m.healthState !== statusFilter) return false;
    return true;
  });

  const handleTestConnection = async (id, type) => {
    setTestingStatus(`Testing ${type}...`);
    const res = await vmeApi.testMailboxConnection(id, type);
    setTestingStatus(`${type} Verified in ${res.latencyMs}ms ✅`);
    setTimeout(() => setTestingStatus(null), 3000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* TITLE & ACTIONS BAR */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: '20px', fontWeight: '700', color: '#f8fafc', margin: 0 }}>Mailbox Infrastructure Management</h1>
          <p style={{ fontSize: '13px', color: '#64748b', margin: '4px 0 0' }}>Monitor, test, and control active mailboxes and credentials</p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 14px', borderRadius: '6px', backgroundColor: '#38bdf8', color: '#020617', fontSize: '12px', fontWeight: '700', border: 'none', cursor: 'pointer' }}>
            + Add Mailbox / Batch Import
          </button>
        </div>
      </div>

      {/* FILTER & SEARCH CONTROL BAR */}
      <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', padding: '14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
        {/* Search */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: '#020617', border: '1px solid #1e293b', borderRadius: '6px', padding: '6px 12px', width: '280px' }}>
          <Search size={14} color="#64748b" />
          <input
            type="text"
            placeholder="Search email or display name..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ background: 'none', border: 'none', color: '#f8fafc', outline: 'none', fontSize: '12px', width: '100%' }}
          />
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: '10px' }}>
          {/* Group Filter */}
          <select
            value={groupFilter}
            onChange={e => setGroupFilter(e.target.value)}
            style={{ backgroundColor: '#020617', border: '1px solid #1e293b', color: '#94a3b8', borderRadius: '6px', padding: '6px 10px', fontSize: '12px', outline: 'none' }}
          >
            <option value="ALL">All Groups / Shifts</option>
            <option value="PERMANENT_ANCHOR_247">Anchor 24/7 Pool</option>
            <option value="SHIFT_1">Shift 1 (00:00 - 08:00)</option>
            <option value="SHIFT_2">Shift 2 (08:00 - 16:00)</option>
            <option value="SHIFT_3">Shift 3 (16:00 - 24:00)</option>
          </select>

          {/* Provider Filter */}
          <select
            value={providerFilter}
            onChange={e => setProviderFilter(e.target.value)}
            style={{ backgroundColor: '#020617', border: '1px solid #1e293b', color: '#94a3b8', borderRadius: '6px', padding: '6px 10px', fontSize: '12px', outline: 'none' }}
          >
            <option value="ALL">All Providers</option>
            <option value="GMAIL">Gmail</option>
            <option value="OUTLOOK">Outlook</option>
            <option value="ZOHO">Zoho</option>
            <option value="CUSTOM_SMTP_IMAP">Custom SMTP/IMAP</option>
          </select>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            style={{ backgroundColor: '#020617', border: '1px solid #1e293b', color: '#94a3b8', borderRadius: '6px', padding: '6px 10px', fontSize: '12px', outline: 'none' }}
          >
            <option value="ALL">All Statuses</option>
            <option value="HEALTHY">Healthy 🟢</option>
            <option value="WARNING">Warning 🟡</option>
            <option value="ERROR">Error 🔴</option>
            <option value="PAUSED">Paused ⚪</option>
          </select>
        </div>
      </div>

      {/* HIGH-DENSITY OPERATIONAL MAILBOX TABLE */}
      <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px' }}>
          <thead>
            <tr style={{ backgroundColor: '#020617', borderBottom: '1px solid #1e293b', color: '#64748b', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace" }}>
              <th style={{ padding: '12px 16px' }}>Status</th>
              <th style={{ padding: '12px 16px' }}>Mailbox Email</th>
              <th style={{ padding: '12px 16px' }}>Group / Shift</th>
              <th style={{ padding: '12px 16px' }}>SMTP</th>
              <th style={{ padding: '12px 16px' }}>IMAP</th>
              <th style={{ padding: '12px 16px' }}>Daily Sent / Limit</th>
              <th style={{ padding: '12px 16px' }}>Health Score</th>
              <th style={{ padding: '12px 16px' }}>Last Sync</th>
              <th style={{ padding: '12px 16px', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(mbx => {
              const isHealthy = mbx.healthState === 'HEALTHY';
              const isWarning = mbx.healthState === 'WARNING';
              const isError = mbx.healthState === 'ERROR';

              let statusColor = '#10b981';
              if (isWarning) statusColor = '#f59e0b';
              if (isError) statusColor = '#f43f5e';
              if (mbx.healthState === 'PAUSED') statusColor = '#64748b';

              return (
                <tr
                  key={mbx.id}
                  onClick={() => setSelectedMailbox(mbx)}
                  style={{ borderBottom: '1px solid #1e293b', cursor: 'pointer', backgroundColor: 'transparent', transition: 'background-color 0.15s ease' }}
                  onMouseEnter={e => e.currentTarget.style.backgroundColor = '#1e293b'}
                  onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  {/* Status Dot */}
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: '600', fontSize: '11px', color: statusColor, fontFamily: "'JetBrains Mono', monospace" }}>
                      <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: statusColor }} />
                      {mbx.healthState}
                    </div>
                  </td>

                  {/* Email & Name */}
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ fontWeight: '600', color: '#f8fafc' }}>{mbx.email}</div>
                    <div style={{ fontSize: '11px', color: '#64748b' }}>{mbx.displayName || mbx.provider}</div>
                  </td>

                  {/* Group */}
                  <td style={{ padding: '14px 16px', fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#94a3b8' }}>
                    {mbx.group}
                  </td>

                  {/* SMTP Status */}
                  <td style={{ padding: '14px 16px' }}>
                    <span style={{ fontSize: '11px', fontFamily: "'JetBrains Mono', monospace", color: mbx.smtpConnected ? '#10b981' : '#f43f5e' }}>
                      {mbx.smtpConnected ? `🟢 ${mbx.smtpPort}` : '🔴 Auth'}
                    </span>
                  </td>

                  {/* IMAP Status */}
                  <td style={{ padding: '14px 16px' }}>
                    <span style={{ fontSize: '11px', fontFamily: "'JetBrains Mono', monospace", color: mbx.imapConnected ? '#10b981' : '#f43f5e' }}>
                      {mbx.imapConnected ? `🟢 ${mbx.imapPort}` : '🔴 Offline'}
                    </span>
                  </td>

                  {/* Daily Sent / Limit */}
                  <td style={{ padding: '14px 16px', fontFamily: "'JetBrains Mono', monospace" }}>
                    <span style={{ color: '#f8fafc', fontWeight: '600' }}>{mbx.currentDaySent}</span>
                    <span style={{ color: '#64748b' }}> / {mbx.dailyMaxLimit}</span>
                  </td>

                  {/* Health Score */}
                  <td style={{ padding: '14px 16px', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', color: mbx.healthScore > 80 ? '#10b981' : mbx.healthScore > 50 ? '#f59e0b' : '#f43f5e' }}>
                    {mbx.healthScore.toFixed(1)}%
                  </td>

                  {/* Last Sync */}
                  <td style={{ padding: '14px 16px', fontSize: '11px', color: '#64748b', fontFamily: "'JetBrains Mono', monospace" }}>
                    {mbx.lastSyncAt ? new Date(mbx.lastSyncAt).toLocaleTimeString() : 'Never'}
                  </td>

                  {/* Actions */}
                  <td style={{ padding: '14px 16px', textAlign: 'right' }} onClick={e => e.stopPropagation()}>
                    <button
                      onClick={() => setSelectedMailbox(mbx)}
                      style={{ padding: '4px 10px', borderRadius: '4px', backgroundColor: '#1e293b', border: '1px solid #334155', color: '#38bdf8', fontSize: '11px', fontWeight: '600', cursor: 'pointer' }}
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

      {/* DEEP MAILBOX INSPECTOR DRAWER / MODAL */}
      {selectedMailbox && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(2,6,23,0.8)', zIndex: 100, display: 'flex', justifyContent: 'flex-end' }}>
          <div style={{ width: '640px', backgroundColor: '#0f172a', borderLeft: '1px solid #1e293b', display: 'flex', flexDirection: 'column', height: '100%' }}>
            {/* Drawer Header */}
            <div style={{ padding: '20px 24px', borderBottom: '1px solid #1e293b', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '18px', fontWeight: '700', color: '#f8fafc' }}>{selectedMailbox.email}</div>
                <div style={{ fontSize: '12px', color: '#64748b', fontFamily: "'JetBrains Mono', monospace" }}>
                  ID: {selectedMailbox.id} | Group: {selectedMailbox.group}
                </div>
              </div>
              <button onClick={() => setSelectedMailbox(null)} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '20px' }}>✕</button>
            </div>

            {/* Quick Action Trigger Toolbar */}
            <div style={{ padding: '12px 24px', backgroundColor: '#020617', borderBottom: '1px solid #1e293b', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <button onClick={() => handleTestConnection(selectedMailbox.id, 'SMTP')} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '4px', backgroundColor: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)', color: '#10b981', fontSize: '11px', fontWeight: '600', cursor: 'pointer' }}>
                <Zap size={12} /> Test SMTP
              </button>
              <button onClick={() => handleTestConnection(selectedMailbox.id, 'IMAP')} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '4px', backgroundColor: 'rgba(56, 189, 248, 0.1)', border: '1px solid rgba(56, 189, 248, 0.2)', color: '#38bdf8', fontSize: '11px', fontWeight: '600', cursor: 'pointer' }}>
                <RefreshCw size={12} /> Test IMAP
              </button>
              <button style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '4px', backgroundColor: '#1e293b', border: '1px solid #334155', color: '#f8fafc', fontSize: '11px', fontWeight: '600', cursor: 'pointer' }}>
                Sync Mailbox
              </button>
            </div>

            {testingStatus && (
              <div style={{ padding: '8px 24px', backgroundColor: 'rgba(56,189,248,0.1)', color: '#38bdf8', fontSize: '11px', fontFamily: "'JetBrains Mono', monospace" }}>
                {testingStatus}
              </div>
            )}

            {/* Tab Navigation */}
            <div style={{ display: 'flex', borderBottom: '1px solid #1e293b', padding: '0 24px', backgroundColor: '#0f172a' }}>
              {['overview', 'activity', 'messages', 'warmup', 'events', 'metrics'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    padding: '12px 16px',
                    border: 'none',
                    borderBottom: activeTab === tab ? '2px solid #38bdf8' : '2px solid transparent',
                    backgroundColor: 'transparent',
                    color: activeTab === tab ? '#38bdf8' : '#64748b',
                    fontSize: '12px',
                    fontWeight: activeTab === tab ? '700' : '500',
                    cursor: 'pointer',
                    textTransform: 'capitalize'
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab Contents */}
            <div style={{ flex: 1, padding: '24px', overflowY: 'auto', backgroundColor: '#020617' }}>
              {activeTab === 'overview' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {/* Credentials & Protocols (Secrets Masked) */}
                  <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', padding: '16px' }}>
                    <div style={{ fontSize: '12px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Lock size={14} color="#38bdf8" /> CREDENTIALS & PROTOCOL SECURITY (SECRETS MASKED)
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '12px', fontFamily: "'JetBrains Mono', monospace" }}>
                      <div>
                        <div style={{ color: '#64748b' }}>SMTP Host / Port</div>
                        <div style={{ color: '#f8fafc', fontWeight: '600' }}>{selectedMailbox.smtpHost}:{selectedMailbox.smtpPort}</div>
                      </div>
                      <div>
                        <div style={{ color: '#64748b' }}>IMAP Host / Port</div>
                        <div style={{ color: '#f8fafc', fontWeight: '600' }}>{selectedMailbox.imapHost}:{selectedMailbox.imapPort}</div>
                      </div>
                      <div>
                        <div style={{ color: '#64748b' }}>SMTP Password</div>
                        <div style={{ color: '#f43f5e' }}>•••••••••••••••• (AES-256 Encrypted)</div>
                      </div>
                      <div>
                        <div style={{ color: '#64748b' }}>IMAP Password</div>
                        <div style={{ color: '#f43f5e' }}>•••••••••••••••• (AES-256 Encrypted)</div>
                      </div>
                    </div>
                  </div>

                  {/* Daily Limits Adjustment */}
                  <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', padding: '16px' }}>
                    <div style={{ fontSize: '12px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', marginBottom: '8px' }}>
                      DAILY VOLUME TARGET & LIMITS
                    </div>
                    <div style={{ fontSize: '20px', fontWeight: '700', color: '#f8fafc', fontFamily: "'JetBrains Mono', monospace" }}>
                      {selectedMailbox.currentDaySent} / {selectedMailbox.dailyMaxLimit} emails sent today
                    </div>
                  </div>
                </div>
              )}

              {activeTab !== 'overview' && (
                <div style={{ color: '#64748b', fontFamily: "'JetBrains Mono', monospace", fontSize: '12px' }}>
                  Displaying {activeTab} data stream for {selectedMailbox.email}...
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
