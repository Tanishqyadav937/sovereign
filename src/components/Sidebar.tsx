import React from 'react';
import { 
  LayoutDashboard, 
  Bot, 
  Database, 
  FolderOutput, 
  Terminal, 
  ShieldCheck, 
  Cpu, 
  LogOut,
  Globe
} from 'lucide-react';
import { BrandIcon } from './BrandIcon';

interface SidebarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  pendingReviewsCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onNavigate, pendingReviewsCount }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'workbench', label: 'Agent Workbench', icon: Bot, badge: 'Active Task' },
    { id: 'knowledge', label: 'Knowledge Base', icon: Database, badge: 'OCR Verified' },
    { id: 'deliverables', label: 'Deliverables & Outputs', icon: FolderOutput },
    { id: 'sandbox', label: 'Isolated Code Sandbox', icon: Terminal },
    { id: 'audit', label: 'Sovereignty & Egress Audit', icon: ShieldCheck, badge: 'Live Monitored' },
    { id: 'admin', label: 'Model Registry & VRAM', icon: Cpu },
  ];

  return (
    <aside style={{
      width: '250px',
      backgroundColor: 'var(--surface-card)',
      borderRight: '1px solid var(--border-subtle)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      height: '100vh',
      position: 'sticky',
      top: 0,
      zIndex: 30,
      userSelect: 'none'
    }}>
      {/* Brand Header */}
      <div>
        <div style={{
          padding: '1.25rem 1.25rem 1rem 1.25rem',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          cursor: 'pointer'
        }} onClick={() => onNavigate('landing')}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '10px',
            backgroundColor: 'var(--surface-sand)',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <BrandIcon size={24} />
          </div>
          <div>
            <h1 style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.05rem',
              fontWeight: 700,
              color: 'var(--text-main)',
              lineHeight: 1.15
            }}>
              SOVEREIGN AI
            </h1>
            <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', letterSpacing: '0.04em', textTransform: 'uppercase', fontWeight: 600 }}>
              On-Premise Engine
            </div>
          </div>
        </div>

        {/* Navigation Section */}
        <nav style={{ padding: '1rem 0.75rem' }}>
          <div style={{ 
            fontSize: '0.68rem', 
            fontWeight: 700, 
            color: 'var(--text-muted)', 
            padding: '0 0.5rem 0.5rem 0.5rem', 
            letterSpacing: '0.06em', 
            textTransform: 'uppercase' 
          }}>
            CORE WORKSPACE
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                    padding: '0.65rem 0.85rem',
                    borderRadius: 'var(--radius-md)',
                    border: 'none',
                    backgroundColor: isActive ? 'var(--color-amber-light)' : 'transparent',
                    color: isActive ? 'var(--color-amber-primary)' : 'var(--text-secondary)',
                    fontWeight: isActive ? 600 : 500,
                    fontSize: '0.88rem',
                    cursor: 'pointer',
                    transition: 'all 150ms ease',
                    borderLeft: isActive ? '3px solid var(--color-amber-primary)' : '3px solid transparent',
                    textAlign: 'left'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <Icon size={18} color={isActive ? 'var(--color-amber-primary)' : 'var(--text-muted)'} />
                    <span>{item.label}</span>
                  </div>
                  {item.id === 'dashboard' && pendingReviewsCount > 0 && (
                    <span className="chip chip-terracotta" style={{ fontSize: '0.68rem', padding: '0.1rem 0.45rem' }}>
                      {pendingReviewsCount} review
                    </span>
                  )}
                  {item.id === 'workbench' && (
                    <span className="chip chip-amber" style={{ fontSize: '0.65rem', padding: '0.1rem 0.4rem' }}>
                      DAG
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      </div>

      {/* Footer / System Security */}
      <div style={{ padding: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
        <div style={{
          backgroundColor: 'var(--bg-primary)',
          borderRadius: 'var(--radius-md)',
          padding: '0.75rem',
          border: '1px solid var(--border-subtle)',
          marginBottom: '0.75rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-olive)' }}>
            <Globe size={14} /> Zero Outbound Egress
          </div>
          <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
            Hardware SHA-256 Verified. No external cloud endpoints configured.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            onClick={() => onNavigate('landing')}
            className="btn-secondary"
            style={{ flex: 1, justifyContent: 'center', fontSize: '0.75rem', padding: '0.45rem' }}
          >
            Session Out
          </button>
          <button
            onClick={() => onNavigate('login')}
            className="btn-secondary"
            style={{ flex: 1, justifyContent: 'center', fontSize: '0.75rem', padding: '0.45rem' }}
          >
            <LogOut size={13} /> Lock Session
          </button>
        </div>
      </div>
    </aside>
  );
};
