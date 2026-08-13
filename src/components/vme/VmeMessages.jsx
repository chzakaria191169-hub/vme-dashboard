import React, { useState, useEffect } from 'react';
import { MessageSquare, ArrowRight, CheckCircle2, ShieldCheck, Filter } from 'lucide-react';
import { vmeApi } from '../../services/vmeApi';

export default function VmeMessages() {
  const [messages, setMessages] = useState([]);
  const [selectedMsg, setSelectedMsg] = useState(null);

  useEffect(() => {
    vmeApi.getMessages().then(msgs => {
      setMessages(msgs);
      if (msgs.length > 0) setSelectedMsg(msgs[0]);
    });
  }, []);

  const pipelineSteps = [
    { name: '1. RECEIVED / QUEUED', status: 'PASS', time: '0.2ms' },
    { name: '2. DEDUPLICATED', status: 'PASS', time: '1.4ms' },
    { name: '3. CLASSIFIED', status: 'PASS', time: '8.1ms' },
    { name: '4. THREAD RESOLVED', status: 'PASS', time: '3.0ms' },
    { name: '5. PROCESSED', status: 'PASS', time: '12.0ms' },
    { name: '6. EVENT EMITTED', status: 'PASS', time: '0.8ms' },
    { name: '7. METRIC AGGREGATED', status: 'PASS', time: '0.5ms' }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Title */}
      <div>
        <h1 style={{ fontSize: '20px', fontWeight: '700', color: '#f8fafc', margin: 0 }}>Message Operations & Execution Pipeline</h1>
        <p style={{ fontSize: '13px', color: '#64748b', margin: '4px 0 0' }}>Trace message processing state across the 7-step backend engine</p>
      </div>

      {/* 7-STEP PIPELINE EXECUTION VISUALIZER */}
      {selectedMsg && (
        <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', padding: '20px' }}>
          <div style={{ fontSize: '12px', fontWeight: '700', color: '#38bdf8', textTransform: 'uppercase', marginBottom: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span>Backend Processing Pipeline Execution Path</span>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", color: '#10b981' }}>Total Latency: 26.0ms</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px' }}>
            {pipelineSteps.map((step, idx) => (
              <div key={idx} style={{ backgroundColor: '#020617', border: '1px solid rgba(16, 185, 129, 0.3)', borderRadius: '6px', padding: '10px 8px', textAlign: 'center' }}>
                <div style={{ fontSize: '9px', fontWeight: '700', color: '#10b981', fontFamily: "'JetBrains Mono', monospace" }}>{step.status}</div>
                <div style={{ fontSize: '10px', fontWeight: '600', color: '#f8fafc', margin: '4px 0' }}>{step.name}</div>
                <div style={{ fontSize: '9px', color: '#64748b', fontFamily: "'JetBrains Mono', monospace" }}>{step.time}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MESSAGES TABLE */}
      <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px' }}>
          <thead>
            <tr style={{ backgroundColor: '#020617', borderBottom: '1px solid #1e293b', color: '#64748b', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace" }}>
              <th style={{ padding: '12px 16px' }}>Status</th>
              <th style={{ padding: '12px 16px' }}>Message ID</th>
              <th style={{ padding: '12px 16px' }}>Direction</th>
              <th style={{ padding: '12px 16px' }}>From</th>
              <th style={{ padding: '12px 16px' }}>To</th>
              <th style={{ padding: '12px 16px' }}>Subject</th>
              <th style={{ padding: '12px 16px' }}>Folder</th>
              <th style={{ padding: '12px 16px' }}>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {messages.map(msg => (
              <tr
                key={msg.id}
                onClick={() => setSelectedMsg(msg)}
                style={{
                  borderBottom: '1px solid #1e293b',
                  cursor: 'pointer',
                  backgroundColor: selectedMsg?.id === msg.id ? 'rgba(56, 189, 248, 0.05)' : 'transparent'
                }}
              >
                <td style={{ padding: '14px 16px' }}>
                  <span style={{ fontSize: '10px', fontWeight: '700', fontFamily: "'JetBrains Mono', monospace", padding: '2px 8px', borderRadius: '4px', backgroundColor: msg.isSpamRescued ? 'rgba(16, 185, 129, 0.1)' : 'rgba(56, 189, 248, 0.1)', color: msg.isSpamRescued ? '#10b981' : '#38bdf8', border: `1px solid ${msg.isSpamRescued ? 'rgba(16, 185, 129, 0.2)' : 'rgba(56, 189, 248, 0.2)'}` }}>
                    {msg.status}
                  </span>
                </td>
                <td style={{ padding: '14px 16px', fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#94a3b8' }}>
                  {msg.providerMsgId || msg.id}
                </td>
                <td style={{ padding: '14px 16px', fontSize: '11px', fontWeight: '600', color: msg.direction === 'SENT' ? '#38bdf8' : '#10b981' }}>
                  {msg.direction}
                </td>
                <td style={{ padding: '14px 16px', color: '#f8fafc' }}>{msg.fromEmail}</td>
                <td style={{ padding: '14px 16px', color: '#94a3b8' }}>{msg.toEmail}</td>
                <td style={{ padding: '14px 16px', color: '#f8fafc', fontWeight: '500' }}>{msg.subject}</td>
                <td style={{ padding: '14px 16px', fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: msg.folder === 'SPAM' ? '#f59e0b' : '#10b981' }}>
                  {msg.folder}
                </td>
                <td style={{ padding: '14px 16px', fontSize: '11px', color: '#64748b', fontFamily: "'JetBrains Mono', monospace" }}>
                  {new Date(msg.createdAt).toLocaleTimeString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
