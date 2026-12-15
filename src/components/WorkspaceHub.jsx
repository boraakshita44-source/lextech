import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Scale } from 'lucide-react';
import { WorkspaceObject } from './WorkspaceObject.jsx';

function firstNameOf(name) {
  if (!name) return 'there';
  return name.trim().split(/\s+/)[0] || 'there';
}

function relativeTime(iso) {
  if (!iso) return '';
  const t = new Date(iso).getTime();
  if (Number.isNaN(t)) return '';
  const diff = Date.now() - t;
  const mins = Math.round(diff / 60000);
  if (mins < 60) return `${Math.max(1, mins)}m ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.round(hrs / 24);
  if (days < 7) return days === 1 ? 'Yesterday' : `${days}d ago`;
  return new Date(iso).toLocaleDateString();
}

export default function WorkspaceHub({
  user,
  documents = [],
  totalChunks = 0,
  sessions = [],
  answerProvider = 'local',
  onSelect,
  onOpenSession,
  onNewSession,
}) {
  const [pressed, setPressed] = useState(null);
  const [scale, setScale] = useState(1);
  const stageAreaRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable)) return;
      if (e.key === '1') onSelect && onSelect('assistant');
      if (e.key === '2') onSelect && onSelect('knowledge');
      if (e.key === '3') onSelect && onSelect('tools');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onSelect]);

  useEffect(() => {
    const el = stageAreaRef.current;
    if (!el) return;
    const update = () => {
      const { width, height } = el.getBoundingClientRect();
      if (width <= 0 || height <= 0) return;
      const s = Math.min(width / 960, height / 720, 1.25);
      setScale(s > 0 ? s : 1);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const docsCount = documents.length;
  const firstName = firstNameOf(user?.fullName);

  const cards = [
    {
      key: 'assistant',
      index: '01',
      title: 'RAG Assistant',
      sub: 'ASK THE CORPUS',
      cls: 'hub-card-1',
      preview: (
        <div className="hub-preview hub-preview-chat" aria-hidden="true">
          <div className="hub-bubble-user">Is AGPL safe for SaaS?</div>
          <div className="hub-bubble-ans">
            Network use triggers source-sharing duties. <span className="hub-cite">AGPL-3.0 §13</span>
          </div>
        </div>
      ),
    },
    {
      key: 'knowledge',
      index: '02',
      title: 'Knowledge Base',
      sub: 'UPLOAD AND INDEX',
      cls: 'hub-card-2',
      preview: (
        <div className="hub-preview hub-preview-files" aria-hidden="true">
          <div className="hub-file-row">
            <span className="hub-file-name">patent_guide.pdf</span>
            <span className="hub-file-pct">100%</span>
            <span className="hub-file-bar"><span style={{ width: '100%' }} /></span>
          </div>
          <div className="hub-file-row">
            <span className="hub-file-name">oss_policy.docx</span>
            <span className="hub-file-pct">64%</span>
            <span className="hub-file-bar"><span style={{ width: '64%' }} /></span>
          </div>
          <div className="hub-file-row">
            <span className="hub-file-name">licenses.md</span>
            <span className="hub-file-pct">30%</span>
            <span className="hub-file-bar"><span style={{ width: '30%' }} /></span>
          </div>
        </div>
      ),
    },
    {
      key: 'tools',
      index: '03',
      title: 'IP Guidance Tools',
      sub: 'CHECK LICENCE AND PROTECTION',
      cls: 'hub-card-3',
      preview: (
        <div className="hub-preview hub-preview-chips" aria-hidden="true">
          <div className="hub-chip-row">
            <span className="hub-license-chip">MIT</span>
            <span className="hub-license-chip ok">✓ Apache-2.0</span>
            <span className="hub-license-chip ok">✓ AGPL-3.0</span>
          </div>
          <span className="hub-run-btn">Run license check →</span>
        </div>
      ),
    },
  ];

  return (
    <section className="hub" aria-label="Workspace hub">
      <div className="hub-grid" aria-hidden="true" />

      <div className="hub-main">
        <div className="hub-left">
          <span className="hub-eyebrow">
            <span className="hub-eyebrow-line" aria-hidden="true" />
            LEXTECH AI / WORKSPACE
          </span>
          <h1 className="hub-title">
            Welcome back,<br />
            <em>{firstName}.</em>
          </h1>
          <p className="hub-sub">Pick where to start. Ask the corpus, index your documents, or run an IP check.</p>
          <div className="hub-stat" aria-live="polite">
            RAG CORPUS&nbsp;&nbsp;{docsCount} docs · {totalChunks} chunks
          </div>

          {sessions.length > 0 && (
            <div className="hub-continue">
              <span className="hub-continue-label">CONTINUE WHERE YOU LEFT OFF</span>
              {sessions.slice(0, 2).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className="hub-session-row"
                  onClick={() => onOpenSession && onOpenSession(s.id)}
                >
                  <span className="hub-session-title">{s.title}</span>
                  <span className="hub-session-time">{relativeTime(s.updatedAt || s.createdAt)}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="hub-stage-area" ref={stageAreaRef}>
          <div className="hub-scene" style={{ transform: `scale(${scale})` }}>
            <div className="hub-scene-inner">
              <div className="hub-ring" aria-hidden="true" />
              <div className="hub-bubble" aria-hidden="true" />
              <span className="hub-hand hub-hand-ask" aria-hidden="true">ask the corpus</span>
              <span className="hub-hand hub-hand-index" aria-hidden="true">index →</span>
              <span className="hub-hand hub-hand-assess" aria-hidden="true">assess ↗</span>
              <div className="hub-cursor" aria-hidden="true">
                <svg width="68" height="68" viewBox="0 0 68 68" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M14 8 L14 52 L26 40 L34 58 L42 54 L34 36 L50 36 Z" fill="#1A0D0A" stroke="#fff" strokeWidth="2" />
                </svg>
              </div>

              {cards.map((card) => (
                <button
                  key={card.key}
                  type="button"
                  className={`hub-card ${card.cls}`}
                  aria-label={`Open ${card.title}`}
                  onClick={() => {
                    setPressed(card.key);
                    onSelect && onSelect(card.key);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') onSelect && onSelect(card.key);
                  }}
                >
                  <span className="hub-card-mark" aria-hidden="true">L.</span>
                  <span className="hub-card-index" aria-hidden="true">{card.index}</span>
                  <span className="hub-card-body">
                    <span className="hub-card-title">{card.title}</span>
                    <span className="hub-card-sub">{card.sub}</span>
                  </span>
                  {card.preview}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <footer className="hub-footer">
        <span>00 / 03&nbsp;&nbsp;WORKSPACE</span>
        <span className="hub-footer-center">SELECT A CARD TO OPEN ↓</span>
        <span>RAG ENGINE: {answerProvider === 'local' ? 'Built-in' : answerProvider.toUpperCase()}</span>
      </footer>
      <div className="hub-progress" aria-hidden="true" />
    </section>
  );
}