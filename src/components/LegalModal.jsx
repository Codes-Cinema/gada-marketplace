import React, { useEffect, useState } from 'react';
import { X, Printer } from 'lucide-react';
import { LEGAL_DOCUMENTS, LEGAL_DOCUMENT_LIST, LEGAL_LAST_UPDATED } from '../data/legalDocuments';

const h2Style = { fontSize: '24px', fontWeight: '800', color: '#0F172A', margin: '8px 0 6px' };
const h4Style = { fontSize: '16px', fontWeight: '800', color: '#0F172A', marginTop: '20px', marginBottom: '8px' };
const pStyle = { fontSize: '13px', marginBottom: '14px' };
const listStyle = { fontSize: '13px', margin: '0 0 14px', paddingLeft: '20px' };
const chipStyle = { fontSize: '12px', background: '#EFF6FF', color: '#0B4FD8', fontWeight: '800', padding: '2px 8px', borderRadius: '8px' };

function LegalDocument({ doc }) {
  return (
    <div>
      <span style={chipStyle}>{doc.kicker}</span>
      <h2 style={h2Style}>{doc.title}</h2>
      <p style={{ fontSize: '12px', color: '#64748B', marginBottom: '18px' }}>Last updated: {LEGAL_LAST_UPDATED}</p>
      {doc.intro.map((t, i) => <p key={i} style={pStyle}>{t}</p>)}
      {doc.sections.map((s) => (
        <section key={s.heading}>
          <h4 style={h4Style}>{s.heading}</h4>
          {(s.paragraphs || []).map((t, i) => <p key={i} style={pStyle}>{t}</p>)}
          {s.bullets && (
            <ul style={listStyle}>
              {s.bullets.map((t, i) => <li key={i} style={{ marginBottom: '6px' }}>{t}</li>)}
            </ul>
          )}
          {(s.after || []).map((t, i) => <p key={i} style={pStyle}>{t}</p>)}
          {s.lines && (
            <p style={pStyle}>
              {s.lines.map((t, i) => <React.Fragment key={i}>{i > 0 && <br />}{t}</React.Fragment>)}
            </p>
          )}
        </section>
      ))}
    </div>
  );
}

export default function LegalModal({ isOpen, onClose, initialDocument = 'terms' }) {
  const [activeDoc, setActiveDoc] = useState(initialDocument); // 'terms' | 'privacy' | 'cookies' | 'compliance'

  // Each footer link opens its own document: follow the link that was clicked every time.
  useEffect(() => {
    if (isOpen) setActiveDoc(initialDocument);
  }, [isOpen, initialDocument]);
  if (!isOpen) return null;

  const documents = LEGAL_DOCUMENT_LIST;
  const doc = LEGAL_DOCUMENTS[activeDoc] || LEGAL_DOCUMENTS.terms;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-overlay" onClick={onClose} style={{ zIndex: 2600 }}>
      <div
        className="modal-card"
        onClick={e => e.stopPropagation()}
        style={{
          maxWidth: '860px',
          width: '95%',
          height: '85vh',
          borderRadius: '24px',
          padding: '0',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
        }}
      >
        {/* Top Header */}
        <div
          style={{
            background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
            color: '#FFF',
            padding: '20px 28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(255,255,255,0.1)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <img src="/gada-marketplace-logo-white-text.png" alt="Gada Marketplace" style={{ height: '24px', objectFit: 'contain' }} />
            <span style={{ fontSize: '11px', background: 'rgba(255,255,255,0.15)', padding: '2px 8px', borderRadius: '8px', fontWeight: '800' }}>
              {documents.find((d) => d.id === activeDoc)?.title || 'Legal'}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              onClick={handlePrint}
              style={{
                background: 'rgba(255,255,255,0.1)',
                color: '#FFF',
                border: 'none',
                padding: '6px 12px',
                borderRadius: '8px',
                fontSize: '12px',
                fontWeight: '700',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                cursor: 'pointer'
              }}
              title="Print current document"
            >
              <Printer size={14} />
              <span>Print</span>
            </button>

            <button
              onClick={onClose}
              style={{
                background: 'rgba(255,255,255,0.15)',
                color: '#FFF',
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Document Content */}
        <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
          {/* Document Content View */}
          <div style={{ flex: 1, padding: '28px 36px', overflowY: 'auto', lineHeight: '1.7', color: '#334155' }}>
            <LegalDocument doc={doc} />
          </div>
        </div>
      </div>
    </div>
  );
}
