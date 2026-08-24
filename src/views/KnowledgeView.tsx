import React, { useState } from 'react';
import { 
  Database, 
  Filter, 
  Grid, 
  List as ListIcon, 
  Image as ImageIcon, 
  Eye, 
  Check
} from 'lucide-react';

export const KnowledgeView: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedDoc, setSelectedDoc] = useState<any | null>(null);
  const [filterClass, setFilterClass] = useState<string>('all');

  const documents = [
    {
      id: 'DOC-101',
      title: 'CDU-II Scanned Pressure Gauge Technical Log (PDF Scan)',
      type: 'PDF Scan (VLM Ingested)',
      classification: 'Confidential',
      chipStyle: 'chip-terracotta',
      dept: 'Refinery Operations',
      date: '2026-08-20',
      size: '14.2 MB',
      ocrConfidence: '98.4%',
      extractedFields: [
        { field: 'Unit ID', value: 'CDU-II Bed 2', status: 'high' },
        { field: 'Max Delta P', value: '2.45 Bar', status: 'high' },
        { field: 'Exotherm Temp', value: '382 °C', status: 'low', note: 'Handwritten digit low confidence' },
        { field: 'Inspector Sign', value: 'Verified (Er. Sharma)', status: 'high' }
      ]
    },
    {
      id: 'DOC-102',
      title: 'MRPL Environmental Emission Standards 2026 Guidelines',
      type: 'DOCX Manual',
      classification: 'Public',
      chipStyle: 'chip-olive',
      dept: 'HSE & Compliance',
      date: '2026-07-15',
      size: '4.8 MB',
      ocrConfidence: '100%',
      extractedFields: [
        { field: 'SOx Limit', value: '450 mg/Nm³', status: 'high' },
        { field: 'NOx Limit', value: '300 mg/Nm³', status: 'high' }
      ]
    },
    {
      id: 'DOC-103',
      title: 'Hydrocracker Phase III P&ID Engineering Blueprint Scan',
      type: 'P&ID Blueprint Photo',
      classification: 'Board Confidential',
      chipStyle: 'chip-terracotta',
      dept: 'Projects & Engg',
      date: '2026-08-11',
      size: '28.5 MB',
      ocrConfidence: '96.2%',
      extractedFields: [
        { field: 'Valve Tag', value: 'XV-402A', status: 'high' },
        { field: 'Line Rating', value: 'ANSI 600#', status: 'low', note: 'Faded print reading' }
      ]
    },
    {
      id: 'DOC-104',
      title: 'MRPL Q3 Turnaround Budget Allocation Note',
      type: 'Spreadsheet XLSX',
      classification: 'Internal PSU',
      chipStyle: 'chip-amber',
      dept: 'Finance & Accounts',
      date: '2026-08-01',
      size: '2.1 MB',
      ocrConfidence: '100%',
      extractedFields: [
        { field: 'Total Capex', value: '₹42.5 Crore', status: 'high' }
      ]
    }
  ];

  const filteredDocs = filterClass === 'all' 
    ? documents 
    : documents.filter(d => d.classification.toLowerCase().includes(filterClass.toLowerCase()));

  return (
    <div style={{ padding: '1.5rem 2rem', display: 'flex', gap: '1.5rem', height: 'calc(100vh - 64px)', overflow: 'hidden' }}>
      
      {/* FILTER SIDEBAR */}
      <div style={{
        width: '240px',
        backgroundColor: 'var(--surface-card)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)',
        padding: '1.25rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.25rem'
      }}>
        <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Filter size={16} color="var(--color-amber-primary)" />
          Document Filters
        </div>

        {/* Classification Filter */}
        <div>
          <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.4rem', textTransform: 'uppercase' }}>
            Sensitivity Tag
          </label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            {['all', 'Public', 'Internal', 'Confidential', 'Board'].map((cls) => (
              <button
                key={cls}
                onClick={() => setFilterClass(cls)}
                style={{
                  textAlign: 'left',
                  padding: '0.4rem 0.65rem',
                  borderRadius: 'var(--radius-sm)',
                  border: 'none',
                  backgroundColor: filterClass === cls ? 'var(--color-amber-light)' : 'transparent',
                  color: filterClass === cls ? 'var(--color-amber-primary)' : 'var(--text-secondary)',
                  fontWeight: filterClass === cls ? 600 : 500,
                  fontSize: '0.8rem',
                  cursor: 'pointer'
                }}
              >
                {cls === 'all' ? 'All Classifications' : cls}
              </button>
            ))}
          </div>
        </div>

        {/* Department Filter */}
        <div>
          <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.4rem', textTransform: 'uppercase' }}>
            Department
          </label>
          <select style={{
            width: '100%',
            padding: '0.4rem',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-subtle)',
            backgroundColor: 'var(--bg-primary)',
            color: 'var(--text-main)',
            fontSize: '0.8rem'
          }}>
            <option>All Refinery Departments</option>
            <option>Refinery Operations</option>
            <option>HSE & Compliance</option>
            <option>Projects & Engineering</option>
            <option>Finance & Accounts</option>
          </select>
        </div>

        {/* Source Type Filter */}
        <div>
          <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.4rem', textTransform: 'uppercase' }}>
            Ingestion Source
          </label>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
            <label><input type="checkbox" defaultChecked /> Scanned PDF Blueprints</label>
            <label><input type="checkbox" defaultChecked /> Handwritten Gauge Photos</label>
            <label><input type="checkbox" defaultChecked /> DOCX Specifications</label>
          </div>
        </div>
      </div>

      {/* MAIN DOCUMENT EXPLORER CONTENT */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.25rem', overflowY: 'auto' }}>
        
        {/* Header Toolbar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h2 style={{ fontSize: '1.15rem', color: 'var(--text-main)', margin: 0 }}>
              On-Premise Knowledge Base & Vector Index
            </h2>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              100% Vectorized Local Embedding Index • Qwen2-VL Extraction Active
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {/* View Mode Toggle */}
            <div style={{
              display: 'flex',
              backgroundColor: 'var(--surface-sand)',
              padding: '0.2rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-subtle)'
            }}>
              <button
                onClick={() => setViewMode('grid')}
                style={{
                  padding: '0.35rem 0.6rem',
                  border: 'none',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: viewMode === 'grid' ? 'var(--surface-card)' : 'transparent',
                  color: viewMode === 'grid' ? 'var(--color-amber-primary)' : 'var(--text-muted)',
                  cursor: 'pointer'
                }}
              >
                <Grid size={16} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                style={{
                  padding: '0.35rem 0.6rem',
                  border: 'none',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: viewMode === 'list' ? 'var(--surface-card)' : 'transparent',
                  color: viewMode === 'list' ? 'var(--color-amber-primary)' : 'var(--text-muted)',
                  cursor: 'pointer'
                }}
              >
                <ListIcon size={16} />
              </button>
            </div>

            <button className="btn-primary" style={{ fontSize: '0.82rem', padding: '0.45rem 0.95rem' }}>
              <Database size={15} /> Ingest New Document
            </button>
          </div>
        </div>

        {/* Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: viewMode === 'grid' ? 'repeat(auto-fill, minmax(300px, 1fr))' : '1fr',
          gap: '1.25rem'
        }}>
          {filteredDocs.map((doc) => (
            <div
              key={doc.id}
              className="card-warm"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                cursor: 'pointer'
              }}
              onClick={() => setSelectedDoc(doc)}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <span className={`chip ${doc.chipStyle}`} style={{ fontSize: '0.7rem' }}>
                    {doc.classification}
                  </span>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }} className="font-mono">
                    OCR: {doc.ocrConfidence}
                  </span>
                </div>

                <h3 style={{ fontSize: '0.98rem', color: 'var(--text-main)', marginBottom: '0.4rem', lineHeight: 1.35 }}>
                  {doc.title}
                </h3>

                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.85rem' }}>
                  Dept: <strong>{doc.dept}</strong> • {doc.type}
                </div>
              </div>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingTop: '0.75rem',
                borderTop: '1px solid var(--border-subtle)',
                fontSize: '0.72rem',
                color: 'var(--text-muted)'
              }}>
                <span>{doc.date}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedDoc(doc);
                  }}
                  className="btn-secondary"
                  style={{ fontSize: '0.72rem', padding: '0.25rem 0.6rem' }}
                >
                  <Eye size={12} /> Inspect OCR
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* OCR SIDE-BY-SIDE VERIFICATION MODAL */}
      {selectedDoc && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(35, 31, 27, 0.75)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 100,
          padding: '2rem'
        }}>
          <div style={{
            width: '100%',
            maxWidth: '1100px',
            maxHeight: '90vh',
            backgroundColor: 'var(--surface-card)',
            border: '1px solid var(--border-strong)',
            borderRadius: 'var(--radius-xl)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            boxShadow: 'var(--shadow-lg)'
          }}>
            {/* Modal Header */}
            <div style={{
              padding: '1.25rem 1.5rem',
              borderBottom: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div>
                <h3 style={{ fontSize: '1.15rem', color: 'var(--text-main)', margin: 0 }}>
                  Side-by-Side OCR / VLM Ingestion Verification
                </h3>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Document: <strong>{selectedDoc.title}</strong> ({selectedDoc.classification})
                </div>
              </div>

              <button onClick={() => setSelectedDoc(null)} className="btn-secondary" style={{ padding: '0.4rem 0.8rem' }}>
                Close Inspection
              </button>
            </div>

            {/* Split Screen View */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', flex: 1, overflow: 'hidden' }}>
              
              {/* Left Pane: Original Scanned PDF Preview */}
              <div style={{
                padding: '1.5rem',
                borderRight: '1px solid var(--border-subtle)',
                backgroundColor: '#1C1916',
                color: '#FAF6EF',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <div style={{
                  width: '90%',
                  height: '340px',
                  borderRadius: '8px',
                  border: '2px dashed #443A31',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#2A241F',
                  padding: '1rem',
                  textAlign: 'center'
                }}>
                  <ImageIcon size={48} color="#2A5CE0" />
                  <div style={{ fontSize: '0.9rem', fontWeight: 600, marginTop: '0.75rem', color: '#F4EFEA' }}>
                    [Original Scanned PDF Blueprint Page 14]
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#8E8274', marginTop: '0.3rem' }}>
                    Resolution: 300 DPI • Timestamped 2026-08-20
                  </div>
                  <span className="chip chip-amber font-mono" style={{ marginTop: '1rem', fontSize: '0.7rem' }}>
                    Visual Embedding Layer Active
                  </span>
                </div>
              </div>

              {/* Right Pane: VLM OCR Extraction Confidence Highlights */}
              <div style={{ padding: '1.5rem', overflowY: 'auto', backgroundColor: 'var(--bg-primary)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <h4 style={{ fontSize: '1rem', color: 'var(--text-main)' }}>
                    Extracted Structural Key-Values
                  </h4>
                  <span className="chip chip-olive font-mono" style={{ fontSize: '0.7rem' }}>
                    Overall Confidence: {selectedDoc.ocrConfidence}
                  </span>
                </div>

                <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                  Fields marked <span style={{ color: 'var(--color-olive)', fontWeight: 700 }}>high-confidence</span> exceed 98% OCR accuracy. Fields marked <span style={{ color: 'var(--color-terracotta)', fontWeight: 700 }}>low-confidence</span> require engineer verification.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  {selectedDoc.extractedFields.map((f: any) => (
                    <div
                      key={f.field}
                      style={{
                        padding: '0.85rem 1rem',
                        borderRadius: 'var(--radius-md)',
                        backgroundColor: 'var(--surface-card)',
                        border: '1px solid var(--border-subtle)'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                          <span style={{
                            width: '6px',
                            height: '6px',
                            borderRadius: '50%',
                            backgroundColor: f.status === 'high' ? 'var(--color-olive)' : 'var(--color-terracotta)',
                            flexShrink: 0
                          }} />
                          {f.field}
                        </span>
                        <span className={`chip ${f.status === 'high' ? 'chip-olive' : 'chip-terracotta'}`} style={{ fontSize: '0.65rem' }}>
                          {f.status === 'high' ? 'High Confidence' : 'Review Needed'}
                        </span>
                      </div>
                      <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '0.2rem' }}>
                        {f.value}
                      </div>
                      {f.note && (
                        <div style={{ fontSize: '0.72rem', color: 'var(--color-terracotta)', marginTop: '0.3rem' }}>
                          ⚠️ {f.note}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.75rem' }}>
                  <button className="btn-primary" style={{ flex: 1, justifyContent: 'center', fontSize: '0.85rem' }}>
                    <Check size={16} /> Confirm & Commit Vector Extract
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
