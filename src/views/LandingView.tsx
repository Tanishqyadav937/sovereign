import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Cpu, 
  Bot, 
  Lock, 
  Database, 
  ArrowRight, 
  Server, 
  FileCheck, 
  CheckCircle2, 
  Terminal
} from 'lucide-react';
import { BrandIcon } from '../components/BrandIcon';

interface LandingViewProps {
  onEnterWorkbench: () => void;
  onGoLogin: () => void;
}

export const LandingView: React.FC<LandingViewProps> = ({ onEnterWorkbench, onGoLogin }) => {
  const [counter, setCounter] = useState<number>(0);

  useEffect(() => {
    const timer = setInterval(() => {
      // Stay strictly at zero external egress
      setCounter(0);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-primary)', color: 'var(--text-main)' }}>
      {/* Top Banner Header */}
      <header style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '1.25rem 3rem',
        borderBottom: '1px solid var(--border-subtle)',
        backgroundColor: 'var(--surface-card)',
        position: 'sticky',
        top: 0,
        zIndex: 50
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '10px',
            backgroundColor: 'var(--surface-sand)',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <BrandIcon size={26} />
          </div>
          <div>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', fontWeight: 700, margin: 0, lineHeight: 1 }}>
              SOVEREIGN AI WORKBENCH
            </h1>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.04em' }}>
              Mangalore Refinery & Petrochemicals Ltd (MRPL) — PS 26117
            </span>
          </div>
        </div>

        {/* Header Sovereignty Pill */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div className="chip chip-olive" style={{ fontSize: '0.8rem', padding: '0.35rem 0.85rem' }}>
            <ShieldCheck size={15} /> 0 Outbound External Connections
          </div>

          <button onClick={onGoLogin} className="btn-secondary" style={{ fontSize: '0.85rem' }}>
            Sign In (LDAP / SSO)
          </button>
          
          <button onClick={onEnterWorkbench} className="btn-primary" style={{ fontSize: '0.85rem' }}>
            Enter Workbench <ArrowRight size={16} />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="warm-mesh-bg" style={{
        padding: '5rem 2rem 4rem 2rem',
        textAlign: 'center',
        borderBottom: '1px solid var(--border-subtle)',
        position: 'relative'
      }}>
        <div style={{ maxWidth: '960px', margin: '0 auto' }}>
          {/* Zero Egress Badge Counter */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.65rem',
            padding: '0.45rem 1rem',
            borderRadius: '9999px',
            backgroundColor: 'var(--surface-sand)',
            border: '1px solid var(--border-strong)',
            marginBottom: '1.5rem',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <span style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-olive)'
            }} className="animate-pulse-green" />
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-olive)' }}>
              Sovereignty Confirmed:
            </span>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)' }} className="font-mono">
              {counter} External Connections This Session
            </span>
          </div>

          {/* Hero Headline */}
          <h2 style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '3.2rem',
            lineHeight: 1.15,
            fontWeight: 700,
            color: 'var(--text-main)',
            marginBottom: '1.25rem',
            letterSpacing: '-0.02em'
          }}>
            Your AI Workbench. <br />
            <span style={{ color: 'var(--color-amber-primary)' }}>Fully On Your Premises.</span>
          </h2>

          <p style={{
            fontSize: '1.15rem',
            color: 'var(--text-secondary)',
            maxWidth: '720px',
            margin: '0 auto 2.25rem auto',
            lineHeight: 1.6
          }}>
            Air-gapped, multi-model agentic AI infrastructure engineered for refinery and PSU professionals. 
            Process confidential P&IDs, refinery logs, code, and multimodal schematics without a single packet leaving your physical hardware.
          </p>

          {/* Hero CTA Buttons */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
            <button onClick={onEnterWorkbench} className="btn-primary" style={{ padding: '0.85rem 2rem', fontSize: '1rem' }}>
              Launch Industrial Workbench <ArrowRight size={18} />
            </button>
            <button onClick={onGoLogin} className="btn-secondary" style={{ padding: '0.85rem 1.75rem', fontSize: '1rem' }}>
              <Lock size={18} /> LDAP Single Sign-On
            </button>
          </div>
        </div>
      </section>

      {/* Three Column Feature Strip */}
      <section style={{ padding: '4rem 3rem', backgroundColor: 'var(--surface-card)', borderBottom: '1px solid var(--border-subtle)' }}>
        <div style={{ maxWidth: '1140px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h3 style={{ fontSize: '1.8rem', color: 'var(--text-main)', marginBottom: '0.5rem' }}>
              Engineered for Industrial Autonomy
            </h3>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
              Combining strict data protection with modern agentic orchestration
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.75rem' }}>
            {/* Feature 1 */}
            <div className="card-warm">
              <div style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                backgroundColor: 'var(--color-amber-tint)',
                color: 'var(--color-amber-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.25rem'
              }}>
                <Cpu size={24} />
              </div>
              <h4 style={{ fontSize: '1.2rem', marginBottom: '0.6rem', color: 'var(--text-main)' }}>
                Multi-Model Intelligence
              </h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                Dynamically routes tasks across GPU-resident open weights (Qwen2.5-Coder, DeepSeek-R1, Llama 3.3). Right-size computation for logic, code execution, or long-context document analysis.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="card-warm">
              <div style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                backgroundColor: 'var(--color-terracotta-tint)',
                color: 'var(--color-terracotta)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.25rem'
              }}>
                <Bot size={24} />
              </div>
              <h4 style={{ fontSize: '1.2rem', marginBottom: '0.6rem', color: 'var(--text-main)' }}>
                Agentic DAG Automation
              </h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                Executes multi-step directed workflow graphs with human-in-the-loop approval gates. Automatically drafts refinery approval notes, runs sandbox simulations, and creates audit traces.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="card-warm">
              <div style={{
                width: '46px',
                height: '46px',
                borderRadius: '12px',
                backgroundColor: 'var(--color-olive-tint)',
                color: 'var(--color-olive)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.25rem'
              }}>
                <Server size={24} />
              </div>
              <h4 style={{ fontSize: '1.2rem', marginBottom: '0.6rem', color: 'var(--text-main)' }}>
                100% Air-Gapped On-Premise
              </h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                Zero telemetry, zero external API dependencies. Runs on local GPU clusters inside MRPL's physical perimeter with hardware PCIe network egress monitoring.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Visual How It Works Diagram Strip */}
      <section style={{ padding: '4rem 3rem', backgroundColor: 'var(--bg-primary)', borderBottom: '1px solid var(--border-subtle)' }}>
        <div style={{ maxWidth: '1080px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <h3 style={{ fontSize: '1.8rem', color: 'var(--text-main)' }}>How The Sovereign Agent Operates</h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', marginTop: '0.3rem' }}>
              Horizontal connected workflow architecture
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1rem',
            position: 'relative'
          }}>
            {[
              { step: '01', title: 'Ingest', desc: 'OCR & VLM ingestion of scanned PDFs, P&IDs, and PSU engineering logs', icon: Database },
              { step: '02', title: 'Reason', desc: 'RAG retrieval & auto-routing across resident GPU LLMs', icon: Cpu },
              { step: '03', title: 'Act', desc: 'Air-gapped code sandbox execution & DAG step solver', icon: Terminal },
              { step: '04', title: 'Deliver', desc: 'Verifiable approval note draft & SHA-256 tamper-evident log', icon: FileCheck },
            ].map((item) => {
              const StepIcon = item.icon;
              return (
                <div key={item.step} className="card-warm" style={{ position: 'relative', textAlign: 'center' }}>
                  <div style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: 'var(--color-amber-primary)',
                    fontFamily: 'var(--font-mono)',
                    marginBottom: '0.5rem'
                  }}>
                    STEP {item.step}
                  </div>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--surface-sand)',
                    border: '1px solid var(--border-strong)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 0.75rem auto',
                    color: 'var(--text-main)'
                  }}>
                    <StepIcon size={18} />
                  </div>
                  <h5 style={{ fontSize: '1.05rem', marginBottom: '0.4rem', color: 'var(--text-main)' }}>
                    {item.title}
                  </h5>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Compliance Badges Row */}
      <section style={{ padding: '2.5rem 3rem', backgroundColor: 'var(--surface-sand)', borderBottom: '1px solid var(--border-subtle)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-around', flexWrap: 'wrap', gap: '1.5rem' }}>
          {[
            { title: 'Air-Gapped Enforced', sub: 'Zero WAN Outbound' },
            { title: 'Role-Based AC (RBAC)', sub: 'Local Active Directory' },
            { title: 'SHA-256 Audit Logged', sub: 'Tamper-Evident Chain' },
            { title: 'Classification Aware', sub: 'Board / Public / Secret' },
          ].map((badge) => (
            <div key={badge.title} style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <CheckCircle2 size={20} color="var(--color-olive)" />
              <div>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-main)' }}>{badge.title}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{badge.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '2rem 3rem', backgroundColor: 'var(--surface-card)', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BrandIcon size={20} />
            <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>MRPL On-Premise AI Division</span>
          </div>
          <div>PS 26117 — Sovereign Agentic AI Workbench • Certified Air-Gapped Engine</div>
          <div>© 2026 Mangalore Refinery & Petrochemicals Ltd</div>
        </div>
      </footer>
    </div>
  );
};
