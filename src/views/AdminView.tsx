import React, { useState } from 'react';
import { Cpu, Plus, FileCode } from 'lucide-react';

export const AdminView: React.FC = () => {
  const [models, setModels] = useState([
    {
      id: 'M1',
      name: 'Qwen3-32B-Instruct',
      tags: ['Reasoning', 'RAG Synthesis', 'Long Context'],
      vram: '22.4 GB',
      status: 'Resident',
      fallback: 'Qwen2.5-14B',
      quant: 'Q4_K_M',
      gpuCard: 'GPU #0 (NVIDIA H100)'
    },
    {
      id: 'M2',
      name: 'Qwen2.5-Coder-32B',
      tags: ['Code Execution', 'Math', 'Refinery Scripts'],
      vram: '21.8 GB',
      status: 'Resident',
      fallback: 'Llama-3.1-8B-Code',
      quant: 'Q8_0',
      gpuCard: 'GPU #1 (NVIDIA H100)'
    },
    {
      id: 'M3',
      name: 'DeepSeek-R1-Distill-Qwen-32B',
      tags: ['DAG Step Solver', 'Logic Validation'],
      vram: '24.1 GB',
      status: 'Resident',
      fallback: 'Qwen3-32B-Instruct',
      quant: 'FP16',
      gpuCard: 'GPU #2 (NVIDIA H100)'
    },
    {
      id: 'M4',
      name: 'Qwen2-VL-72B-Instruct',
      tags: ['Scanned PDF OCR', 'P&ID Vision', 'Gauge Reading'],
      vram: '48.0 GB',
      status: 'Swapped-Out',
      fallback: 'Local Tesseract OCR Engine',
      quant: 'Q4_K_M',
      gpuCard: 'Disk NVMe Swap'
    }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newModel, setNewModel] = useState({
    name: 'Llama-3.3-70B-Instruct-Local',
    vram: '42.0 GB',
    capabilities: 'Strategic Analysis, Complex Planning',
    fallback: 'Qwen3-32B-Instruct',
    manifestYaml: `model_name: Llama-3.3-70B-Instruct-Local
quantization: Q4_K_M
context_window: 128000
gpu_allocation:
  min_vram_gb: 42
  preferred_device: "cuda:3"
routing_metadata:
  tags: ["strategic_planning", "long_doc"]
  fallback_chain: ["Qwen3-32B-Instruct"]`
  });

  const handleAddModel = (e: React.FormEvent) => {
    e.preventDefault();
    setModels((prev) => [
      ...prev,
      {
        id: `M${prev.length + 1}`,
        name: newModel.name,
        tags: newModel.capabilities.split(',').map((s) => s.trim()),
        vram: newModel.vram,
        status: 'Resident',
        fallback: newModel.fallback,
        quant: 'Q4_K_M',
        gpuCard: 'GPU #3 (NVIDIA H100)'
      }
    ]);
    setShowAddForm(false);
  };

  return (
    <div style={{ padding: '1.5rem 2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ fontSize: '1.2rem', color: 'var(--text-main)', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Cpu size={22} color="var(--color-amber-primary)" />
            Model Registry & On-Premise GPU VRAM Allocator
          </h2>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            Plug-and-Play Local Weight Management • 320GB Total VRAM Pool Across 4x H100 GPUs
          </div>
        </div>

        <button onClick={() => setShowAddForm(!showAddForm)} className="btn-primary" style={{ fontSize: '0.85rem' }}>
          <Plus size={16} /> Register New Local Model (YAML)
        </button>
      </div>

      {/* VRAM Pool Summary Bar */}
      <div style={{
        backgroundColor: 'var(--surface-card)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)',
        padding: '1.25rem',
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '1rem',
        boxShadow: 'var(--shadow-sm)'
      }}>
        <div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
            TOTAL VRAM POOL
          </div>
          <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '0.2rem' }} className="font-mono">
            320 GB H100
          </div>
        </div>
        <div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
            CURRENT VRAM ALLOCATED
          </div>
          <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-amber-primary)', marginTop: '0.2rem' }} className="font-mono">
            68.3 GB (21.3%)
          </div>
        </div>
        <div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
            GPU RESIDENT MODELS
          </div>
          <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-olive)', marginTop: '0.2rem' }} className="font-mono">
            3 Models Active
          </div>
        </div>
        <div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
            FALLBACK HEALTH
          </div>
          <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-olive)', marginTop: '0.2rem' }} className="font-mono">
            100% Chain Ready
          </div>
        </div>
      </div>

      {/* Model Registration Manifest Drawer/Form */}
      {showAddForm && (
        <div style={{
          backgroundColor: 'var(--surface-card)',
          border: '2px solid var(--color-amber-primary)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.5rem',
          boxShadow: 'var(--shadow-md)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1.1rem', color: 'var(--color-amber-primary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <FileCode size={18} /> Register Model via Plug-and-Play YAML Manifest
            </h3>
            <button onClick={() => setShowAddForm(false)} className="btn-secondary" style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem' }}>
              Cancel
            </button>
          </div>

          <form onSubmit={handleAddModel} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
            <div>
              <div style={{ marginBottom: '0.85rem' }}>
                <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.3rem' }}>
                  Model Weight Identifier
                </label>
                <input
                  type="text"
                  value={newModel.name}
                  onChange={(e) => setNewModel({ ...newModel, name: e.target.value })}
                  style={{ width: '100%', padding: '0.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-main)', fontSize: '0.85rem' }}
                />
              </div>

              <div style={{ marginBottom: '0.85rem' }}>
                <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.3rem' }}>
                  Estimated VRAM Requirement
                </label>
                <input
                  type="text"
                  value={newModel.vram}
                  onChange={(e) => setNewModel({ ...newModel, vram: e.target.value })}
                  style={{ width: '100%', padding: '0.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-main)', fontSize: '0.85rem' }}
                />
              </div>

              <div style={{ marginBottom: '0.85rem' }}>
                <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.3rem' }}>
                  Fallback Model in Chain
                </label>
                <input
                  type="text"
                  value={newModel.fallback}
                  onChange={(e) => setNewModel({ ...newModel, fallback: e.target.value })}
                  style={{ width: '100%', padding: '0.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-main)', fontSize: '0.85rem' }}
                />
              </div>

              <button type="submit" className="btn-primary" style={{ marginTop: '0.5rem' }}>
                Confirm Manifest & Load into Registry
              </button>
            </div>

            <div>
              <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.3rem' }}>
                YAML Manifest Preview
              </label>
              <textarea
                value={newModel.manifestYaml}
                onChange={(e) => setNewModel({ ...newModel, manifestYaml: e.target.value })}
                rows={10}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-subtle)',
                  backgroundColor: 'var(--bg-primary)',
                  color: 'var(--color-amber-primary)',
                  fontSize: '0.8rem',
                  fontFamily: 'var(--font-mono)',
                  outline: 'none',
                  resize: 'none'
                }}
              />
            </div>
          </form>
        </div>
      )}

      {/* Model Registry Table */}
      <div className="card-warm">
        <h3 style={{ fontSize: '1.05rem', color: 'var(--text-main)', marginBottom: '1rem' }}>
          Registered On-Premise Model Weights
        </h3>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-strong)', color: 'var(--text-muted)' }}>
                <th style={{ padding: '0.75rem 0.5rem' }}>MODEL NAME</th>
                <th style={{ padding: '0.75rem 0.5rem' }}>CAPABILITIES TAGS</th>
                <th style={{ padding: '0.75rem 0.5rem' }}>VRAM FOOTPRINT</th>
                <th style={{ padding: '0.75rem 0.5rem' }}>RESIDENCY STATUS</th>
                <th style={{ padding: '0.75rem 0.5rem' }}>FALLBACK CHAIN</th>
                <th style={{ padding: '0.75rem 0.5rem' }}>DEVICE</th>
              </tr>
            </thead>
            <tbody>
              {models.map((m) => (
                <tr key={m.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <td style={{ padding: '0.85rem 0.5rem', fontWeight: 600, color: 'var(--text-main)' }}>
                    {m.name}
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 400 }} className="font-mono">
                      Quant: {m.quant}
                    </div>
                  </td>
                  <td style={{ padding: '0.85rem 0.5rem' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                      {m.tags.map((t) => (
                        <span key={t} className="chip chip-amber" style={{ fontSize: '0.65rem' }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td style={{ padding: '0.85rem 0.5rem', fontWeight: 600 }} className="font-mono">
                    {m.vram}
                  </td>
                  <td style={{ padding: '0.85rem 0.5rem' }}>
                    <span className={`chip ${m.status === 'Resident' ? 'chip-olive' : 'chip-grey'}`} style={{ fontSize: '0.7rem' }}>
                      {m.status}
                    </span>
                  </td>
                  <td style={{ padding: '0.85rem 0.5rem', color: 'var(--text-secondary)' }} className="font-mono">
                    ↳ {m.fallback}
                  </td>
                  <td style={{ padding: '0.85rem 0.5rem', color: 'var(--text-muted)' }} className="font-mono">
                    {m.gpuCard}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
