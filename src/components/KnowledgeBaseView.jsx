import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Upload,
  Plus,
  Trash2,
  FileText,
  ChevronDown,
  ChevronRight,
} from 'lucide-react';
import { getUiText } from '../i18n/uiTranslations.js';
import { Select } from './ui/Select.jsx';
import { Button } from './ui/Button.jsx';
import { WorkspaceObject } from './WorkspaceObject.jsx';

const KB_CATEGORIES = [
  'Custom Policy',
  'Patents',
  'Open Source',
  'Copyright & AI',
  'Trade Secrets',
  'Tech Contracts',
  'Trademarks',
];

const KB_JURISDICTIONS = ['Global', 'US', 'EU', 'India', 'Japan'];

export function KnowledgeBaseView({
  documents,
  totalChunks,
  language,
  onIngest,
  onDelete,
  onAskAboutDoc,
}) {
  const ui = getUiText(language);
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  // Ingest form state
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Custom Policy');
  const [jurisdiction, setJurisdiction] = useState('Global');
  const [tags, setTags] = useState('');
  const [content, setContent] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const filtered = documents.filter((doc) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      doc.title.toLowerCase().includes(q) ||
      doc.category.toLowerCase().includes(q) ||
      doc.jurisdiction.toLowerCase().includes(q) ||
      (doc.summary || '').toLowerCase().includes(q) ||
      (doc.tags || []).some((t) => t.toLowerCase().includes(q))
    );
  });

  const processLoadedFile = async (file) => {
    if (!file) return;
    const raw = await file.text();
    if (!title) {
      setTitle(file.name.replace(/\.(txt|md|json)$/i, ''));
    }
    if (file.name.endsWith('.json')) {
      try {
        const parsed = JSON.parse(raw);
        setContent(typeof parsed === 'string' ? parsed : JSON.stringify(parsed, null, 2));
      } catch {
        setContent(raw);
      }
    } else {
      setContent(raw);
    }
  };

  const handleFileLoad = async (e) => {
    const file = e.target.files?.[0];
    await processLoadedFile(file);
  };

  const handleDrop = async (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer?.files?.[0];
    await processLoadedFile(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    setSubmitting(true);
    setStatusMsg('');
    try {
      await onIngest({ title, category, jurisdiction, tags, content });
      setTitle('');
      setTags('');
      setContent('');
      setStatusMsg('Indexed into live RAG vector/BM25 store.');
    } catch (err) {
      setStatusMsg(err.message || 'Failed to ingest document.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-scroll">
      <div className="page-container">
        <header className="ws-page-head">
          <div className="ws-page-head-copy">
            <span className="ws-page-eyebrow">Corpus</span>
            <h1>{ui.navKnowledge}</h1>
            <p>
              Upload a document, then search the indexed corpus and ask questions about it in the
              assistant.
            </p>
          </div>
          <WorkspaceObject variant="knowledge" className="ws-head-3d" />
        </header>

        <div className="panel-primary">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 18,
              flexWrap: 'wrap',
              gap: 12,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Upload size={18} strokeWidth={1.8} style={{ color: 'var(--accent-ink)' }} />
              <h2 className="panel-heading">{ui.ingestTitle}</h2>
            </div>

            <label
              className={`kb-dropzone ${isDragging ? 'dragging' : ''}`}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 500 }}>
                <FileText size={14} strokeWidth={1.8} style={{ color: 'var(--accent-ink)' }} />
                <span>{ui.uploadFileBtn}</span>
              </span>
              <input
                type="file"
                accept=".txt,.md,.json"
                onChange={handleFileLoad}
                style={{ display: 'none' }}
              />
            </label>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="kb-form-grid">
              <div className="field">
                <label htmlFor="kb-doc-title">Document Title</label>
                <input
                  id="kb-doc-title"
                  className="input"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Internal OSS & AI Coding Policy 2026"
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="kb-category">Category</label>
                <Select
                  id="kb-category"
                  value={category}
                  onValueChange={setCategory}
                  options={KB_CATEGORIES}
                  ariaLabel="Category"
                />
              </div>

              <div className="field">
                <label htmlFor="kb-jurisdiction">Jurisdiction</label>
                <Select
                  id="kb-jurisdiction"
                  value={jurisdiction}
                  onValueChange={setJurisdiction}
                  options={KB_JURISDICTIONS}
                  ariaLabel="Jurisdiction"
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="kb-tags">Tags (comma-separated)</label>
              <input
                id="kb-tags"
                className="input"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="e.g., sbom, agpl, llm-policy, nda"
              />
            </div>

            <div className="field">
              <label htmlFor="kb-content">Document Text / Markdown Content</label>
              <textarea
                id="kb-content"
                className="textarea"
                rows={4}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Paste software IP guidelines, patent disclosure notes, vendor license terms, or company engineering policies…"
                required
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <Button type="submit" variant="primary" disabled={submitting}>
                <Plus size={15} strokeWidth={2} />
                <span>{submitting ? 'Indexing…' : ui.ingestBtn}</span>
              </Button>
              {statusMsg && (
                <span style={{ fontSize: 13, color: 'var(--accent-ink)', fontWeight: 500 }}>
                  {statusMsg}
                </span>
              )}
            </div>
          </form>
        </div>

        <div className="panel-primary">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 16,
              flexWrap: 'wrap',
              gap: 12,
            }}
          >
            <h2 className="panel-heading">
              Indexed Corpus ({documents.length} docs · {totalChunks} chunks)
            </h2>
            <div style={{ position: 'relative', minWidth: 260, flex: '0 1 320px' }}>
              <Search
                size={14}
                strokeWidth={1.8}
                style={{ position: 'absolute', left: 11, top: 11, color: 'var(--text-muted)' }}
              />
              <input
                className="input"
                style={{ paddingLeft: 32 }}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={ui.kbSearchPlaceholder}
                aria-label={ui.kbSearchPlaceholder}
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {filtered.map((doc) => {
              const isOpen = expandedId === doc.id;
              return (
                <div key={doc.id} className="kb-doc-item">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: 12,
                      flexWrap: 'wrap',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : doc.id)}
                      style={{
                        flex: '1 1 280px',
                        cursor: 'pointer',
                        background: 'transparent',
                        border: 'none',
                        padding: 0,
                        textAlign: 'left',
                        color: 'inherit',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 4 }}>
                        {isOpen ? <ChevronDown size={15} strokeWidth={1.8} /> : <ChevronRight size={15} strokeWidth={1.8} />}
                        <strong style={{ fontSize: 14.5, fontFamily: 'var(--font-serif)' }}>{doc.title}</strong>
                        <span className="badge accent">{doc.category}</span>
                        <span className="badge mono">{doc.jurisdiction}</span>
                        {doc.isCustom && <span className="badge low">Custom Upload</span>}
                      </div>
                      <p style={{ margin: '4px 0 0 23px', fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                        {doc.summary}
                      </p>
                    </button>

                    <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                      <Button variant="secondary" size="sm" onClick={() => onAskAboutDoc(doc)}>
                        Query in RAG
                      </Button>
                      {doc.isCustom && (
                        <Button
                          variant="secondary"
                          size="sm"
                          style={{ color: 'var(--status-high-fg)' }}
                          onClick={() => onDelete(doc.id)}
                          title="Remove custom document"
                          aria-label={`Delete ${doc.title}`}
                        >
                          <Trash2 size={14} strokeWidth={1.8} />
                        </Button>
                      )}
                    </div>
                  </div>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.18 }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div
                          style={{
                            marginTop: 12,
                            paddingTop: 12,
                            borderTop: '1px solid var(--border-hairline)',
                            paddingLeft: 23,
                          }}
                        >
                          {doc.sections ? (
                            doc.sections.map((sec, idx) => (
                              <div key={idx} style={{ marginBottom: 12 }}>
                                <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--accent-ink)', marginBottom: 4 }}>
                                  {sec.heading}
                                </div>
                                <p style={{ margin: '0 0 6px', fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                                  {sec.content}
                                </p>
                              </div>
                            ))
                          ) : (
                            <pre
                              style={{
                                whiteSpace: 'pre-wrap',
                                fontFamily: 'inherit',
                                fontSize: 13,
                                color: 'var(--text-secondary)',
                                margin: 0,
                              }}
                            >
                              {doc.content}
                            </pre>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
