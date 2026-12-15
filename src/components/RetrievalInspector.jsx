import React, { useEffect, useRef } from 'react';
import { Layers, Sparkles, X } from 'lucide-react';
import { getUiText } from '../i18n/uiTranslations.js';

export function RetrievalInspector({
  citations,
  highlightedCitation,
  matchedConcepts,
  language,
  mobileOpen = false,
  onCloseMobile,
}) {
  const ui = getUiText(language);
  const cardRefs = useRef({});

  useEffect(() => {
    if (highlightedCitation && cardRefs.current[highlightedCitation]) {
      cardRefs.current[highlightedCitation].scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }
  }, [highlightedCitation]);

  return (
    <aside
      className={`inspector-pane ${mobileOpen ? 'mobile-open' : ''}`}
      aria-label={ui.inspectorTitle}
    >
      <div className="inspector-header">
        <span style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          <Layers size={15} strokeWidth={1.8} style={{ color: 'var(--accent-ink)' }} />
          <span>{ui.inspectorTitle}</span>
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span className="badge mono">{citations.length} chunks</span>
          {onCloseMobile && (
            <button
              type="button"
              className="lt-btn lt-btn-ghost lt-btn-sm mobile-evidence-btn"
              onClick={onCloseMobile}
              aria-label="Close evidence panel"
              style={{ padding: 4 }}
            >
              <X size={15} strokeWidth={1.8} />
            </button>
          )}
        </div>
      </div>

      <div className="inspector-scroll">
        {matchedConcepts && matchedConcepts.length > 0 && (
          <div className="chunk-card" style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)' }}>
            <div
              style={{
                fontSize: 11.5,
                fontWeight: 600,
                color: 'var(--accent-ink)',
                marginBottom: 6,
                display: 'flex',
                alignItems: 'center',
                gap: 5,
              }}
            >
              <Sparkles size={12} strokeWidth={1.8} /> Cross-Lingual Concept Expansion
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
              {matchedConcepts
                .flatMap((c) => c.matchedTerms)
                .slice(0, 8)
                .map((term, idx) => (
                  <span key={idx} className="badge mono" style={{ fontSize: 11 }}>
                    {term}
                  </span>
                ))}
            </div>
          </div>
        )}

        {citations.length === 0 ? (
          <div style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6, padding: '8px 2px' }}>
            {ui.inspectorEmpty}
          </div>
        ) : (
          citations.map((cit) => {
            const isHighlighted = highlightedCitation === cit.citationNumber;
            const pct = Math.round(cit.score * 100);
            return (
              <div
                key={cit.chunkId}
                ref={(el) => {
                  cardRefs.current[cit.citationNumber] = el;
                }}
                className={`chunk-card ${isHighlighted ? 'highlighted' : ''}`}
              >
                <div className="chunk-top">
                  <span className="badge accent mono">
                    [{cit.citationNumber}] {cit.jurisdiction}
                  </span>
                  <span className="badge low mono">
                    {pct}% · {cit.confidence || 'match'}
                  </span>
                </div>
                <div className="score-bar-track">
                  <div className="score-bar-fill" style={{ width: `${pct}%` }} />
                </div>
                <div className="chunk-title">{cit.docTitle}</div>
                <div className="chunk-section">
                  {cit.heading} · {cit.category}
                </div>
                <p className="chunk-excerpt">{cit.content}</p>
                {cit.sources && cit.sources.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 6, fontSize: 11.5 }}>
                    {cit.sources.map((src, idx) => (
                      <a
                        key={`${src.url}-${idx}`}
                        href={src.url}
                        target="_blank"
                        rel="noreferrer"
                        style={{ color: 'var(--accent-ink)' }}
                      >
                        {src.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </aside>
  );
}
