import React from 'react';
import { CheckCircle2, Loader2, Cpu, Wrench, ShieldCheck, Clock } from 'lucide-react';

export interface DagNode {
  id: string;
  title: string;
  status: 'complete' | 'executing' | 'pending' | 'review_required';
  modelUsed?: string;
  toolCall?: string;
  duration?: string;
  details?: string;
}

interface AgentDagTraceProps {
  nodes: DagNode[];
}

export const AgentDagTrace: React.FC<AgentDagTraceProps> = ({ nodes }) => {
  return (
    <div style={{
      backgroundColor: 'var(--surface-card)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)',
      padding: '1.25rem',
      height: '100%',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Trace Title */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
        <div>
          <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Cpu size={16} color="var(--color-amber-primary)" />
            Live Agent Execution DAG
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
            Transparent Multi-Model Planning Trace
          </div>
        </div>
        <span className="chip chip-amber" style={{ fontSize: '0.68rem' }}>
          Multi-Agent Directed Acyclic Graph
        </span>
      </div>

      {/* DAG Vertical Step Timeline */}
      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
        {nodes.map((node, index) => {
          const isLast = index === nodes.length - 1;
          const isExecuting = node.status === 'executing';
          const isComplete = node.status === 'complete';
          const isReview = node.status === 'review_required';

          return (
            <div key={node.id} style={{ position: 'relative', display: 'flex', gap: '0.85rem' }}>
              {/* Connector line */}
              {!isLast && (
                <div style={{
                  position: 'absolute',
                  left: '15px',
                  top: '32px',
                  bottom: '-14px',
                  width: '2px',
                  backgroundColor: isComplete ? 'var(--color-olive)' : 'var(--border-subtle)',
                  zIndex: 1
                }} />
              )}

              {/* Status Node Icon */}
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: isComplete 
                  ? 'var(--color-olive-tint)' 
                  : isExecuting 
                    ? 'var(--color-amber-tint)' 
                    : isReview 
                      ? 'var(--color-terracotta-tint)' 
                      : 'var(--surface-sand)',
                border: `2px solid ${
                  isComplete 
                    ? 'var(--color-olive)' 
                    : isExecuting 
                      ? 'var(--color-amber-primary)' 
                      : isReview 
                        ? 'var(--color-terracotta)' 
                        : 'var(--border-strong)'
                }`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 2,
                boxShadow: isExecuting ? '0 0 12px rgba(194, 102, 27, 0.4)' : 'none'
              }} className={isExecuting ? 'animate-pulse-amber' : ''}>
                {isComplete && <CheckCircle2 size={16} color="var(--color-olive)" />}
                {isExecuting && <Loader2 size={16} color="var(--color-amber-primary)" className="animate-spin" />}
                {isReview && <ShieldCheck size={16} color="var(--color-terracotta)" />}
                {node.status === 'pending' && <Clock size={15} color="var(--text-muted)" />}
              </div>

              {/* Node Card Details */}
              <div style={{
                flex: 1,
                backgroundColor: isExecuting ? 'var(--color-amber-light)' : 'var(--bg-primary)',
                border: `1px solid ${isExecuting ? 'var(--color-amber-primary)' : isReview ? 'var(--color-terracotta)' : 'var(--border-subtle)'}`,
                borderRadius: 'var(--radius-md)',
                padding: '0.75rem 0.85rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-main)' }}>
                    {node.title}
                  </div>
                  {node.duration && (
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }} className="font-mono">
                      {node.duration}
                    </span>
                  )}
                </div>

                {node.details && (
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem', lineHeight: 1.35 }}>
                    {node.details}
                  </p>
                )}

                {/* Sub-pills: Model & Tool Call */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.5rem' }}>
                  {node.modelUsed && (
                    <span className="chip chip-amber font-mono" style={{ fontSize: '0.66rem', padding: '0.1rem 0.45rem' }}>
                      <Cpu size={10} /> {node.modelUsed}
                    </span>
                  )}
                  {node.toolCall && (
                    <span className="chip chip-grey font-mono" style={{ fontSize: '0.66rem', padding: '0.1rem 0.45rem' }}>
                      <Wrench size={10} /> {node.toolCall}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Info */}
      <div style={{
        marginTop: '1rem',
        paddingTop: '0.75rem',
        borderTop: '1px solid var(--border-subtle)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        fontSize: '0.72rem',
        color: 'var(--text-muted)'
      }}>
        <span>Auto-routing Engine v3.4</span>
        <span style={{ color: 'var(--color-olive)', fontWeight: 600 }}>Deterministic Local Execution</span>
      </div>
    </div>
  );
};
