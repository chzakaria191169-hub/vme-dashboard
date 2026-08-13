import React, { useState, useEffect } from 'react';
import { Activity, Search, Filter, ArrowUpRight, Code, Terminal, Zap } from 'lucide-react';
import { vmeApi } from '../../services/vmeApi';

export default function VmeEventCenter() {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    vmeApi.getEventLogs().then(setEvents);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Title */}
      <div>
        <h1 style={{ fontSize: '20px', fontWeight: '700', color: '#f8fafc', margin: 0 }}>Event Center & `EventLog` Auditing</h1>
        <p style={{ fontSize: '13px', color: '#64748b', margin: '4px 0 0' }}>The ultimate chronological event stream and JSON metadata inspector</p>
      </div>

      {/* Filter Bar */}
      <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', padding: '14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: '#020617', border: '1px solid #1e293b', borderRadius: '6px', padding: '6px 12px', width: '320px' }}>
          <Search size={14} color="#64748b" />
          <input
            type="text"
            placeholder="Search event type, message, or mailbox..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ background: 'none', border: 'none', color: '#f8fafc', outline: 'none', fontSize: '12px', width: '100%' }}
          />
        </div>
        <div style={{ fontSize: '12px', color: '#10b981', fontFamily: "'JetBrains Mono', monospace" }}>
          ● WebSocket Live Subscription Active
        </div>
      </div>

      {/* Event Stream List */}
      <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {events.map(evt => (
          <div
            key={evt.id}
            onClick={() => setSelectedEvent(evt)}
            style={{
              backgroundColor: '#020617',
              border: '1px solid #1e293b',
              borderRadius: '6px',
              padding: '14px 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: 'pointer'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <span style={{ fontSize: '11px', fontWeight: '700', fontFamily: "'JetBrains Mono', monospace", padding: '3px 8px', borderRadius: '4px', backgroundColor: 'rgba(56, 189, 248, 0.1)', color: '#38bdf8', border: '1px solid rgba(56, 189, 248, 0.2)' }}>
                {evt.eventType}
              </span>
              <div>
                <div style={{ fontSize: '13px', color: '#f8fafc', fontWeight: '500' }}>{evt.message}</div>
                <div style={{ fontSize: '11px', color: '#64748b', fontFamily: "'JetBrains Mono', monospace", marginTop: '2px' }}>
                  Target: {evt.mailboxEmail || 'System Core'}
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '11px', color: '#64748b', fontFamily: "'JetBrains Mono', monospace" }}>
              <span>{new Date(evt.createdAt).toLocaleTimeString()}</span>
              <Code size={14} color="#38bdf8" />
            </div>
          </div>
        ))}
      </div>

      {/* JSON Viewer Drawer */}
      {selectedEvent && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(2,6,23,0.7)', zIndex: 100, display: 'flex', justifyContent: 'flex-end' }}>
          <div style={{ width: '540px', backgroundColor: '#0f172a', borderLeft: '1px solid #1e293b', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: '16px', fontWeight: '700', color: '#f8fafc' }}>Event Payload JSON Inspector</div>
              <button onClick={() => setSelectedEvent(null)} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '20px' }}>✕</button>
            </div>
            <div style={{ flex: 1, backgroundColor: '#020617', border: '1px solid #1e293b', borderRadius: '6px', padding: '16px', overflowY: 'auto' }}>
              <pre style={{ margin: 0, fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', color: '#38bdf8' }}>
                {JSON.stringify(selectedEvent, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
