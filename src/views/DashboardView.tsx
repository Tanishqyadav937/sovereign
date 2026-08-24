import React from 'react';
import { 
  Bot, 
  Cpu, 
  Database, 
  FilePlus, 
  Terminal, 
  CheckSquare, 
  AlertTriangle, 
  ArrowUpRight, 
  Zap, 
  ChevronRight
} from 'lucide-react';

interface DashboardViewProps {
  onNavigate: (view: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ onNavigate }) => {
  return (
    <div style={{ padding: '1.5rem 2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Top Banner Quick Summary */}
      <div style={{
        backgroundColor: 'var(--surface-card)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)',
        padding: '1.25rem 1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: 'var(--shadow-sm)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            backgroundColor: 'var(--color-amber-tint)',
            color: 'var(--color-amber-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Bot size={24} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.2rem', color: 'var(--text-main)', margin: 0 }}>
              Refinery Operational Control & Agent Workspace
            </h2>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
              Welcome, <strong style={{ color: 'var(--text-main)' }}>Er. R. Sharma</strong> • CDU-II & Hydrocracker Division
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button onClick={() => onNavigate('workbench')} className="btn-primary" style={{ fontSize: '0.85rem' }}>
            <Zap size={16} /> Start New Agentic Task
          </button>
          <button onClick={() => onNavigate('audit')} className="btn-secondary" style={{ fontSize: '0.85rem' }}>
            View Egress Audit
          </button>
        </div>
      </div>

      {/* Main Grid Layout: 2 Columns */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
        
        {/* LEFT COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Card 1: Recent Agent Tasks */}
          <div className="card-warm">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <div>
                <h3 style={{ fontSize: '1.05rem', color: 'var(--text-main)' }}>Recent Agentic DAG Runs</h3>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Multi-step tool execution timeline</div>
              </div>
              <button onClick={() => onNavigate('workbench')} style={{ background: 'none', border: 'none', color: 'var(--color-amber-primary)', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                Open Workbench <ChevronRight size={14} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                {
                  id: 'TASK-904',
                  title: 'CDU-II Catalyst Replacement Approval Note Draft',
                  status: 'review_required',
                  statusText: 'Awaiting Human Review',
                  chipClass: 'chip-terracotta',
                  model: 'Qwen3-32B',
                  time: '12 mins ago',
                  steps: '4/5 Steps Done'
                },
                {
                  id: 'TASK-899',
                  title: 'Hydrocracker Phase 3 Temperature Telemetry Anomaly Check',
                  status: 'executing',
                  statusText: 'Executing Sandbox Run',
                  chipClass: 'chip-amber',
                  model: 'Qwen2.5-Coder',
                  time: '28 mins ago',
                  steps: '2/4 Steps Done'
                },
                {
                  id: 'TASK-885',
                  title: 'P&ID Scanned Blueprint (Doc #MRPL-2026-X) VLM Digitization',
                  status: 'complete',
                  statusText: 'Complete & Verified',
                  chipClass: 'chip-olive',
                  model: 'Qwen2-VL-72B',
                  time: '2 hours ago',
                  steps: '3/3 Steps Done'
                },
                {
                  id: 'TASK-872',
                  title: 'Quarterly Environmental Audit Calculation Script',
                  status: 'complete',
                  statusText: 'Complete',
                  chipClass: 'chip-olive',
                  model: 'DeepSeek-R1',
                  time: '5 hours ago',
                  steps: '5/5 Steps Done'
                }
              ].map((task) => (
                <div key={task.id} style={{
                  padding: '0.85rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer'
                }} onClick={() => onNavigate('workbench')}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
                      <span className="font-mono" style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                        {task.id}
                      </span>
                      <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-main)' }}>
                        {task.title}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <span>Model: <strong style={{ color: 'var(--text-secondary)' }}>{task.model}</strong></span>
                      <span>•</span>
                      <span>{task.steps}</span>
                      <span>•</span>
                      <span>{task.time}</span>
                    </div>
                  </div>

                  <span className={`chip ${task.chipClass}`} style={{ fontSize: '0.72rem' }}>
                    {task.statusText}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Card 2: Pending Your Review (Human-in-the-Loop Checkpoint Queue) */}
          <div style={{
            backgroundColor: 'var(--color-terracotta-light)',
            border: '2px solid var(--color-terracotta)',
            borderRadius: 'var(--radius-lg)',
            padding: '1.25rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <AlertTriangle size={20} color="var(--color-terracotta)" />
                <h3 style={{ fontSize: '1.05rem', color: 'var(--color-terracotta)' }}>
                  Pending Your Review (Human Checkpoints)
                </h3>
              </div>
              <span className="chip chip-terracotta font-mono" style={{ fontSize: '0.75rem' }}>
                1 Action Required
              </span>
            </div>

            <div style={{
              backgroundColor: 'var(--bg-primary)',
              borderRadius: 'var(--radius-md)',
              padding: '1rem',
              border: '1px solid var(--border-subtle)'
            }}>
              <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.3rem' }}>
                CDU-II Catalyst Replacement Approval Note Draft
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.75rem', lineHeight: 1.45 }}>
                Agent has drafted an official executive approval note based on 14 technical reports. Requires chief engineer verification before submission to board record.
              </p>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span className="chip chip-grey font-mono" style={{ fontSize: '0.7rem' }}>
                  Classification: Confidential (Internal PSU)
                </span>
                <button
                  onClick={() => onNavigate('workbench')}
                  className="btn-terracotta"
                  style={{ fontSize: '0.8rem', padding: '0.35rem 0.85rem' }}
                >
                  Review & Authorize <ArrowUpRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Card 3: Active Resident Models in GPU VRAM */}
          <div className="card-warm">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
              <h3 style={{ fontSize: '1rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Cpu size={16} color="var(--color-amber-primary)" /> Resident GPU Models
              </h3>
              <span className="chip chip-amber font-mono" style={{ fontSize: '0.68rem' }}>
                4x NVIDIA H100 80GB
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {[
                { name: 'Qwen3-32B-Instruct', vram: '22.4 GB', status: 'Resident', task: 'Reasoning & Drafting' },
                { name: 'Qwen2.5-Coder-32B', vram: '21.8 GB', status: 'Resident', task: 'Code & Math' },
                { name: 'DeepSeek-R1-Distill', vram: '24.1 GB', status: 'Active Run', task: 'DAG Planning' },
                { name: 'Qwen2-VL-72B-Vision', vram: '48.0 GB', status: 'Swapped-Out', task: 'OCR & P&ID Scans' },
              ].map((model) => (
                <div key={model.name} style={{
                  padding: '0.6rem 0.75rem',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '0.78rem'
                }}>
                  <div>
                    <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>{model.name}</div>
                    <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{model.task}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span className="font-mono" style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>
                      {model.vram}
                    </span>
                    <div style={{
                      fontSize: '0.65rem',
                      color: model.status === 'Resident' || model.status === 'Active Run' ? 'var(--color-olive)' : 'var(--text-muted)',
                      fontWeight: 600
                    }}>
                      {model.status}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button onClick={() => onNavigate('admin')} className="btn-secondary" style={{ width: '100%', marginTop: '0.85rem', justifyContent: 'center', fontSize: '0.78rem' }}>
              Manage GPU Allocations
            </button>
          </div>

          {/* Card 4: Quick Actions */}
          <div className="card-warm">
            <h3 style={{ fontSize: '1rem', color: 'var(--text-main)', marginBottom: '0.85rem' }}>
              Quick Actions
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem' }}>
              <button onClick={() => onNavigate('workbench')} className="btn-secondary" style={{ flexDirection: 'column', padding: '0.75rem', fontSize: '0.75rem', gap: '0.3rem' }}>
                <Bot size={18} color="var(--color-amber-primary)" /> New Task
              </button>
              <button onClick={() => onNavigate('knowledge')} className="btn-secondary" style={{ flexDirection: 'column', padding: '0.75rem', fontSize: '0.75rem', gap: '0.3rem' }}>
                <FilePlus size={18} color="var(--color-olive)" /> Upload Doc
              </button>
              <button onClick={() => onNavigate('sandbox')} className="btn-secondary" style={{ flexDirection: 'column', padding: '0.75rem', fontSize: '0.75rem', gap: '0.3rem' }}>
                <Terminal size={18} color="var(--color-amber-primary)" /> Run Code
              </button>
              <button onClick={() => onNavigate('deliverables')} className="btn-secondary" style={{ flexDirection: 'column', padding: '0.75rem', fontSize: '0.75rem', gap: '0.3rem' }}>
                <CheckSquare size={18} color="var(--color-terracotta)" /> Approval Note
              </button>
            </div>
          </div>

          {/* Card 5: Knowledge Base Freshness */}
          <div className="card-warm">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
              <h3 style={{ fontSize: '1rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Database size={16} color="var(--color-olive)" /> Knowledge Base
              </h3>
              <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                1,420 Docs
              </span>
            </div>

            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.85rem' }}>
              Sync Status: <strong style={{ color: 'var(--color-olive)' }}>Live On-Prem Vector DB</strong> (Synced 4m ago)
            </div>

            {/* Document Breakdown Bar Chart Simulation */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.75rem' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', marginBottom: '0.15rem' }}>
                  <span>Public / Regulatory</span>
                  <span className="font-mono">420</span>
                </div>
                <div style={{ height: '6px', backgroundColor: 'var(--surface-sand)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ width: '30%', height: '100%', backgroundColor: 'var(--color-olive)' }} />
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', marginBottom: '0.15rem' }}>
                  <span>Internal Refinery Operations</span>
                  <span className="font-mono">680</span>
                </div>
                <div style={{ height: '6px', backgroundColor: 'var(--surface-sand)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ width: '50%', height: '100%', backgroundColor: 'var(--color-amber-primary)' }} />
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', marginBottom: '0.15rem' }}>
                  <span>Confidential Engineering</span>
                  <span className="font-mono">240</span>
                </div>
                <div style={{ height: '6px', backgroundColor: 'var(--surface-sand)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ width: '20%', height: '100%', backgroundColor: 'var(--color-terracotta)' }} />
                </div>
              </div>
            </div>

            <button onClick={() => onNavigate('knowledge')} className="btn-secondary" style={{ width: '100%', marginTop: '1rem', justifyContent: 'center', fontSize: '0.78rem' }}>
              Explore Document Vector Index
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
