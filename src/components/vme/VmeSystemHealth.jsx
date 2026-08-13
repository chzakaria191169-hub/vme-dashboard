import React, { useState, useEffect } from 'react';
import { ShieldCheck, Server, Activity, Database, Cpu, Radio } from 'lucide-react';
import { vmeApi } from '../../services/vmeApi';

export default function VmeSystemHealth() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    vmeApi.getSystemHealth().then(setServices);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Title */}
      <div>
        <h1 style={{ fontSize: '20px', fontWeight: '700', color: '#f8fafc', margin: 0 }}>System Infrastructure & Services Health</h1>
        <p style={{ fontSize: '13px', color: '#64748b', margin: '4px 0 0' }}>Real-time status of underlying databases, mail containers, proxies, and AI services</p>
      </div>

      {/* SERVICES TABLE */}
      <div style={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px' }}>
          <thead>
            <tr style={{ backgroundColor: '#020617', borderBottom: '1px solid #1e293b', color: '#64748b', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', fontFamily: "'JetBrains Mono', monospace" }}>
              <th style={{ padding: '12px 16px' }}>Status</th>
              <th style={{ padding: '12px 16px' }}>Subsystem Name</th>
              <th style={{ padding: '12px 16px' }}>Layer</th>
              <th style={{ padding: '12px 16px' }}>Endpoint Host</th>
              <th style={{ padding: '12px 16px' }}>Latency</th>
              <th style={{ padding: '12px 16px' }}>Last Verified</th>
            </tr>
          </thead>
          <tbody>
            {services.map((s, i) => (
              <tr key={i} style={{ borderBottom: '1px solid #1e293b' }}>
                <td style={{ padding: '14px 16px' }}>
                  <span style={{ fontSize: '10px', fontWeight: '700', fontFamily: "'JetBrains Mono', monospace", padding: '2px 8px', borderRadius: '4px', backgroundColor: 'rgba(16, 185, 129, 0.1)', color: '#10b981', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                    ● {s.status}
                  </span>
                </td>
                <td style={{ padding: '14px 16px', fontWeight: '600', color: '#f8fafc' }}>{s.name}</td>
                <td style={{ padding: '14px 16px', color: '#94a3b8' }}>{s.layer}</td>
                <td style={{ padding: '14px 16px', fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: '#38bdf8' }}>{s.endpoint}</td>
                <td style={{ padding: '14px 16px', fontFamily: "'JetBrains Mono', monospace", color: '#10b981' }}>{s.latencyMs}ms</td>
                <td style={{ padding: '14px 16px', fontSize: '11px', color: '#64748b', fontFamily: "'JetBrains Mono', monospace" }}>{s.lastCheck}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
