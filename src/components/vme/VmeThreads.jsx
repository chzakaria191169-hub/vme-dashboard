import React from 'react';
import { GitBranch, Bot } from 'lucide-react';

const threads = [
  { id: 'th-3829', mailbox: 'amelia@voxora.work', participants: 'contact@clientcompany.com', count: 3, lastActive: '2m ago', aiStatus: 'AI REPLIED' },
  { id: 'th-3830', mailbox: 'support@voxora.agency', participants: 'seed05@outlook.com', count: 2, lastActive: '15m ago', aiStatus: 'AI REPLIED' }
];

export default function VmeThreads() {
  return (
    <>
      <div className="vme-page-header">
        <div>
          <h1 className="vme-page-title">Thread Operations &amp; AI Conversation Context</h1>
          <p className="vme-page-subtitle">Grouped email conversations with Groq Llama 3.3 70B automated responses</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Bot size={14} color="var(--status-active)" />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--status-active)' }}>AI ENGINE ACTIVE</span>
        </div>
      </div>

      <div className="vme-table-container">
        <div className="vme-table-header">
          <div className="vme-table-title">
            <GitBranch size={14} color="var(--text-muted)" />
            Active Thread Registry
          </div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)' }}>{threads.length} threads</span>
        </div>
        <table className="vme-table">
          <thead>
            <tr>
              <th>Thread ID</th>
              <th>Mailbox</th>
              <th>Participants</th>
              <th>Messages</th>
              <th>Last Activity</th>
              <th>AI Reply Status</th>
            </tr>
          </thead>
          <tbody>
            {threads.map((t, i) => (
              <tr key={i} className="clickable">
                <td className="mono" style={{ color: 'var(--status-active)', fontWeight: 700 }}>{t.id}</td>
                <td className="text-primary">{t.mailbox}</td>
                <td style={{ color: 'var(--text-secondary)' }}>{t.participants}</td>
                <td className="mono">{t.count} msgs</td>
                <td className="mono">{t.lastActive}</td>
                <td>
                  <span className="vme-badge healthy" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <Bot size={9} />
                    {t.aiStatus}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
