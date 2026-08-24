import React from 'react';
import { 
  FolderOutput, 
  FileText, 
  FileSpreadsheet, 
  Code, 
  Presentation, 
  Download, 
  History, 
  Cpu, 
  ExternalLink
} from 'lucide-react';

export const DeliverablesView: React.FC = () => {

  const deliverables = [
    {
      id: 'DEL-01',
      title: 'CDU-II Catalyst Changeout Executive Approval Memorandum',
      format: 'DOCX / PDF Approval Note',
      icon: FileText,
      model: 'Qwen3-32B-Instruct',
      taskTrace: 'TASK-904',
      date: '2026-08-24',
      versions: ['v1.0 (Initial Draft)', 'v2.0 (Engineer Feedback)', 'v2.1 (Final Approved)'],
      preview: 'Official Memorandum authorizing ₹9.80 Cr Capex allocation for CDU-II Catalyst Replacement during Q3 Turnaround.',
      status: 'Signed & Certified'
    },
    {
      id: 'DEL-02',
      title: 'Hydrocracker Unit Temperature Delta Calculation Script',
      format: 'Python Script (.py)',
      icon: Code,
      model: 'Qwen2.5-Coder-32B',
      taskTrace: 'TASK-899',
      date: '2026-08-23',
      versions: ['v1.0 (Raw Script)', 'v1.2 (Passes Isolated Test Suite)'],
      preview: 'Defines exotherm trajectory equation and outputs CSV predictions for refinery sensor telemetry.',
      status: 'Tested in Sandbox'
    },
    {
      id: 'DEL-03',
      title: 'MRPL Q3 Environmental Emission Compliance Summary Table',
      format: 'Spreadsheet XLSX',
      icon: FileSpreadsheet,
      model: 'DeepSeek-R1-Distill',
      taskTrace: 'TASK-872',
      date: '2026-08-22',
      versions: ['v1.0 (Final)'],
      preview: 'Aggregated SOx/NOx metrics across 12 PSU stacks against CPCB 2026 limits.',
      status: 'Verified'
    },
    {
      id: 'DEL-04',
      title: 'Refinery Board Technical Briefing Deck',
      format: 'PPTX Slides',
      icon: Presentation,
      model: 'Qwen3-32B-Instruct',
      taskTrace: 'TASK-850',
      date: '2026-08-19',
      versions: ['v1.0 (Draft)', 'v2.0 (Board Version)'],
      preview: '12-slide executive slide deck summarizing AI-driven predictive maintenance gains.',
      status: 'Final'
    }
  ];

  return (
    <div style={{ padding: '1.5rem 2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ fontSize: '1.2rem', color: 'var(--text-main)', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FolderOutput size={22} color="var(--color-amber-primary)" />
            Generated Output Gallery & Official Deliverables
          </h2>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            Verifiable artifacts produced by on-premise agent tasks with version lineage
          </div>
        </div>

        <div className="chip chip-olive font-mono" style={{ fontSize: '0.75rem' }}>
          Cryptographically Signed Artifacts
        </div>
      </div>

      {/* Grid of Deliverable Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.5rem' }}>
        {deliverables.map((item) => {
          const FormatIcon = item.icon;
          return (
            <div key={item.id} className="card-warm" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                  <div style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '8px',
                    backgroundColor: 'var(--color-amber-tint)',
                    color: 'var(--color-amber-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <FormatIcon size={20} />
                  </div>
                  <span className="chip chip-olive font-mono" style={{ fontSize: '0.68rem' }}>
                    {item.status}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.05rem', color: 'var(--text-main)', marginBottom: '0.4rem', lineHeight: 1.35 }}>
                  {item.title}
                </h3>

                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '1rem', lineHeight: 1.5 }}>
                  {item.preview}
                </p>

                {/* Model Link & Task Trace */}
                <div style={{
                  padding: '0.65rem 0.75rem',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--border-subtle)',
                  marginBottom: '1rem',
                  fontSize: '0.75rem'
                }}>
                  <div style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Cpu size={12} color="var(--color-amber-primary)" />
                    Generated by: <strong style={{ color: 'var(--text-main)' }}>{item.model}</strong>
                  </div>
                  <div style={{ color: 'var(--text-muted)', marginTop: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <ExternalLink size={12} />
                    Agent Trace DAG: <span className="font-mono" style={{ color: 'var(--color-amber-primary)', fontWeight: 600 }}>{item.taskTrace}</span>
                  </div>
                </div>

                {/* Version History Strip */}
                <div style={{ marginBottom: '1rem' }}>
                  <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <History size={12} /> Version Lineage:
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                    {item.versions.map((ver) => (
                      <span key={ver} className="chip chip-grey font-mono" style={{ fontSize: '0.65rem', padding: '0.15rem 0.45rem' }}>
                        {ver}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{item.date}</span>
                <button className="btn-primary" style={{ fontSize: '0.78rem', padding: '0.35rem 0.85rem' }}>
                  <Download size={14} /> Download Document
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
