import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard, Building, Mail, Globe, Flame, MessageSquare, GitBranch,
  Cpu, Activity, BarChart2, Radio, Server, ShieldCheck, Settings, Search,
  Bell, ChevronDown, Clock, ShieldAlert, Terminal, Layers, RefreshCw, X
} from 'lucide-react';

export default function VmeLayout({ activeTab, onSelectTab, children }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [workspace, setWorkspace] = useState('Voxora Main Workspace');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [utcTime, setUtcTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setUtcTime(now.toUTCString().replace('GMT', 'UTC'));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navGroups = [
    {
      title: 'CORE OPERATIONS',
      items: [
        { id: 'overview', label: 'Overview', icon: LayoutDashboard },
        { id: 'workspaces', label: 'Workspaces', icon: Building }
      ]
    },
    {
      title: 'INFRASTRUCTURE MANAGEMENT',
      items: [
        { id: 'mailboxes', label: 'Mailboxes', icon: Mail, badge: '240' },
        { id: 'domains', label: 'Domains', icon: Globe, badge: '21' },
        { id: 'warmup', label: 'Warmup Engine', icon: Flame, badge: 'Shift 2' }
      ]
    },
    {
      title: 'DATA PIPELINE',
      items: [
        { id: 'messages', label: 'Messages', icon: MessageSquare },
        { id: 'threads', label: 'Threads', icon: GitBranch }
      ]
    },
    {
      title: 'OBSERVABILITY',
      items: [
        { id: 'automation', label: 'Automation / n8n', icon: Cpu, badge: '3 WF' },
        { id: 'events', label: 'Event Log', icon: Activity, badge: 'Live' },
        { id: 'metrics', label: 'Metrics', icon: BarChart2 },
        { id: 'telemetry', label: 'Telemetry', icon: Radio }
      ]
    },
    {
      title: 'SYSTEM',
      items: [
        { id: 'infrastructure', label: 'Infrastructure', icon: Server },
        { id: 'system-health', label: 'System Health', icon: ShieldCheck, badge: '98.7%' },
        { id: 'settings', label: 'Settings', icon: Settings }
      ]
    }
  ];

  return (
    <div style={{ display: 'flex', height: '100vh', width: '100vw', backgroundColor: '#020617', color: '#f8fafc', overflow: 'hidden', fontFamily: "'Inter', sans-serif" }}>
      {/* LEFT SIDEBAR */}
      <div style={{
        width: sidebarCollapsed ? '72px' : '260px',
        flexShrink: 0,
        backgroundColor: '#0f172a',
        borderRight: '1px solid #1e293b',
        display: 'flex',
        flexDirection: 'column',
        transition: 'width 0.2s ease',
        zIndex: 20
      }}>
        {/* Brand Header */}
        <div style={{ height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px', borderBottom: '1px solid #1e293b' }}>
          {!sidebarCollapsed && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '6px', backgroundColor: '#1e293b', border: '1px solid #334155', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Terminal size={18} color="#38bdf8" />
              </div>
              <div>
                <div style={{ fontSize: '14px', fontWeight: '700', letterSpacing: '0.05em', color: '#f8fafc' }}>VME CONTROL</div>
                <div style={{ fontSize: '10px', color: '#38bdf8', fontFamily: "'JetBrains Mono', monospace" }}>[PROD-VPS-01]</div>
              </div>
            </div>
          )}
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', padding: '6px', borderRadius: '4px' }}
          >
            {sidebarCollapsed ? '»' : '«'}
          </button>
        </div>

        {/* Navigation List */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '12px 8px' }}>
          {navGroups.map((group, gIdx) => (
            <div key={gIdx} style={{ marginBottom: '16px' }}>
              {!sidebarCollapsed && (
                <div style={{ fontSize: '10px', fontWeight: '700', color: '#475569', letterSpacing: '0.08em', padding: '4px 8px 6px', textTransform: 'uppercase' }}>
                  {group.title}
                </div>
              )}
              {group.items.map(item => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onSelectTab(item.id)}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '8px 10px',
                      marginBottom: '2px',
                      borderRadius: '6px',
                      border: '1px solid',
                      borderColor: isActive ? 'rgba(56, 189, 248, 0.3)' : 'transparent',
                      backgroundColor: isActive ? 'rgba(56, 189, 248, 0.1)' : 'transparent',
                      color: isActive ? '#38bdf8' : '#94a3b8',
                      cursor: 'pointer',
                      fontSize: '13px',
                      fontWeight: isActive ? '600' : '500',
                      transition: 'all 0.15s ease',
                      textAlign: 'left'
                    }}
                  >
                    <Icon size={16} color={isActive ? '#38bdf8' : '#64748b'} />
                    {!sidebarCollapsed && <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.label}</span>}
                    {!sidebarCollapsed && item.badge && (
                      <span style={{
                        fontSize: '10px',
                        fontFamily: "'JetBrains Mono', monospace",
                        padding: '1px 6px',
                        borderRadius: '4px',
                        backgroundColor: isActive ? 'rgba(56, 189, 248, 0.2)' : '#1e293b',
                        color: isActive ? '#38bdf8' : '#64748b'
                      }}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Sidebar Footer Subsystem Health */}
        {!sidebarCollapsed && (
          <div style={{ padding: '12px 16px', borderTop: '1px solid #1e293b', backgroundColor: '#020617', fontSize: '11px', color: '#64748b', fontFamily: "'JetBrains Mono', monospace" }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
              <span>SMTP HEALTH</span>
              <span style={{ color: '#10b981' }}>99.4%</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>IMAP HEALTH</span>
              <span style={{ color: '#10b981' }}>98.9%</span>
            </div>
          </div>
        )}
      </div>

      {/* RIGHT MAIN VIEWPORT */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>
        {/* TOP BAR */}
        <div style={{
          height: '64px',
          backgroundColor: '#0f172a',
          borderBottom: '1px solid #1e293b',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 24px',
          flexShrink: 0,
          zIndex: 10
        }}>
          {/* Left: Workspace Selector & Search */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '6px', backgroundColor: '#020617', border: '1px solid #1e293b', fontSize: '13px', cursor: 'pointer' }}>
              <Building size={14} color="#38bdf8" />
              <span style={{ fontWeight: '600' }}>{workspace}</span>
              <ChevronDown size={14} color="#64748b" />
            </div>

            <button
              onClick={() => setSearchOpen(true)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 14px',
                borderRadius: '6px',
                backgroundColor: '#020617',
                border: '1px solid #1e293b',
                color: '#64748b',
                fontSize: '12px',
                cursor: 'pointer'
              }}
            >
              <Search size={14} />
              <span>Search mailboxes, events, messages...</span>
              <span style={{ fontSize: '10px', fontFamily: "'JetBrains Mono', monospace", backgroundColor: '#1e293b', padding: '2px 6px', borderRadius: '4px', color: '#94a3b8' }}>Ctrl+K</span>
            </button>
          </div>

          {/* Right: Operational Controls & Status Indicators */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {/* Shift Indicator */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontFamily: "'JetBrains Mono', monospace", padding: '4px 10px', borderRadius: '4px', backgroundColor: 'rgba(56, 189, 248, 0.1)', border: '1px solid rgba(56, 189, 248, 0.2)', color: '#38bdf8' }}>
              <Clock size={12} />
              <span>SHIFT 2: ACTIVE (08:00 - 16:00 UTC)</span>
            </div>

            {/* Live System Status */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#10b981', fontWeight: '500' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981', display: 'inline-block', boxShadow: '0 0 8px #10b981' }} />
              <span>SYSTEM 98.7%</span>
            </div>

            {/* Notifications */}
            <div style={{ position: 'relative', cursor: 'pointer', padding: '6px', borderRadius: '6px', backgroundColor: '#020617', border: '1px solid #1e293b' }}>
              <Bell size={16} color="#94a3b8" />
              <span style={{ position: 'absolute', top: '4px', right: '4px', width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#f43f5e' }} />
            </div>

            {/* Account Profile */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', paddingLeft: '8px', borderLeft: '1px solid #1e293b' }}>
              <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#38bdf8', color: '#020617', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontSize: '12px' }}>
                V
              </div>
              <span style={{ fontSize: '13px', fontWeight: '600' }}>Admin</span>
            </div>
          </div>
        </div>

        {/* VIEWPORT CONTENT */}
        <div style={{ flex: 1, overflowY: 'auto', backgroundColor: '#020617', padding: '24px' }}>
          {children}
        </div>
      </div>

      {/* SEARCH COMMAND PALETTE MODAL */}
      {searchOpen && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(2, 6, 23, 0.8)', zIndex: 100, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: '100px' }}>
          <div style={{ width: '600px', backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '8px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.5)', overflow: 'hidden' }}>
            <div style={{ display: 'flex', alignItems: 'center', padding: '12px 16px', borderBottom: '1px solid #1e293b' }}>
              <Search size={18} color="#38bdf8" style={{ marginRight: '12px' }} />
              <input
                type="text"
                autoFocus
                placeholder="Type to search mailboxes, domains, messages, events..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                style={{ flex: 1, background: 'none', border: 'none', color: '#f8fafc', outline: 'none', fontSize: '14px' }}
              />
              <button onClick={() => setSearchOpen(false)} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}><X size={18} /></button>
            </div>
            <div style={{ padding: '16px', fontSize: '12px', color: '#64748b', fontFamily: "'JetBrains Mono', monospace" }}>
              Quick categories: Mailboxes (240) | Domains (21) | Messages (14.2k) | Events
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
