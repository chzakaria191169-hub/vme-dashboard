import React, { useState, useEffect } from 'react';
import { ShieldCheck, Server, Activity, Database, Cpu, Radio } from 'lucide-react';
import { vmeApi } from '../../services/vmeApi';

function statusClass(s) {
  if (!s) return 'neutral';
  const u = s.toUpperCase();
  if (u === 'HEALTHY' || u === 'RUNNING' || u === 'UP') return 'healthy';
  if (u === 'DEGRADED') return 'warning';
  if (u === 'DOWN' || u === 'ERROR') return 'error';
  return 'active';
}

const layerIcons = {
  Database: <Database size={15} color="var(--text-muted)" />,
  Mail: <Server size={15} color="var(--text-muted)" />,
  Automation: <Cpu size={15} color="var(--text-muted)" />,
  AI: <Activity size={15} color="var(--text-muted)" />,
  Network: <Radio size={15} color="var(--text-muted)" />,
};

export default function VmeSystemHealth() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    vmeApi.getSystemHealth().then(setServices);
  }, []);

  return (
    <>
      <div className="vme-page-header">
        <div>
          <h1 className="vme-page-title">System Infrastructure &amp; Services Health</h1>
          <p className="vme-page-subtitle">Real-time status of databases, mail containers, automation, and AI services</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <ShieldCheck size={15} color="var(--status-healthy)" />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--status-healthy)' }}>
            {services.filter(s => s.status?.toLowerCase() === 'healthy').length}/{services.length} SYSTEMS HEALTHY
          </span>
        </div>
      </div>

      <div className="vme-table-container">
        <div className="vme-table-header">
          <div className="vme-table-title">
            <ShieldCheck size={14} color="var(--text-muted)" />
            Services Health Matrix
          </div>
          <span className="vme-live"><span className="vme-live-dot" />LIVE</span>
        </div>

        <table className="vme-table">
          <thead>
            <tr>
              <th>Status</th>
              <th>Subsystem Name</th>
              <th>Layer</th>
              <th>Endpoint Host</th>
              <th>Latency</th>
              <th>Last Verified</th>
            </tr>
          </thead>
          <tbody>
            {services.map((s, i) => (
              <tr key={i}>
                <td>
                  <span className={`vme-badge ${statusClass(s.status)}`}>
                    <span className="vme-badge-dot" />
                    {s.status}
                  </span>
                </td>
                <td className="text-primary">{s.name}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    {layerIcons[s.layer] || <Server size={15} color="var(--text-muted)" />}
                    <span style={{ color: 'var(--text-secondary)', fontSize: 12 }}>{s.layer}</span>
                  </div>
                </td>
                <td className="mono text-active">{s.endpoint}</td>
                <td className="mono" style={{ color: 'var(--status-healthy)' }}>{s.latencyMs}ms</td>
                <td className="mono">{s.lastCheck}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
