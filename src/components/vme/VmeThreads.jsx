import React from 'react';
import { GitBranch, MessageSquare, Bot } from 'lucide-react';

export default function VmeThreads() {
  const threads = [
    { id: 'th-3829', mailbox: 'amelia@voxora.work', participants: 'contact@clientcompany.com', count: 3, lastActive: '2m ago', aiStatus: 'AI REPLIED' },
    { id: 'th-3830', mailbox: 'support@voxora.agency', participants: 'seed05@outlook.com', count: 2, lastActive: '15m ago', aiStatus: 'AI REPLIED' }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h1 style={{ fontSize: '20px', fontWeight: '700', color: '#f8fafc', margin: 0 }}>Thread Operations & AI Conversation Context</h1>
        <p style={{ fontSize: '13px', color: '#64748b', margin: '4px 0 0' }}>Grouped email conversations and automated Groq Llama 3.3 70B AI responses</p>
      </div>

      <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px' }}>
          <thead>
            <tr style={{ backgroundColor: '#020617', borderBottom: '1px solid #1e293b', color: '#64748b', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace" }}>
              <th style={{ padding: '12px 16px' }}>Thread ID</th>
              <th style={{ padding: '12px 16px' }}>Mailbox</th>
              <th style={{ padding: '12px 16px' }}>Participants</th>
              <th style={{ padding: '12px 16px' }}>Messages</th>
              <th style={{ padding: '12px 16px' }}>Last Activity</th>
              <th style={{ padding: '12px 16px' }}>AI Reply Status</th>
            </tr>
          </thead>
          <tbody>
            {threads.map((t, i) => (
              <tr key={i} style={{ borderBottom: '1px solid #1e293b' }}>
                <td style={{ padding: '14px 16px', fontWeight: '700', color: '#38bdf8', fontFamily: "'JetBrains Mono', monospace" }}>{t.id}</td>
                <td style={{ padding: '14px 16px', color: '#f8fafc' }}>{t.mailbox}</td>
                <td style={{ padding: '14px 16px', color: '#94a3b8' }}>{t.participants}</td>
                <td style={{ padding: '14px 16px', fontFamily: "'JetBrains Mono', monospace" }}>{t.count} msgs</td>
                <td style={{ padding: '14px 16px', color: '#64748b', fontFamily: "'JetBrains Mono', monospace" }}>{t.lastActive}</td>
                <td style={{ padding: '14px 16px' }}>
                  <span style={{ fontSize: '10px', fontWeight: '700', fontFamily: "'JetBrains Mono', monospace", padding: '2px 8px', borderRadius: '4px', backgroundColor: 'rgba(16, 185, 129, 0.1)', color: '#10b981', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                    🤖 {t.aiStatus}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
