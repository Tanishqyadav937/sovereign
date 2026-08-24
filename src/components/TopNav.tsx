import React from 'react';
import { Search, Lock } from 'lucide-react';
import { BrandIcon } from './BrandIcon';

interface TopNavProps {
  currentView: string;
  onNavigate: (view: string) => void;
}

export const TopNav: React.FC<TopNavProps> = ({ currentView, onNavigate }) => {
  const getTitle = () => {
    switch (currentView) {
      case 'dashboard': return 'Operational Dashboard';
      case 'workbench': return 'Agentic Workbench & Task Execution';
      case 'knowledge': return 'Sovereign Knowledge Base & OCR Verification';
      case 'deliverables': return 'Output Gallery & Technical Deliverables';
      case 'sandbox': return 'Isolated Code Sandbox (Air-Gapped)';
      case 'audit': return 'Sovereignty & Egress Audit Control Room';
      case 'admin': return 'Model Registry & VRAM Allocation';
      default: return 'Workbench';
    }
  };

  return (
    <header style={{
      height: '64px',
      borderBottom: '1px solid var(--border-subtle)',
      backgroundColor: 'var(--surface-card)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 1.5rem',
      position: 'sticky',
      top: 0,
      zIndex: 40,
    }}>
      {/* View Title & Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{
          width: '32px',
          height: '32px',
          borderRadius: '8px',
          backgroundColor: 'var(--surface-sand)',
          border: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <BrandIcon size={22} />
        </div>
        <div>
          <h2 style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-main)', margin: 0, fontFamily: 'var(--font-sans)' }}>
            {getTitle()}
          </h2>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <span>Refinery & Petrochemical PSU</span>
            <span>•</span>
            <span className="font-mono">PS 26117 — Air-Gapped Engine</span>
          </div>
        </div>
      </div>

      {/* Center Search */}
      <div style={{ flex: 1, maxWidth: '420px', margin: '0 1.5rem', position: 'relative' }}>
        <Search style={{
          position: 'absolute',
          left: '12px',
          top: '50%',
          transform: 'translateY(-50%)',
          width: '16px',
          height: '16px',
          color: 'var(--text-muted)'
        }} />
        <input
          type="text"
          placeholder="Search documents, agent runs, model weights, crude unit specs..."
          style={{
            width: '100%',
            padding: '0.45rem 0.8rem 0.45rem 2.2rem',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-subtle)',
            backgroundColor: 'var(--bg-primary)',
            color: 'var(--text-main)',
            fontSize: '0.85rem',
            outline: 'none'
          }}
        />
      </div>

      {/* Right Controls & Sovereignty Status */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {/* Sovereignty Status Pill (Prominent Requirement) */}
        <div 
          onClick={() => onNavigate('audit')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.35rem 0.75rem',
            borderRadius: '9999px',
            backgroundColor: 'var(--color-olive-tint)',
            border: '1px solid rgba(110, 139, 61, 0.4)',
            cursor: 'pointer',
            transition: 'all 150ms ease'
          }}
          title="Click to view Live Egress Audit Control Room"
        >
          <span style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            backgroundColor: 'var(--color-olive)',
            display: 'inline-block'
          }} className="animate-pulse-green" />
          <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--color-olive)' }}>
            0 external calls
          </span>
          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>•</span>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
            <Lock size={12} color="var(--color-olive)" /> Session Air-Gapped
          </span>
        </div>

        {/* Profile Pill */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.6rem',
          padding: '0.3rem 0.6rem',
          borderRadius: 'var(--radius-md)',
          backgroundColor: 'var(--surface-sand)',
          border: '1px solid var(--border-subtle)'
        }}>
          <div style={{
            width: '28px',
            height: '28px',
            borderRadius: '50%',
            backgroundColor: 'var(--color-amber-primary)',
            color: '#FFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.78rem',
            fontWeight: 700
          }}>
            RE
          </div>
          <div style={{ textAlign: 'left', lineHeight: 1.2 }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-main)' }}>Er. R. Sharma</div>
            <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>Chief Refinery Analyst</div>
          </div>
        </div>
      </div>
    </header>
  );
};
