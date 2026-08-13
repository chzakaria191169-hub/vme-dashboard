import React, { useState, useEffect } from 'react';
import {
  Mail, Send, ShieldCheck, AlertTriangle, Flame, Activity, Zap, Play, Pause,
  RefreshCw, CheckCircle2, AlertOctagon, Terminal, ArrowUpRight, Filter, ChevronRight
} from 'lucide-react';
import { vmeApi } from '../../services/vmeApi';

export default function VmeCommandCenter({ onNavigate, onSelectMailbox }) {
  const [summary, setSummary] = useState(null);
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [filterType, setFilterType] = useState('ALL');

  useEffect(() => {
    vmeApi.getOverviewSummary().then(setSummary);
    vmeApi.getEventLogs().then(setEvents);
  }, []);

  if (!summary) return <div style={{ color: '#64748b', fontFamily: "'JetBrains Mono', monospace" }}>Loading VME Command Center...</div>;

  const filteredEvents = events.filter(e => {
    if (filterType === 'ALL') return true;
    if (filterType === 'RESCUED') return e.eventType === 'MESSAGE_MOVED_TO_INBOX';
    if (filterType === 'ERRORS') return e.eventType === 'SMTP_ERROR' || e.eventType === 'IMAP_ERROR';
    if (filterType === 'SHIFTS') return e.eventType === 'SHIFT_SWAPPED';
    return true;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* HEADER TITLE */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: '20px', fontWeight: '700', color: '#f8fafc', margin: 0 }}>VME Command Center</h1>
          <p style={{ fontSize: '13px', color: '#64748b', margin: '4px 0 0' }}>Real-time operational visibility across email infrastructure</p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 14px', borderRadius: '6px', backgroundColor: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)', color: '#10b981', fontSize: '12px', fontWeight: '600', cursor: 'pointer' }}>
            <Zap size={14} /> Trigger Spam Rescue Now
          </button>
          <button style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 14px', borderRadius: '6px', backgroundColor: '#1e293b', border: '1px solid #334155', color: '#f8fafc', fontSize: '12px', fontWeight: '600', cursor: 'pointer' }}>
            <RefreshCw size={14} /> Rotate Shift
          </button>
        </div>
      </div>

      {/* KPI RIBBON (5 CARDS) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '14px' }}>
        {/* Card 1: Active Mailboxes */}
        <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', padding: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#64748b', fontSize: '11px', fontWeight: '600', textTransform: 'uppercase' }}>
            <span>ACTIVE MAILBOXES</span>
            <Mail size={14} color="#38bdf8" />
          </div>
          <div style={{ fontSize: '24px', fontWeight: '700', color: '#f8fafc', marginTop: '8px', fontFamily: "'JetBrains Mono', monospace" }}>
            {summary.activeMailboxes} <span style={{ fontSize: '14px', color: '#64748b' }}>/ {summary.totalMailboxes}</span>
          </div>
          <div style={{ fontSize: '11px', color: '#10b981', marginTop: '6px', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10b981' }} />
            40 Permanent Anchor 24/7
          </div>
        </div>

        {/* Card 2: Delivery Volume */}
        <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', padding: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#64748b', fontSize: '11px', fontWeight: '600', textTransform: 'uppercase' }}>
            <span>24H DELIVERY VOLUME</span>
            <Send size={14} color="#10b981" />
          </div>
          <div style={{ fontSize: '24px', fontWeight: '700', color: '#f8fafc', marginTop: '8px', fontFamily: "'JetBrains Mono', monospace" }}>
            14,280
          </div>
          <div style={{ fontSize: '11px', color: '#10b981', marginTop: '6px' }}>
            99.4% Delivery Success Rate
          </div>
        </div>

        {/* Card 3: Spam Rescue Rate */}
        <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', padding: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#64748b', fontSize: '11px', fontWeight: '600', textTransform: 'uppercase' }}>
            <span>SPAM RESCUE RATE</span>
            <ShieldCheck size={14} color="#f59e0b" />
          </div>
          <div style={{ fontSize: '24px', fontWeight: '700', color: '#f8fafc', marginTop: '8px', fontFamily: "'JetBrains Mono', monospace" }}>
            142 <span style={{ fontSize: '13px', color: '#10b981' }}>(100%)</span>
          </div>
          <div style={{ fontSize: '11px', color: '#f59e0b', marginTop: '6px' }}>
            Moved to Inbox with Star
          </div>
        </div>

        {/* Card 4: Bounce & Error Rate */}
        <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', padding: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#64748b', fontSize: '11px', fontWeight: '600', textTransform: 'uppercase' }}>
            <span>BOUNCE & ERROR RATE</span>
            <AlertTriangle size={14} color="#f43f5e" />
          </div>
          <div style={{ fontSize: '24px', fontWeight: '700', color: '#f8fafc', marginTop: '8px', fontFamily: "'JetBrains Mono', monospace" }}>
            0.4%
          </div>
          <div style={{ fontSize: '11px', color: '#f43f5e', marginTop: '6px' }}>
            6 Bounces | 2 Auth Errors
          </div>
        </div>

        {/* Card 5: Active Shift */}
        <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', padding: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#64748b', fontSize: '11px', fontWeight: '600', textTransform: 'uppercase' }}>
            <span>ACTIVE SHIFT EXECUTION</span>
            <Flame size={14} color="#38bdf8" />
          </div>
          <div style={{ fontSize: '24px', fontWeight: '700', color: '#38bdf8', marginTop: '8px', fontFamily: "'JetBrains Mono', monospace" }}>
            SHIFT 2
          </div>
          <div style={{ fontSize: '11px', color: '#64748b', marginTop: '6px' }}>
            60 Mailboxes Engaged (08:00 - 16:00)
          </div>
        </div>
      </div>

      {/* MAIN OPERATIONAL GRID (70% Live EventLog Stream | 30% Shift & Infrastructure Gauges) */}
      <div style={{ display: 'grid', gridTemplateColumns: '7fr 3fr', gap: '20px' }}>
        {/* LEFT: Live Event Stream (EventLog Source of Truth) */}
        <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', padding: '20px', display: 'flex', flexDirection: 'column' }}>
          {/* Stream Header & Filters */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', borderBottom: '1px solid #1e293b', paddingBottom: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Activity size={16} color="#38bdf8" />
              <span style={{ fontSize: '14px', fontWeight: '600', color: '#f8fafc' }}>Live Event Stream (`EventLog`)</span>
              <span style={{ fontSize: '10px', fontFamily: "'JetBrains Mono', monospace", backgroundColor: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)', color: '#10b981', padding: '2px 6px', borderRadius: '4px' }}>
                LIVE STREAM
              </span>
            </div>

            {/* Filter Buttons */}
            <div style={{ display: 'flex', gap: '6px' }}>
              {['ALL', 'RESCUED', 'ERRORS', 'SHIFTS'].map(f => (
                <button
                  key={f}
                  onClick={() => setFilterType(f)}
                  style={{
                    padding: '4px 10px',
                    borderRadius: '4px',
                    border: '1px solid',
                    borderColor: filterType === f ? '#38bdf8' : '#1e293b',
                    backgroundColor: filterType === f ? 'rgba(56, 189, 248, 0.1)' : '#020617',
                    color: filterType === f ? '#38bdf8' : '#64748b',
                    fontSize: '11px',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Event Stream List */}
          <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '420px' }}>
            {filteredEvents.map(evt => {
              const isRescue = evt.eventType === 'MESSAGE_MOVED_TO_INBOX';
              const isError = evt.eventType === 'SMTP_ERROR' || evt.eventType === 'IMAP_ERROR';
              const isShift = evt.eventType === 'SHIFT_SWAPPED';

              let badgeBg = 'rgba(56, 189, 248, 0.1)';
              let badgeBorder = 'rgba(56, 189, 248, 0.2)';
              let badgeColor = '#38bdf8';

              if (isRescue) {
                badgeBg = 'rgba(16, 185, 129, 0.1)';
                badgeBorder = 'rgba(16, 185, 129, 0.2)';
                badgeColor = '#10b981';
              } else if (isError) {
                badgeBg = 'rgba(244, 63, 94, 0.1)';
                badgeBorder = 'rgba(244, 63, 94, 0.2)';
                badgeColor = '#f43f5e';
              } else if (isShift) {
                badgeBg = 'rgba(245, 158, 11, 0.1)';
                badgeBorder = 'rgba(245, 158, 11, 0.2)';
                badgeColor = '#f59e0b';
              }

              return (
                <div
                  key={evt.id}
                  onClick={() => setSelectedEvent(evt)}
                  style={{
                    backgroundColor: '#020617',
                    border: '1px solid #1e293b',
                    borderRadius: '6px',
                    padding: '12px 14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    transition: 'border-color 0.15s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{
                      fontSize: '10px',
                      fontFamily: "'JetBrains Mono', monospace",
                      fontWeight: '700',
                      padding: '3px 8px',
                      borderRadius: '4px',
                      backgroundColor: badgeBg,
                      border: `1px solid ${badgeBorder}`,
                      color: badgeColor
                    }}>
                      {evt.eventType}
                    </span>
                    <div>
                      <div style={{ fontSize: '13px', color: '#f8fafc', fontWeight: '500' }}>{evt.message}</div>
                      <div style={{ fontSize: '11px', color: '#64748b', marginTop: '2px', fontFamily: "'JetBrains Mono', monospace" }}>
                        Mailbox: {evt.mailboxEmail || 'System'}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', color: '#64748b', fontFamily: "'JetBrains Mono', monospace" }}>
                    <span>{new Date(evt.createdAt).toLocaleTimeString()}</span>
                    <ArrowUpRight size={14} color="#64748b" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT: Shift Rotation & Subsystem Health Gauge */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Shift Rotation Control Box */}
          <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', padding: '16px' }}>
            <div style={{ fontSize: '12px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', marginBottom: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span>SHIFT ROTATION ENGINE</span>
              <Flame size={14} color="#38bdf8" />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ padding: '10px', borderRadius: '6px', backgroundColor: 'rgba(56, 189, 248, 0.1)', border: '1px solid rgba(56, 189, 248, 0.3)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '12px', fontWeight: '700', color: '#38bdf8' }}>SHIFT 2 (ACTIVE)</div>
                  <div style={{ fontSize: '10px', color: '#94a3b8' }}>08:00 - 16:00 UTC | 20 Domain Mailboxes</div>
                </div>
                <span style={{ fontSize: '10px', color: '#10b981', fontWeight: '700' }}>RUNNING</span>
              </div>

              <div style={{ padding: '10px', borderRadius: '6px', backgroundColor: '#020617', border: '1px solid #1e293b', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '12px', fontWeight: '600', color: '#94a3b8' }}>SHIFT 3 (STANDBY)</div>
                  <div style={{ fontSize: '10px', color: '#64748b' }}>16:00 - 24:00 UTC | 20 Domain Mailboxes</div>
                </div>
                <span style={{ fontSize: '10px', color: '#64748b' }}>WAITING</span>
              </div>

              <div style={{ padding: '10px', borderRadius: '6px', backgroundColor: '#020617', border: '1px solid #1e293b', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '12px', fontWeight: '600', color: '#94a3b8' }}>PERMANENT SEEDS</div>
                  <div style={{ fontSize: '10px', color: '#64748b' }}>24/7 Anchor Pool | 40 Mailboxes</div>
                </div>
                <span style={{ fontSize: '10px', color: '#10b981', fontWeight: '700' }}>24/7 ACTIVE</span>
              </div>
            </div>
          </div>

          {/* Subsystem Health Gauges */}
          <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', padding: '16px' }}>
            <div style={{ fontSize: '12px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', marginBottom: '12px' }}>
              SUBSYSTEM RELIABILITY
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '12px', fontFamily: "'JetBrains Mono', monospace" }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span style={{ color: '#94a3b8' }}>SMTP Pipeline</span>
                  <span style={{ color: '#10b981', fontWeight: '600' }}>99.4%</span>
                </div>
                <div style={{ height: '4px', backgroundColor: '#1e293b', borderRadius: '2px', overflow: 'hidden' }}>
                  <div style={{ width: '99.4%', height: '100%', backgroundColor: '#10b981' }} />
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span style={{ color: '#94a3b8' }}>IMAP Listener</span>
                  <span style={{ color: '#10b981', fontWeight: '600' }}>98.9%</span>
                </div>
                <div style={{ height: '4px', backgroundColor: '#1e293b', borderRadius: '2px', overflow: 'hidden' }}>
                  <div style={{ width: '98.9%', height: '100%', backgroundColor: '#10b981' }} />
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span style={{ color: '#94a3b8' }}>EventLog Persistence</span>
                  <span style={{ color: '#10b981', fontWeight: '600' }}>100.0%</span>
                </div>
                <div style={{ height: '4px', backgroundColor: '#1e293b', borderRadius: '2px', overflow: 'hidden' }}>
                  <div style={{ width: '100%', height: '100%', backgroundColor: '#10b981' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* METADATA INSPECTOR DRAWER */}
      {selectedEvent && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(2,6,23,0.7)', zIndex: 100, display: 'flex', justifyContent: 'flex-end' }}>
          <div style={{ width: '500px', backgroundColor: '#0f172a', borderLeft: '1px solid #1e293b', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: '16px', fontWeight: '700', color: '#f8fafc' }}>Event Payload Inspector</div>
              <button onClick={() => setSelectedEvent(null)} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '18px' }}>✕</button>
            </div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>Event ID: {selectedEvent.id} | {selectedEvent.eventType}</div>
            <div style={{ flex: 1, backgroundColor: '#020617', border: '1px solid #1e293b', borderRadius: '6px', padding: '16px', overflowY: 'auto' }}>
              <pre style={{ margin: 0, fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', color: '#38bdf8' }}>
                {JSON.stringify(selectedEvent.metadata || selectedEvent, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
