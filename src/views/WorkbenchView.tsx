import React, { useState } from 'react';
import { 
  Paperclip, 
  Send, 
  Cpu, 
  FileText, 
  BookOpen, 
  X, 
  UploadCloud, 
  PanelRightClose, 
  PanelRight
} from 'lucide-react';
import { AgentDagTrace } from '../components/AgentDagTrace';
import type { DagNode } from '../components/AgentDagTrace';
import { HumanApprovalCard } from '../components/HumanApprovalCard';

interface ChatMessage {
  id: string;
  sender: 'user' | 'agent';
  text: string;
  timestamp: string;
  modelUsed?: string;
  routingReason?: string;
  attachments?: string[];
  citations?: Array<{ docName: string; page: string; classification: string }>;
  approvalCard?: {
    id: string;
    taskTitle: string;
    classification: string;
    summary: string;
  };
}

export const WorkbenchView: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'user',
      text: 'Draft official executive approval note for Crude Distillation Unit II (CDU-II) catalyst replacement based on technical inspection reports MRPL-2026-X4 and catalyst degradation logs.',
      timestamp: '10:14 AM',
      attachments: ['CDU_II_Inspection_Scan_2026.pdf']
    },
    {
      id: 'm2',
      sender: 'agent',
      modelUsed: 'Qwen3-32B-Instruct',
      routingReason: 'routed for: multi-document synthesis & safety compliance reasoning',
      timestamp: '10:15 AM',
      text: `Based on the on-premise vector index search of 14 technical reports and scanned PDF **MRPL-2026-X4**, I have synthesized the technical justification for the CDU-II catalyst bed replacement during the upcoming Q3 shutdown.

Key Findings & Technical Parameters:
1. **Delta Pressure Spike**: The differential pressure across Catalyst Bed #2 has reached **2.45 bar** (safety limit: 2.50 bar).
2. **Yield Loss**: Heavy Gas Oil (HGO) selectivity has degraded by **4.2%** over the last 180 days due to coking.
3. **Recommended Action**: Complete replacement with CoMo/Al2O3 hydrotreating catalyst during scheduled turnaround.`,
      citations: [
        { docName: 'MRPL-2026-X4_Inspection.pdf', page: 'Pg 14, Sec 3.2', classification: 'Confidential' },
        { docName: 'Refinery_Safety_Limits_2025.pdf', page: 'Pg 42', classification: 'Internal' }
      ],
      approvalCard: {
        id: 'APP-904',
        taskTitle: 'Executive Approval Note — CDU-II Catalyst Replacement (Reflects $1.2M Capex)',
        classification: 'Confidential (PSU Internal)',
        summary: `MEMORANDUM (MRPL / PSU REF: 2026/CDU-II/CAT-09)
TO: Director (Refineries) & Board Committee
FROM: Er. R. Sharma, Chief Refinery Analyst

SUBJECT: Formal Technical Recommendation for CDU-II Catalyst Replacement

1. Executive Summary:
   Inspection report MRPL-2026-X4 confirms catalyst coking in Bed #2. Replacing the catalyst during the Q3 turnaround will prevent un-planned shutdown estimated at ₹14.2 Cr in lost production.

2. Technical Justification:
   - Delta P: 2.45 bar (near 2.50 bar threshold)
   - Temperature Exotherm Delta: +18°C above baseline
   - Replacement Type: High-activity CoMo catalyst

3. Financial Impact & Allocation:
   - Capex Budgeted: ₹9.80 Crore (Under Approved Turnaround Head)

Status: Pending Er. R. Sharma signature.`
      }
    }
  ]);

  const [inputPrompt, setInputPrompt] = useState('');
  const [selectedModelOverride, setSelectedModelOverride] = useState('auto');
  const [isDagOpen, setIsDagOpen] = useState(true);
  const [selectedCitation, setSelectedCitation] = useState<any | null>(null);

  const [dagNodes, setDagNodes] = useState<DagNode[]>([
    {
      id: 'step-1',
      title: 'Intent & Safety Classification',
      status: 'complete',
      modelUsed: 'Qwen3-32B',
      duration: '0.4s',
      details: 'Identified prompt as Refinery Approval Note Generation. Safety Level: Confidential.'
    },
    {
      id: 'step-2',
      title: 'RAG Retrieval & Vector Search',
      status: 'complete',
      toolCall: 'pgvector_search(CDU-II, MRPL-2026-X4)',
      duration: '0.8s',
      details: 'Retrieved 8 relevant document chunks from local Milvus Vector Index.'
    },
    {
      id: 'step-3',
      title: 'VLM OCR Verification',
      status: 'complete',
      modelUsed: 'Qwen2-VL-72B',
      duration: '1.2s',
      details: 'Verified scanned gauge pressure readings on PDF Page 14. Confidence: 99.4%.'
    },
    {
      id: 'step-4',
      title: 'Air-Gapped Sandbox Math Verification',
      status: 'complete',
      toolCall: 'sandbox_python_eval(delta_p_calc.py)',
      duration: '0.5s',
      details: 'Calculated projected delta pressure trajectory over next 60 days.'
    },
    {
      id: 'step-5',
      title: 'Human-in-the-Loop Approval Gate',
      status: 'review_required',
      details: 'Awaiting signature from Er. R. Sharma before appending to official record.'
    }
  ]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputPrompt.trim()) return;

    const userMsg: ChatMessage = {
      id: `m-${Date.now()}`,
      sender: 'user',
      text: inputPrompt,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputPrompt('');

    // Simulate Agent Stream Response
    setTimeout(() => {
      const agentMsg: ChatMessage = {
        id: `m-agent-${Date.now()}`,
        sender: 'agent',
        modelUsed: selectedModelOverride === 'auto' ? 'Qwen2.5-Coder-32B' : selectedModelOverride,
        routingReason: selectedModelOverride === 'auto' ? 'auto-routed: code calculation task' : `manual override: ${selectedModelOverride}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: `Executed local sandbox analysis for prompt. Verified zero outbound traffic. All parameters within safe operating window for MRPL PSU units.`,
        citations: [
          { docName: 'Hydrocracker_Safety_Manual.pdf', page: 'Pg 88', classification: 'Internal' }
        ]
      };
      setMessages((prev) => [...prev, agentMsg]);
    }, 900);
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: isDagOpen ? '1fr 340px' : '1fr', height: 'calc(100vh - 64px)', overflow: 'hidden' }}>
      
      {/* LEFT / MAIN CHAT AREA */}
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: 'var(--bg-primary)' }}>
        
        {/* Subheader Toolbar */}
        <div style={{
          padding: '0.75rem 1.5rem',
          borderBottom: '1px solid var(--border-subtle)',
          backgroundColor: 'var(--surface-card)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span className="chip chip-amber font-mono" style={{ fontSize: '0.75rem' }}>
              Task DAG #904 Active
            </span>
            <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-main)' }}>
              CDU-II Catalyst Replacement Approval Workflow
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Model Routing: <strong style={{ color: 'var(--color-amber-primary)' }}>Auto-Multi-Model DAG</strong>
            </div>

            <button
              onClick={() => setIsDagOpen(!isDagOpen)}
              className="btn-secondary"
              style={{ fontSize: '0.78rem', padding: '0.35rem 0.65rem' }}
            >
              {isDagOpen ? <PanelRightClose size={15} /> : <PanelRight size={15} />}
              {isDagOpen ? 'Hide DAG Trace' : 'Show DAG Trace'}
            </button>
          </div>
        </div>

        {/* Streamed Messages Container */}
        <div style={{ flex: 1, padding: '1.5rem 2rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          {/* Drag & Drop Scanned PDF Upload Box */}
          <div style={{
            border: '2px dashed var(--border-strong)',
            borderRadius: 'var(--radius-lg)',
            backgroundColor: 'var(--surface-sand)',
            padding: '1rem 1.5rem',
            textAlign: 'center',
            cursor: 'pointer',
            transition: 'all 150ms ease'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
              <UploadCloud size={22} color="var(--color-amber-primary)" />
              <div>
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-main)' }}>
                  Drop Scanned Refinery Reports, P&IDs, or Photos for VLM OCR Ingestion
                </span>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Processed fully offline by local Qwen2-VL GPU model
                </div>
              </div>
            </div>
          </div>

          {messages.map((msg) => (
            <div
              key={msg.id}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: msg.sender === 'user' ? 'flex-end' : 'flex-start',
              }}
            >
              {/* Message Bubble */}
              <div style={{
                maxWidth: '82%',
                backgroundColor: msg.sender === 'user' ? 'var(--color-amber-primary)' : 'var(--surface-card)',
                color: msg.sender === 'user' ? '#FFFFFF' : 'var(--text-main)',
                border: msg.sender === 'user' ? 'none' : '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-lg)',
                padding: '1.1rem 1.25rem',
                boxShadow: 'var(--shadow-sm)'
              }}>
                {/* Agent Header Routing Pill */}
                {msg.sender === 'agent' && (
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.2rem 0.6rem',
                    borderRadius: '9999px',
                    backgroundColor: 'var(--color-amber-tint)',
                    border: '1px solid rgba(194, 102, 27, 0.2)',
                    marginBottom: '0.75rem',
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    color: 'var(--color-amber-primary)'
                  }} className="font-mono">
                    <Cpu size={12} />
                    Answered by {msg.modelUsed} • {msg.routingReason}
                  </div>
                )}

                <div style={{ fontSize: '0.9rem', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
                  {msg.text}
                </div>

                {/* Attachments if any */}
                {msg.attachments && (
                  <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem' }}>
                    {msg.attachments.map((file) => (
                      <span key={file} style={{
                        fontSize: '0.75rem',
                        padding: '0.25rem 0.6rem',
                        borderRadius: '6px',
                        backgroundColor: 'rgba(255, 255, 255, 0.2)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem'
                      }}>
                        <FileText size={13} /> {file}
                      </span>
                    ))}
                  </div>
                )}

                {/* RAG Citations */}
                {msg.citations && (
                  <div style={{ marginTop: '0.9rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)' }}>
                    <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.4rem', textTransform: 'uppercase' }}>
                      Grounded In Local Vector Index:
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {msg.citations.map((cite) => (
                        <button
                          key={cite.docName}
                          onClick={() => setSelectedCitation(cite)}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.4rem',
                            padding: '0.25rem 0.6rem',
                            borderRadius: '6px',
                            backgroundColor: 'var(--color-amber-light)',
                            border: '1px solid var(--border-strong)',
                            color: 'var(--color-amber-primary)',
                            fontSize: '0.73rem',
                            fontWeight: 600,
                            cursor: 'pointer'
                          }}
                        >
                          <BookOpen size={12} />
                          <span>{cite.docName}</span>
                          <span style={{ opacity: 0.7 }}>({cite.page})</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Human Approval Interrupt Card */}
              {msg.approvalCard && (
                <div style={{ width: '82%', marginTop: '0.5rem' }}>
                  <HumanApprovalCard
                    id={msg.approvalCard.id}
                    taskTitle={msg.approvalCard.taskTitle}
                    draftSummary={msg.approvalCard.summary}
                    classification={msg.approvalCard.classification}
                    onApprove={(_id, _notes) => {
                      setDagNodes((prev) =>
                        prev.map((n) =>
                          n.id === 'step-5' ? { ...n, status: 'complete', details: 'Approved & Signed by Er. R. Sharma' } : n
                        )
                      );
                    }}
                    onReject={(_id, _reason) => {
                      setDagNodes((prev) =>
                        prev.map((n) =>
                          n.id === 'step-5' ? { ...n, status: 'pending', details: 'Redraft requested by engineer' } : n
                        )
                      );
                    }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSendMessage} style={{
          padding: '1rem 1.5rem',
          borderTop: '1px solid var(--border-subtle)',
          backgroundColor: 'var(--surface-card)'
        }}>
          <div style={{
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-strong)',
            backgroundColor: 'var(--bg-primary)',
            padding: '0.65rem 0.85rem',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <textarea
              value={inputPrompt}
              onChange={(e) => setInputPrompt(e.target.value)}
              placeholder="Ask agent to draft approval notes, analyze P&ID scans, or run python calculations..."
              rows={2}
              style={{
                width: '100%',
                border: 'none',
                backgroundColor: 'transparent',
                color: 'var(--text-main)',
                fontSize: '0.88rem',
                outline: 'none',
                resize: 'none',
                fontFamily: 'var(--font-sans)'
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage(e);
                }
              }}
            />

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.5rem', borderTop: '1px solid var(--border-subtle)' }}>
              {/* Left Controls: Attach & Model Override Dropdown */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <button type="button" className="btn-secondary" style={{ padding: '0.35rem 0.65rem', fontSize: '0.78rem' }}>
                  <Paperclip size={14} /> Attach File
                </button>

                {/* Model Override Dropdown */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Model Override:</span>
                  <select
                    value={selectedModelOverride}
                    onChange={(e) => setSelectedModelOverride(e.target.value)}
                    style={{
                      padding: '0.3rem 0.5rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-subtle)',
                      backgroundColor: 'var(--surface-sand)',
                      color: 'var(--text-main)',
                      fontSize: '0.75rem',
                      fontFamily: 'var(--font-mono)',
                      outline: 'none'
                    }}
                  >
                    <option value="auto">✨ Auto-Select Router (Recommended)</option>
                    <option value="Qwen3-32B-Instruct">Qwen3-32B (Reasoning)</option>
                    <option value="Qwen2.5-Coder-32B">Qwen2.5-Coder (Sandbox Math)</option>
                    <option value="DeepSeek-R1-Distill">DeepSeek-R1 (DAG Logic)</option>
                    <option value="Qwen2-VL-72B-Vision">Qwen2-VL (VLM OCR)</option>
                  </select>
                </div>
              </div>

              {/* Right Control: Send */}
              <button type="submit" className="btn-primary" style={{ padding: '0.45rem 1.1rem', fontSize: '0.85rem' }}>
                Send <Send size={14} />
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* RIGHT SIDEBAR: LIVE DAG EXECUTION TRACE */}
      {isDagOpen && (
        <div style={{ borderLeft: '1px solid var(--border-subtle)', height: '100%', overflowY: 'auto' }}>
          <AgentDagTrace nodes={dagNodes} />
        </div>
      )}

      {/* Citation Preview Modal */}
      {selectedCitation && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(35, 31, 27, 0.65)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 100
        }}>
          <div style={{
            width: '90%',
            maxWidth: '650px',
            backgroundColor: 'var(--surface-card)',
            border: '1px solid var(--border-strong)',
            borderRadius: 'var(--radius-xl)',
            padding: '1.75rem',
            boxShadow: 'var(--shadow-lg)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <BookOpen size={20} color="var(--color-amber-primary)" />
                <h3 style={{ fontSize: '1.1rem', color: 'var(--text-main)' }}>
                  Citation Preview: {selectedCitation.docName}
                </h3>
              </div>
              <button onClick={() => setSelectedCitation(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                <X size={20} />
              </button>
            </div>

            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
              Location: <strong>{selectedCitation.page}</strong> • Classification: <strong style={{ color: 'var(--color-terracotta)' }}>{selectedCitation.classification}</strong>
            </div>

            <div style={{
              backgroundColor: 'var(--bg-primary)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              padding: '1rem',
              fontSize: '0.85rem',
              color: 'var(--text-main)',
              lineHeight: 1.6,
              fontFamily: 'var(--font-mono)'
            }}>
              "Section 3.2: Differential Pressure telemetry across Catalyst Bed 2 indicated steady ramp from 1.80 bar to 2.45 bar over operating cycle. Recommended action: schedule catalyst changeout during Q3 shutdown to maintain HGO yield."
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.25rem' }}>
              <button onClick={() => setSelectedCitation(null)} className="btn-secondary">
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
