import React, { useState } from 'react';
import { TopNav } from './components/TopNav';
import { Sidebar } from './components/Sidebar';
import { LandingView } from './views/LandingView';
import { LoginView } from './views/LoginView';
import { DashboardView } from './views/DashboardView';
import { WorkbenchView } from './views/WorkbenchView';
import { KnowledgeView } from './views/KnowledgeView';
import { DeliverablesView } from './views/DeliverablesView';
import { SandboxView } from './views/SandboxView';
import { AuditView } from './views/AuditView';
import { AdminView } from './views/AdminView';

export const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<string>('landing');
  const [pendingReviewsCount] = useState<number>(1);

  const handleNavigate = (view: string) => {
    setCurrentView(view);
    window.scrollTo(0, 0);
  };

  // Render pre-login full screen views
  if (currentView === 'landing') {
    return (
      <LandingView
        onEnterWorkbench={() => setCurrentView('login')}
        onGoLogin={() => setCurrentView('login')}
      />
    );
  }

  if (currentView === 'login') {
    return (
      <LoginView
        onLoginSuccess={() => setCurrentView('workbench')}
      />
    );
  }

  // Render Post-Login Main Workspace Layout
  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--bg-primary)' }}>
      {/* Persistent Left Industrial Rail Navigation */}
      <Sidebar
        currentView={currentView}
        onNavigate={handleNavigate}
        pendingReviewsCount={pendingReviewsCount}
      />

      {/* Main Workspace Right Panel */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {/* Top Header with Persistent Sovereignty Pill */}
        <TopNav
          currentView={currentView}
          onNavigate={handleNavigate}
        />

        {/* View Router Container */}
        <main style={{ flex: 1, overflowY: currentView === 'workbench' || currentView === 'knowledge' || currentView === 'sandbox' ? 'hidden' : 'auto' }}>
          {currentView === 'dashboard' && <DashboardView onNavigate={handleNavigate} />}
          {currentView === 'workbench' && <WorkbenchView />}
          {currentView === 'knowledge' && <KnowledgeView />}
          {currentView === 'deliverables' && <DeliverablesView />}
          {currentView === 'sandbox' && <SandboxView />}
          {currentView === 'audit' && <AuditView />}
          {currentView === 'admin' && <AdminView />}
        </main>
      </div>
    </div>
  );
};

export default App;
