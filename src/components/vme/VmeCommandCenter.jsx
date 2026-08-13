import React, { useState, useEffect } from 'react';
import {
  Mail, Send, ShieldCheck, AlertTriangle, Flame, Activity, Zap,
  RefreshCw, ArrowUpRight, ChevronRight, X
} from 'lucide-react';
import { vmeApi } from '../../services/vmeApi';

/* ── Event type → semantic badge class ── */
function eventClass(type) {
  if (!type) return 'neutral';
  if (type === 'MESSAGE_MOVED_TO_INBOX') return 'healthy';
  if (type === 'SMTP_ERROR' || type === 'IMAP_ERROR' || type === 'BOUNCE_DETECTED') return 'error';
  if (type === 'SHIFT_SWAPPED') return 'warning';
  return 'active';
}

export default function VmeCommandCenter({ onNavigate }) {
  const [summary, setSummary] = useState(null);
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [filterType, setFilterType] = useState('ALL');

  useEffect(() => {
    vmeApi.getOverviewSummary().then(setSummary);
    vmeApi.getEventLogs().then(setEvents);
  }, []);

  if (!summary) return (
    <div style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', padding: '40px', textAlign: 'center' }}>
      <div className="vme-skeleton" style={{ width: 200, height: 14, margin: '0 auto 12px' }} />
      <div style={{ fontSize: 11 }}>Initializing VME Command Center...</div>
    </div>
  );

  const filteredEvents = events.filter(e => {
    if (filterType === 'ALL') return true;
    if (filterType === 'RESCUED') return e.eventType === 'MESSAGE_MOVED_TO_INBOX';
    if (filterType === 'ERRORS') return e.eventType === 'SMTP_ERROR' || e.eventType === 'IMAP_ERROR';
    if (filterType === 'SHIFTS') return e.eventType === 'SHIFT_SWAPPED';
    return true;
  });

  const subsystems = [
    { label: 'SMTP Pipeline', value: 99.4 },
    { label: 'IMAP Listener', value: 98.9 },
    { label: 'EventLog', value: 100.0 },
  ];

  return (
    <>
      {/* ── Page Header ── */}
      <div className="vme-page-header">
        <div>
          <h1 className="vme-page-title">VME Command Center</h1>
          <p className="vme-page-subtitle">Real-time operational visibility across email infrastructure</p>
        </div>
        <div className="vme-page-actions">
          <button className="vme-btn vme-btn-success">
            <Zap size={13} />
            Trigger Spam Rescue
          </button>
          <button className="vme-btn vme-btn-secondary">
            <RefreshCw size={13} />
            Rotate Shift
          </button>
        </div>
      </div>

      {/* ── KPI Instrument Ribbon ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 14 }}>

        {/* Active Mailboxes */}
        <div className="vme-kpi-card info">
          <div className="vme-kpi-label">Active Mailboxes</div>
          <div className="vme-kpi-value mono">{summary.activeMailboxes} <span style={{ fontSize: 15, color: 'var(--text-muted)', fontWeight: 400 }}>/ {summary.totalMailboxes}</span></div>
          <div className="vme-kpi-delta">
            <span className="vme-badge active" style={{ fontSize: 9 }}><span className="vme-badge-dot" />40 Anchor 24/7</span>
          </div>
          <Mail size={22} color="var(--status-active)" className="vme-kpi-icon" />
        </div>

        {/* 24H Delivery Volume */}
        <div className="vme-kpi-card healthy">
          <div className="vme-kpi-label">24H Delivery Volume</div>
          <div className="vme-kpi-value mono">14,280</div>
          <div className="vme-kpi-delta up">99.4% success rate</div>
          <Send size={22} color="var(--status-healthy)" className="vme-kpi-icon" />
        </div>

        {/* Spam Rescue Rate */}
        <div className="vme-kpi-card" style={{ '--card-glow': 'rgba(245,158,11,0.12)', borderColor: 'rgba(245,158,11,0.1)' }}>
          <div className="vme-kpi-label">Spam Rescue Rate</div>
          <div className="vme-kpi-value mono">142 <span style={{ fontSize: 15, color: 'var(--status-healthy)', fontWeight: 600 }}>100%</span></div>
          <div className="vme-kpi-delta" style={{ color: 'var(--status-warning)' }}>Moved to Inbox w/ ★</div>
          <ShieldCheck size={22} color="var(--status-warning)" className="vme-kpi-icon" />
        </div>

        {/* Bounce & Error Rate */}
        <div className="vme-kpi-card error">
          <div className="vme-kpi-label">Bounce / Error Rate</div>
          <div className="vme-kpi-value mono">0.4%</div>
          <div className="vme-kpi-delta" style={{ color: 'var(--status-error)' }}>6 bounces · 2 auth err</div>
          <AlertTriangle size={22} color="var(--status-error)" className="vme-kpi-icon" />
        </div>

        {/* Active Shift */}
        <div className="vme-kpi-card info">
          <div className="vme-kpi-label">Active Shift Execution</div>
          <div className="vme-kpi-value" style={{ color: 'var(--status-active)', fontFamily: 'var(--font-mono)' }}>SHIFT 2</div>
          <div className="vme-kpi-delta">60 mailboxes · 08:00–16:00</div>
          <Flame size={22} color="var(--status-active)" className="vme-kpi-icon" />
        </div>
      </div>

      {/* ── Main Operational Grid (70/30) ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '7fr 3fr', gap: 18 }}>

        {/* LEFT: Live Event Stream */}
        <div className="vme-table-container">
          {/* Header */}
          <div className="vme-table-header">
            <div className="vme-table-title">
              <Activity size={15} color="var(--status-active)" />
              Live Event Stream
              <span className="vme-live"><span className="vme-live-dot" />LIVE</span>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              {['ALL', 'RESCUED', 'ERRORS', 'SHIFTS'].map(f => (
                <button
                  key={f}
                  className={`vme-tab${filterType === f ? ' active' : ''}`}
                  onClick={() => setFilterType(f)}
                  style={{ padding: '3px 10px', fontSize: 10 }}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Events */}
          <div style={{ padding: '12px 14px', maxHeight: 420, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 6 }}>
            {filteredEvents.map(evt => {
              const cls = eventClass(evt.eventType);
              return (
                <div
                  key={evt.id}
                  className="vme-event-row"
                  onClick={() => setSelectedEvent(evt)}
                  role="button"
                  tabIndex={0}
                >
                  <span className={`vme-badge ${cls}`}>
                    <span className="vme-badge-dot" />
                    {evt.eventType}
                  </span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12.5, color: 'var(--text-primary)', fontWeight: 500 }} className="truncate">
                      {evt.message}
                    </div>
                    <div style={{ fontSize: 10.5, color: 'var(--text-muted)', marginTop: 2, fontFamily: 'var(--font-mono)' }}>
                      {evt.mailboxEmail || 'System'}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--text-muted)' }}>
                      {new Date(evt.createdAt).toLocaleTimeString()}
                    </span>
                    <ArrowUpRight size={13} color="var(--text-dim)" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT: Shift Engine + Subsystem Gauges */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

          {/* Shift Rotation Engine */}
          <div className="vme-table-container">
            <div className="vme-table-header">
              <div className="vme-table-title">
                <Flame size={14} color="var(--status-active)" />
                Shift Rotation Engine
              </div>
            </div>
            <div style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {/* Active Shift */}
              <div style={{
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--status-active-bg)',
                border: '1px solid var(--status-active-border)',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center'
              }}>
                <div>
                  <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--status-active)', fontFamily: 'var(--font-mono)' }}>SHIFT 2 (ACTIVE)</div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>08:00 – 16:00 UTC · 20 mailboxes</div>
                </div>
                <span className="vme-badge healthy" style={{ fontSize: 9 }}>RUNNING</span>
              </div>

              {/* Standby */}
              <div style={{
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid var(--edge-subtle)',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center'
              }}>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)' }}>SHIFT 3 (STANDBY)</div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>16:00 – 24:00 UTC · 20 mailboxes</div>
                </div>
                <span className="vme-badge neutral" style={{ fontSize: 9 }}>WAITING</span>
              </div>

              {/* Permanent */}
              <div style={{
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                background: 'rgba(16,185,129,0.05)',
                border: '1px solid rgba(16,185,129,0.12)',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center'
              }}>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--status-healthy)' }}>PERMANENT SEEDS</div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>24/7 Anchor Pool · 40 mailboxes</div>
                </div>
                <span className="vme-badge healthy" style={{ fontSize: 9 }}>24/7</span>
              </div>
            </div>
          </div>

          {/* Subsystem Reliability Gauges */}
          <div className="vme-table-container">
            <div className="vme-table-header">
              <div className="vme-table-title">
                <Activity size={14} color="var(--text-muted)" />
                Subsystem Reliability
              </div>
            </div>
            <div style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 12 }}>
              {subsystems.map(s => (
                <div key={s.label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--text-secondary)' }}>{s.label}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, fontWeight: 700, color: 'var(--status-healthy)' }}>{s.value}%</span>
                  </div>
                  <div className="vme-gauge-bar-track">
                    <div
                      className="vme-gauge-bar-fill healthy"
                      style={{ width: `${s.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Event Payload Inspector Drawer ── */}
      {selectedEvent && (
        <>
          <div className="vme-drawer-backdrop" onClick={() => setSelectedEvent(null)} />
          <div className="vme-drawer">
            <div className="vme-drawer-header">
              <div>
                <div className="vme-drawer-title">Event Payload Inspector</div>
                <div style={{ fontSize: 10.5, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginTop: 4 }}>
                  {selectedEvent.id} · <span className={`vme-badge ${eventClass(selectedEvent.eventType)}`} style={{ fontSize: 9, verticalAlign: 'middle' }}>{selectedEvent.eventType}</span>
                </div>
              </div>
              <button className="vme-drawer-close" onClick={() => setSelectedEvent(null)}>
                <X size={15} />
              </button>
            </div>
            <div className="vme-drawer-body">
              <div className="vme-code-block">
                <pre style={{ margin: 0 }}>
                  {JSON.stringify(selectedEvent.metadata || selectedEvent, null, 2)}
                </pre>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
