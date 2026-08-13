import React, { useState, useEffect } from 'react';
import { Activity, Search, Code, X } from 'lucide-react';
import { vmeApi } from '../../services/vmeApi';

function evtClass(type) {
  if (!type) return 'active';
  if (type === 'MESSAGE_MOVED_TO_INBOX') return 'healthy';
  if (type === 'SMTP_ERROR' || type === 'IMAP_ERROR' || type === 'BOUNCE_DETECTED') return 'error';
  if (type === 'SHIFT_SWAPPED') return 'warning';
  return 'active';
}

export default function VmeEventCenter() {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    vmeApi.getEventLogs().then(setEvents);
  }, []);

  const filtered = search
    ? events.filter(e =>
        e.eventType?.toLowerCase().includes(search.toLowerCase()) ||
        e.message?.toLowerCase().includes(search.toLowerCase()) ||
        e.mailboxEmail?.toLowerCase().includes(search.toLowerCase()))
    : events;

  return (
    <>
      <div className="vme-page-header">
        <div>
          <h1 className="vme-page-title">Event Center &amp; EventLog Auditing</h1>
          <p className="vme-page-subtitle">The ultimate chronological event stream and JSON metadata inspector</p>
        </div>
        <span className="vme-live"><span className="vme-live-dot" />WebSocket Active</span>
      </div>

      {/* Filter Bar */}
      <div className="vme-filter-bar">
        <div className="vme-input-wrap" style={{ width: 340 }}>
          <Search size={13} color="var(--text-muted)" />
          <input
            type="text"
            placeholder="Search event type, message, or mailbox..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="vme-input"
          />
        </div>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--text-muted)' }}>
          {filtered.length} events
        </span>
      </div>

      {/* Event Stream */}
      <div className="vme-table-container">
        <div className="vme-table-header">
          <div className="vme-table-title">
            <Activity size={14} color="var(--status-active)" />
            Live Event Stream
          </div>
          <span className="vme-live"><span className="vme-live-dot" />LIVE</span>
        </div>
        <div style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 6 }}>
          {filtered.map(evt => (
            <div key={evt.id} className="vme-event-row" onClick={() => setSelectedEvent(evt)}>
              <span className={`vme-badge ${evtClass(evt.eventType)}`}>
                <span className="vme-badge-dot" />
                {evt.eventType}
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12.5, color: 'var(--text-primary)', fontWeight: 500 }} className="truncate">
                  {evt.message}
                </div>
                <div style={{ fontSize: 10.5, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginTop: 2 }}>
                  {evt.mailboxEmail || 'System Core'}
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--text-muted)' }}>
                  {new Date(evt.createdAt).toLocaleTimeString()}
                </span>
                <Code size={13} color="var(--status-active)" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* JSON Inspector Drawer */}
      {selectedEvent && (
        <>
          <div className="vme-drawer-backdrop" onClick={() => setSelectedEvent(null)} />
          <div className="vme-drawer">
            <div className="vme-drawer-header">
              <div>
                <div className="vme-drawer-title">Event Payload JSON Inspector</div>
                <div style={{ fontSize: 10.5, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginTop: 4 }}>
                  {selectedEvent.id} · <span className={`vme-badge ${evtClass(selectedEvent.eventType)}`} style={{ fontSize: 9, verticalAlign: 'middle' }}>{selectedEvent.eventType}</span>
                </div>
              </div>
              <button className="vme-drawer-close" onClick={() => setSelectedEvent(null)}>
                <X size={15} />
              </button>
            </div>
            <div className="vme-drawer-body">
              <div className="vme-code-block">
                <pre style={{ margin: 0 }}>{JSON.stringify(selectedEvent, null, 2)}</pre>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
