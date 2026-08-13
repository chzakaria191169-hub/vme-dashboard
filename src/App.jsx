import React, { useState } from 'react';
import VmeLayout from './components/vme/VmeLayout';
import VmeCommandCenter from './components/vme/VmeCommandCenter';
import VmeMailboxes from './components/vme/VmeMailboxes';
import VmeInfrastructure from './components/vme/VmeInfrastructure';
import VmeMessages from './components/vme/VmeMessages';
import VmeWarmup from './components/vme/VmeWarmup';
import VmeEventCenter from './components/vme/VmeEventCenter';
import VmeMetrics from './components/vme/VmeMetrics';
import VmeTelemetry from './components/vme/VmeTelemetry';
import VmeAutomation from './components/vme/VmeAutomation';
import VmeSystemHealth from './components/vme/VmeSystemHealth';
import VmeDomains from './components/vme/VmeDomains';
import VmeThreads from './components/vme/VmeThreads';
import VmeWorkspaces from './components/vme/VmeWorkspaces';
import VmeSettings from './components/vme/VmeSettings';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <VmeCommandCenter onNavigate={setActiveTab} />;
      case 'workspaces':
        return <VmeWorkspaces />;
      case 'mailboxes':
        return <VmeMailboxes />;
      case 'domains':
        return <VmeDomains />;
      case 'warmup':
        return <VmeWarmup />;
      case 'messages':
        return <VmeMessages />;
      case 'threads':
        return <VmeThreads />;
      case 'automation':
        return <VmeAutomation />;
      case 'events':
        return <VmeEventCenter />;
      case 'metrics':
        return <VmeMetrics />;
      case 'telemetry':
        return <VmeTelemetry />;
      case 'infrastructure':
        return <VmeInfrastructure />;
      case 'system-health':
        return <VmeSystemHealth />;
      case 'settings':
        return <VmeSettings />;
      default:
        return <VmeCommandCenter onNavigate={setActiveTab} />;
    }
  };

  return (
    <VmeLayout activeTab={activeTab} onSelectTab={setActiveTab}>
      {renderContent()}
    </VmeLayout>
  );
}
