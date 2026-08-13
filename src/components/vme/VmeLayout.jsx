import React, { useState, useEffect, useRef } from 'react';
import {
  LayoutDashboard, Building, Mail, Globe, Flame, MessageSquare, GitBranch,
  Cpu, Activity, BarChart2, Radio, Server, ShieldCheck, Settings, Search,
  Bell, ChevronDown, Clock, Terminal, X, ChevronLeft, ChevronRight
} from 'lucide-react';

export default function VmeLayout({ activeTab, onSelectTab, children }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [workspace, setWorkspace] = useState('Voxora Main Workspace');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [utcTime, setUtcTime] = useState('');
  const shellRef = useRef(null);

  // UTC clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setUtcTime(now.toUTCString().slice(0, 25));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Ctrl+K search palette
  useEffect(() => {
    const handler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(p => !p);
      }
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  // Cursor-reactive ambient light via CSS custom properties
  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      document.documentElement.style.setProperty('--cursor-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--cursor-y', `${e.clientY}px`);
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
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
      title: 'INFRASTRUCTURE',
      items: [
        { id: 'mailboxes', label: 'Mailboxes', icon: Mail, badge: '240' },
        { id: 'domains', label: 'Domains', icon: Globe, badge: '21' },
        { id: 'warmup', label: 'Warmup Engine', icon: Flame, badge: 'S2' }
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
        { id: 'automation', label: 'Automation / n8n', icon: Cpu, badge: '3WF' },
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
    <>
      {/* ── Deep-Space Environment Layers ── */}
      <div className="vme-environment" aria-hidden="true" />
      <div className="vme-cursor-light" aria-hidden="true" />
      <div className="vme-noise" aria-hidden="true" />

      {/* ── Application Shell ── */}
      <div className="vme-shell" ref={shellRef}>

        {/* ════════════════════ SPATIAL SIDEBAR ════════════════════ */}
        <aside className={`vme-sidebar${sidebarCollapsed ? ' collapsed' : ''}`}>

          {/* Brand Header */}
          <div className="vme-brand">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, overflow: 'hidden', flex: 1, minWidth: 0 }}>
              <div className="vme-brand-logo" style={{ flexShrink: 0 }}>
                <Terminal size={17} color="#7dd3fc" />
              </div>
              {!sidebarCollapsed && (
                <div className="vme-brand-text">
                  <div className="vme-brand-name">VME CONTROL</div>
                  <div className="vme-brand-instance">[PROD-VPS-01]</div>
                </div>
              )}
            </div>
            <button
              className="vme-collapse-btn"
              onClick={() => setSidebarCollapsed(p => !p)}
              aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              style={{ flexShrink: 0 }}
            >
              {sidebarCollapsed
                ? <ChevronRight size={14} />
                : <ChevronLeft size={14} />}
            </button>
          </div>

          {/* Navigation */}
          <nav className="vme-nav" aria-label="Main navigation">
            {navGroups.map((group, gi) => (
              <div key={gi} className="vme-nav-group">
                {!sidebarCollapsed && (
                  <div className="vme-nav-group-label">{group.title}</div>
                )}
                {group.items.map(item => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      className={`vme-nav-item${isActive ? ' active' : ''}`}
                      onClick={() => onSelectTab(item.id)}
                      title={sidebarCollapsed ? item.label : undefined}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      <Icon size={15} style={{ flexShrink: 0, opacity: isActive ? 1 : 0.65 }} />
                      {!sidebarCollapsed && (
                        <>
                          <span className="vme-nav-item-label">{item.label}</span>
                          {item.badge && (
                            <span className="vme-nav-badge">{item.badge}</span>
                          )}
                        </>
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
          </nav>

          {/* Footer: Subsystem Health */}
          {!sidebarCollapsed && (
            <div className="vme-sidebar-footer">
              <div className="vme-sidebar-metric">
                <span>SMTP</span>
                <span className="vme-sidebar-metric-value">99.4%</span>
              </div>
              <div className="vme-sidebar-metric">
                <span>IMAP</span>
                <span className="vme-sidebar-metric-value">98.9%</span>
              </div>
              <div className="vme-sidebar-metric" style={{ marginTop: 6 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-dim)' }}>{utcTime}</span>
              </div>
            </div>
          )}
        </aside>

        {/* ════════════════════ RIGHT PANEL ════════════════════ */}
        <div className="vme-main">

          {/* ── Command Bridge Top Bar ── */}
          <header className="vme-topbar">
            {/* Left: Workspace + Search */}
            <div className="vme-topbar-left">
              {/* Workspace Selector */}
              <div className="vme-workspace-selector" role="button" tabIndex={0}>
                <Building size={13} color="var(--status-active)" />
                <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-primary)' }}>
                  {workspace}
                </span>
                <ChevronDown size={12} color="var(--text-muted)" />
              </div>

              {/* Global Search */}
              <button
                className="vme-search-trigger"
                onClick={() => setSearchOpen(true)}
                aria-label="Open command palette (Ctrl+K)"
              >
                <Search size={13} color="var(--text-muted)" />
                <span>Search mailboxes, events, messages...</span>
                <span className="vme-search-kbd">Ctrl+K</span>
              </button>
            </div>

            {/* Right: Operational Status Indicators */}
            <div className="vme-topbar-right">
              {/* Shift Indicator */}
              <div className="vme-indicator vme-indicator-shift">
                <Clock size={11} />
                <span>SHIFT 2 · 08:00–16:00 UTC</span>
              </div>

              {/* System Health */}
              <div className="vme-indicator vme-indicator-healthy">
                <span className="vme-pulse-dot" />
                <span>SYSTEM 98.7%</span>
              </div>

              {/* Notifications */}
              <button className="vme-notif-btn" aria-label="Notifications">
                <Bell size={15} />
                <span className="vme-notif-badge" aria-hidden="true" />
              </button>

              {/* Profile */}
              <div className="vme-profile" role="button" tabIndex={0}>
                <div className="vme-avatar">V</div>
                <span className="vme-profile-name">Admin</span>
              </div>
            </div>
          </header>

          {/* ── Viewport ── */}
          <main className="vme-viewport">
            <div className="vme-page">
              {children}
            </div>
          </main>
        </div>
      </div>

      {/* ════════════════════ COMMAND PALETTE ════════════════════ */}
      {searchOpen && (
        <div
          className="vme-palette-backdrop"
          onClick={(e) => { if (e.target === e.currentTarget) setSearchOpen(false); }}
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <div className="vme-palette">
            <div className="vme-palette-header">
              <Search size={18} color="var(--status-active)" style={{ flexShrink: 0 }} />
              <input
                className="vme-palette-input"
                type="text"
                autoFocus
                placeholder="Search mailboxes, domains, messages, events..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                aria-label="Search query"
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="vme-drawer-close"
                aria-label="Close"
              >
                <X size={15} />
              </button>
            </div>
            <div className="vme-palette-body">
              <span style={{ color: 'var(--status-active)' }}>Mailboxes</span>
              {' '}(240){'  ·  '}
              <span style={{ color: 'var(--status-active)' }}>Domains</span>
              {' '}(21){'  ·  '}
              <span style={{ color: 'var(--status-active)' }}>Messages</span>
              {' '}(14.2k){'  ·  '}
              <span style={{ color: 'var(--status-active)' }}>Events</span>
              {searchQuery && (
                <div style={{ marginTop: 12, color: 'var(--text-secondary)', fontSize: 12 }}>
                  Searching for: <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{searchQuery}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
