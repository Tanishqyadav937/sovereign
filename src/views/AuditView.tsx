import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Key, 
  CheckCircle2, 
  Hash
} from 'lucide-react';
import { EgressGraph } from '../components/EgressGraph';

export const AuditView: React.FC = () => {
  const [ledgerEntries] = useState([
    {
      id: 'BLOCK-904',
      timestamp: '2026-08-24 10:15:02 UTC',
      event: 'HUMAN_APPROVAL_SIGNED',
      actor: 'Er. R. Sharma (Chief Analyst)',
      prevHash: '0x8f4b...1a9e',
      blockHash: '0x3c9e...77d2',
      details: 'Task #904 CDU-II Catalyst Replacement Approval signed & appended.',
      status: 'VERIFIED'
    },
    {
      id: 'BLOCK-903',
      timestamp: '2026-08-24 10:14:38 UTC',
      event: 'SANDBOX_EXECUTION_COMPLETED',
      actor: 'Qwen2.5-Coder-32B (Local)',
      prevHash: '0x7a12...88cc',
      blockHash: '0x8f4b...1a9e',
      details: 'Executed cdu_pressure_model.py. 0 outbound network calls made.',
      status: 'VERIFIED'
    },
    {
      id: 'BLOCK-902',
      timestamp: '2026-08-24 10:14:12 UTC',
      event: 'VLM_OCR_INSPECTION_COMMITTED',
      actor: 'Qwen2-VL-72B (Local)',
      prevHash: '0x55ee...99aa',
      blockHash: '0x7a12...88cc',
      details: 'Scanned PDF MRPL-2026-X4 digitized. Gauge delta P extracted.',
      status: 'VERIFIED'
    },
    {
      id: 'BLOCK-901',
      timestamp: '2026-08-24 10:00:00 UTC',
      event: 'HARDWARE_WEIGHT_CHECKSUM_VALIDATED',
      actor: 'PCIe Secure Enclave',
      prevHash: '0x0000...0000',
      blockHash: '0x55ee...99aa',
      details: 'Validated SHA-256 weight checksums for all resident GPU models.',
      status: 'VERIFIED'
    }
  ]);

  const modelChecksums = [
    { name: 'Qwen3-32B-Instruct.gguf', hash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855', status: 'VALIDATED' },
    { name: 'Qwen2.5-Coder-32B-Q8.gguf', hash: '8743b52063cd84097a65d1633f5c74f5', status: 'VALIDATED' },
    { name: 'DeepSeek-R1-Distill-Qwen-32B.gguf', hash: 'a1b2c3d4e5f67890123456789abcdef0', status: 'VALIDATED' },
    { name: 'Qwen2-VL-72B-Instruct.gguf', hash: '9f8e7d6c5b4a32100123456789abcdef', status: 'VALIDATED' },
  ];

  return (
    <div style={{
      backgroundColor: '#1C1916',
      color: '#F4EFEA',
      minHeight: 'calc(100vh - 64px)',
      padding: '1.5rem 2rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem',
      fontFamily: 'var(--font-mono)'
    }}>
      
      {/* Control Room Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #3E362F', paddingBottom: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ padding: '0.4rem', borderRadius: '8px', backgroundColor: 'rgba(110, 139, 61, 0.2)', color: '#8AA754' }}>
              <ShieldCheck size={24} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#F4EFEA', margin: 0, fontFamily: 'var(--font-serif)' }}>
                SOVEREIGNTY & AUDIT CONTROL ROOM
              </h2>
              <div style={{ fontSize: '0.78rem', color: '#8E8274' }}>
                Hardware Cryptographic Proof Layer • Zero Outbound Telemetry Audit
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div className="chip chip-olive font-mono" style={{ fontSize: '0.8rem', padding: '0.35rem 0.85rem' }}>
            <CheckCircle2 size={15} /> Tamper-Evident Ledger Integrity: 100% VERIFIED
          </div>
        </div>
      </div>

      {/* 1. CENTRAL LIVE NETWORK EGRESS MONITOR (THE PROOF COMPONENT) */}
      <div>
        <EgressGraph />
      </div>

      {/* 2. SPLIT ROW: HASH-CHAINED LEDGER & MODEL WEIGHT CHECKSUMS */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: '1.5rem' }}>
        
        {/* Hash-Chained Audit Ledger Viewer */}
        <div style={{
          backgroundColor: '#231F1B',
          border: '1px solid #3E362F',
          borderRadius: 'var(--radius-lg)',
          padding: '1.25rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Hash size={18} color="#D97B2E" />
              <h3 style={{ fontSize: '1rem', color: '#F4EFEA' }}>
                Tamper-Evident SHA-256 Audit Ledger
              </h3>
            </div>
            <span style={{ fontSize: '0.72rem', color: '#8E8274' }}>
              Cryptographically Linked Blocks
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '360px', overflowY: 'auto' }}>
            {ledgerEntries.map((block) => (
              <div key={block.id} style={{
                backgroundColor: '#1C1916',
                border: '1px solid #3E362F',
                borderRadius: '8px',
                padding: '0.85rem 1rem',
                fontSize: '0.78rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ color: '#D97B2E', fontWeight: 700 }}>{block.id}</span>
                    <span style={{ color: '#F4EFEA', fontWeight: 600 }}>{block.event}</span>
                  </div>
                  <span style={{ color: '#8AA754', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <CheckCircle2 size={12} /> {block.status}
                  </span>
                </div>

                <div style={{ color: '#C4B9AA', marginBottom: '0.4rem' }}>{block.details}</div>

                <div style={{ fontSize: '0.7rem', color: '#8E8274', display: 'flex', justifyContent: 'space-between', paddingTop: '0.35rem', borderTop: '1px solid #2C2621' }}>
                  <span>Actor: {block.actor}</span>
                  <span>Hash: {block.blockHash}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Model Weight Checksum Verification Status List */}
        <div style={{
          backgroundColor: '#231F1B',
          border: '1px solid #3E362F',
          borderRadius: 'var(--radius-lg)',
          padding: '1.25rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Key size={18} color="#8AA754" />
              <h3 style={{ fontSize: '1rem', color: '#F4EFEA' }}>
                Model Weight Checksums
              </h3>
            </div>
            <span style={{ fontSize: '0.72rem', color: '#8AA754' }}>
              4 Models Verified
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {modelChecksums.map((m) => (
              <div key={m.name} style={{
                backgroundColor: '#1C1916',
                border: '1px solid #3E362F',
                borderRadius: '8px',
                padding: '0.75rem 0.85rem',
                fontSize: '0.75rem'
              }}>
                <div style={{ color: '#F4EFEA', fontWeight: 600, marginBottom: '0.2rem' }}>{m.name}</div>
                <div style={{ fontSize: '0.68rem', color: '#8E8274', wordBreak: 'break-all' }}>
                  SHA256: {m.hash}
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.3rem' }}>
                  <span style={{ color: '#8AA754', fontSize: '0.68rem', fontWeight: 700 }}>
                    ✓ Weight Integrity Confirmed
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
