import React, { useRef, useState, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { WorkspaceObject } from './WorkspaceObject.jsx';

/* The page chooser shown after login: three cards, one per workspace page.
   Each card opens its page through the existing navigation handler. */

const PAGES = [
  {
    tab: 'assistant',
    index: '01',
    variant: 'assistant',
    eyebrow: 'CONVERSATION',
    title: 'RAG assistant',
    desc: 'Ask the corpus in 8 languages. Every answer comes with citations you can open.',
  },
  {
    tab: 'knowledge',
    index: '02',
    variant: 'knowledge',
    eyebrow: 'CORPUS',
    title: 'Knowledge base',
    desc: 'Upload, index and manage the documents the assistant reads from.',
  },
  {
    tab: 'tools',
    index: '03',
    variant: 'tools',
    eyebrow: 'ANALYSIS',
    title: 'IP guidance tools',
    desc: 'Check licence terms, protection steps and filing routes in one place.',
  },
];

function TiltCard({ children, onClick, index }) {
  const ref = useRef(null);
  const [transform, setTransform] = useState('perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)');
  const [pressed, setPressed] = useState(false);
  const [glow, setGlow] = useState({ x: 50, y: 50 });
  const fineRef = useRef(false);
  const reducedRef = useRef(false);

  useEffect(() => {
    fineRef.current = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    reducedRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  const handleMove = (e) => {
    if (!fineRef.current || reducedRef.current) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - y) * 14;
    const ry = (x - 0.5) * 18;
    setTransform(`perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(18px)`);
    setGlow({ x: Math.max(0, Math.min(100, x * 100)), y: Math.max(0, Math.min(100, y * 100)) });
  };

  const handleLeave = () => {
    if (!fineRef.current || reducedRef.current) return;
    setTransform('perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)');
    setGlow({ x: 50, y: 50 });
    setPressed(false);
  };

  const handleDown = () => setPressed(true);
  const handleUp = () => setPressed(false);

  const style = {
    transform: pressed
      ? 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(-10px) scale(0.97)'
      : transform,
    '--glow-x': `${glow.x}%`,
    '--glow-y': `${glow.y}%`,
  };

  return (
    <button
      ref={ref}
      type="button"
      className={`ws-launch-card ${pressed ? 'is-pressed' : ''}`.trim()}
      style={style}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onMouseDown={handleDown}
      onMouseUp={handleUp}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export function WorkspaceLauncher({ onSelect }) {
  return (
    <section className="ws-launcher" aria-label="Workspace pages">
      <div className="ws-launcher-shapes" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <header className="ws-launcher-head">
        <span className="ws-page-eyebrow">Workspace</span>
        <h1>Pick a page to start.</h1>
        <p>Three tools, one corpus. Choose a card to open that page.</p>
      </header>

      <div className="ws-launcher-grid">
        {PAGES.map((page) => (
          <TiltCard key={page.tab} onClick={() => onSelect(page.tab)}>
            <span className="ws-launch-index">{page.index}</span>

            <span className="ws-launch-stage">
              <span className="ws-launch-ring" aria-hidden="true" />
              <WorkspaceObject variant={page.variant} className="ws-launch-3d" />
            </span>

            <span className="ws-launch-body">
              <span className="ws-launch-eyebrow">{page.eyebrow}</span>
              <span className="ws-launch-title">{page.title}</span>
              <span className="ws-launch-desc">{page.desc}</span>
            </span>

            <span className="ws-launch-foot">
              <span>Open page</span>
              <ArrowUpRight size={16} strokeWidth={1.8} />
            </span>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}
