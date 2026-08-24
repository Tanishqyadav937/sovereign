import React, { useState } from 'react';
import { Check, Edit3, XCircle, ShieldAlert, FileText, ChevronDown, ChevronUp } from 'lucide-react';

interface HumanApprovalCardProps {
  id: string;
  taskTitle: string;
  draftSummary: string;
  classification: string;
  onApprove: (id: string, notes: string) => void;
  onReject: (id: string, reason: string) => void;
}

export const HumanApprovalCard: React.FC<HumanApprovalCardProps> = ({
  id,
  taskTitle,
  draftSummary,
  classification,
  onApprove,
  onReject
}) => {
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [draftContent, setDraftContent] = useState<string>(draftSummary);
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const [actionDone, setActionDone] = useState<'approved' | 'rejected' | null>(null);

  if (actionDone === 'approved') {
    return (
      <div style={{
        backgroundColor: 'var(--color-olive-tint)',
        border: '1px solid var(--color-olive)',
        borderRadius: 'var(--radius-md)',
        padding: '0.85rem 1.1rem',
        margin: '1rem 0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <div style={{ padding: '0.3rem', borderRadius: '50%', backgroundColor: 'var(--color-olive)', color: '#FFF' }}>
            <Check size={14} />
          </div>
          <div>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-olive)' }}>
              Human Approval Granted & Cryptographically Signed
            </div>
            <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
              Task "{taskTitle}" authorized by Er. R. Sharma (Chief Refinery Analyst)
            </div>
          </div>
        </div>
        <span className="chip chip-olive font-mono" style={{ fontSize: '0.7rem' }}>
          Audit Hash Saved
        </span>
      </div>
    );
  }

  if (actionDone === 'rejected') {
    return (
      <div style={{
        backgroundColor: 'var(--color-terracotta-tint)',
        border: '1px solid var(--color-terracotta)',
        borderRadius: 'var(--radius-md)',
        padding: '0.85rem 1.1rem',
        margin: '1rem 0',
        display: 'flex',
        alignItems: 'center',
        gap: '0.6rem'
      }}>
        <XCircle size={18} color="var(--color-terracotta)" />
        <div>
          <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-terracotta)' }}>
            Human Approval Declined — Task Halted
          </div>
          <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
            Draft rejected. Feedback logged into audit ledger.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      backgroundColor: 'var(--color-terracotta-light)',
      border: '2px solid var(--color-terracotta)',
      borderRadius: 'var(--radius-lg)',
      padding: '1.1rem 1.25rem',
      margin: '1.25rem 0',
      boxShadow: '0 4px 20px rgba(179, 38, 30, 0.12)',
      transition: 'all 200ms ease'
    }}>
      {/* Card Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <div style={{
            padding: '0.4rem',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--color-terracotta)',
            color: '#FFFFFF'
          }}>
            <ShieldAlert size={20} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--color-terracotta)' }}>
                HUMAN-IN-THE-LOOP CHECKPOINT REQUIRED
              </span>
              <span className="chip chip-terracotta font-mono" style={{ fontSize: '0.68rem' }}>
                {classification}
              </span>
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              Safety & Regulatory Approval needed before finalizing output for PSU archives.
            </div>
          </div>
        </div>

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
        >
          {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
      </div>

      {/* Draft Details */}
      {isExpanded && (
        <div style={{ marginTop: '0.9rem' }}>
          <div style={{
            fontSize: '0.8rem',
            fontWeight: 600,
            color: 'var(--text-main)',
            marginBottom: '0.4rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem'
          }}>
            <FileText size={14} color="var(--color-terracotta)" />
            Draft Title: {taskTitle}
          </div>

          {isEditing ? (
            <textarea
              value={draftContent}
              onChange={(e) => setDraftContent(e.target.value)}
              style={{
                width: '100%',
                height: '110px',
                padding: '0.75rem',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-terracotta)',
                backgroundColor: 'var(--bg-primary)',
                color: 'var(--text-main)',
                fontSize: '0.83rem',
                fontFamily: 'var(--font-sans)',
                outline: 'none',
                resize: 'vertical'
              }}
            />
          ) : (
            <div style={{
              backgroundColor: 'var(--bg-primary)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              padding: '0.75rem 0.9rem',
              fontSize: '0.83rem',
              color: 'var(--text-main)',
              lineHeight: 1.5,
              whiteSpace: 'pre-wrap'
            }}>
              {draftContent}
            </div>
          )}

          {/* Action Buttons */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: '1rem',
            paddingTop: '0.75rem',
            borderTop: '1px solid rgba(179, 38, 30, 0.18)'
          }}>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="btn-secondary"
              style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}
            >
              <Edit3 size={14} /> {isEditing ? 'Done Editing' : 'Edit Note Content'}
            </button>

            <div style={{ display: 'flex', gap: '0.6rem' }}>
              <button
                onClick={() => {
                  setActionDone('rejected');
                  onReject(id, 'User rejected draft note');
                }}
                className="btn-secondary"
                style={{
                  fontSize: '0.82rem',
                  padding: '0.45rem 0.9rem',
                  borderColor: 'var(--color-terracotta)',
                  color: 'var(--color-terracotta)'
                }}
              >
                <XCircle size={15} /> Reject & Redraft
              </button>

              <button
                onClick={() => {
                  setActionDone('approved');
                  onApprove(id, draftContent);
                }}
                className="btn-primary"
                style={{
                  fontSize: '0.82rem',
                  padding: '0.45rem 1.1rem',
                  backgroundColor: 'var(--color-olive)',
                  borderColor: 'var(--color-olive)'
                }}
              >
                <Check size={16} /> Approve & Sign Note
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
