import React, { useState, useEffect } from 'react';
import { MessageSquare, ArrowRight, CheckCircle2 } from 'lucide-react';
import { vmeApi } from '../../services/vmeApi';

const pipelineSteps = [
  { name: 'RECEIVED', sub: '0.2ms' },
  { name: 'DEDUPED', sub: '1.4ms' },
  { name: 'CLASSIFIED', sub: '8.1ms' },
  { name: 'THREAD RESOLVED', sub: '3.0ms' },
  { name: 'PROCESSED', sub: '12.0ms' },
  { name: 'EVENT EMITTED', sub: '0.8ms' },
  { name: 'METRIC AGGREGATED', sub: '0.5ms' },
];

export default function VmeMessages() {
  const [messages, setMessages] = useState([]);
  const [selectedMsg, setSelectedMsg] = useState(null);

  useEffect(() => {
    vmeApi.getMessages().then(msgs => {
      setMessages(msgs);
      if (msgs.length > 0) setSelectedMsg(msgs[0]);
    });
  }, []);

  return (
    <>
      <div className="vme-page-header">
        <div>
          <h1 className="vme-page-title">Message Operations &amp; Execution Pipeline</h1>
          <p className="vme-page-subtitle">Trace message processing state across the 7-step backend engine</p>
        </div>
      </div>

      {/* 7-Step Pipeline Visualizer */}
      {selectedMsg && (
        <div className="vme-pipeline">
          {pipelineSteps.map((step, idx) => (
            <React.Fragment key={idx}>
              <div className="vme-pipeline-step">
                <div className="vme-pipeline-node healthy">
                  {idx + 1}
                </div>
                <div className="vme-pipeline-label">{step.name}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: 'var(--status-healthy)' }}>{step.sub}</div>
              </div>
              {idx < pipelineSteps.length - 1 && (
                <div className="vme-pipeline-connector" />
              )}
            </React.Fragment>
          ))}
          <div style={{ marginLeft: 'auto', flexShrink: 0, alignSelf: 'flex-end', paddingBottom: 18 }}>
            <span className="vme-badge healthy" style={{ fontSize: 9 }}>
              <span className="vme-badge-dot" />
              26.0ms total
            </span>
          </div>
        </div>
      )}

      {/* Messages Table */}
      <div className="vme-table-container">
        <div className="vme-table-header">
          <div className="vme-table-title">
            <MessageSquare size={14} color="var(--text-muted)" />
            Message DataStream
          </div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)' }}>
            {messages.length} messages
          </span>
        </div>
        <table className="vme-table">
          <thead>
            <tr>
              <th>Status</th>
              <th>Message ID</th>
              <th>Dir</th>
              <th>From</th>
              <th>To</th>
              <th>Subject</th>
              <th>Folder</th>
              <th>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {messages.map(msg => (
              <tr
                key={msg.id}
                className="clickable"
                onClick={() => setSelectedMsg(msg)}
                style={{ background: selectedMsg?.id === msg.id ? 'rgba(14,165,233,0.05)' : undefined }}
              >
                <td>
                  <span className={`vme-badge ${msg.isSpamRescued ? 'healthy' : 'active'}`}>
                    <span className="vme-badge-dot" />
                    {msg.status}
                  </span>
                </td>
                <td className="mono" style={{ fontSize: 10.5 }}>{msg.providerMsgId || msg.id}</td>
                <td>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, fontWeight: 700,
                    color: msg.direction === 'SENT' ? 'var(--status-active)' : 'var(--status-healthy)' }}>
                    {msg.direction}
                  </span>
                </td>
                <td className="text-primary">{msg.fromEmail}</td>
                <td style={{ color: 'var(--text-secondary)' }}>{msg.toEmail}</td>
                <td className="text-primary">{msg.subject}</td>
                <td>
                  <span className={`vme-badge ${msg.folder === 'SPAM' ? 'warning' : 'healthy'}`} style={{ fontSize: 9 }}>
                    {msg.folder}
                  </span>
                </td>
                <td className="mono" style={{ fontSize: 10.5 }}>{new Date(msg.createdAt).toLocaleTimeString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
