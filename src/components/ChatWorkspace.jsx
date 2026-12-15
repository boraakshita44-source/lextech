import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Send,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  BookOpen,
  Globe,
  Cpu,
  ArrowUpRight,
  ThumbsUp,
  ThumbsDown,
} from 'lucide-react';
import { getUiText } from '../i18n/uiTranslations.js';
import { Button } from './ui/Button.jsx';
import { RagAnswerSkeleton } from './ui/Skeleton.jsx';
import { WorkspaceObject } from './WorkspaceObject.jsx';

export function ChatWorkspace({
  messages,
  input,
  setInput,
  loading,
  language,
  jurisdiction,
  category,
  onSend,
  onSelectCitation,
  onFeedback,
}) {
  const ui = getUiText(language);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;
    onSend(input);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (input.trim() && !loading) onSend(input);
    }
  };

  return (
    <div className="chat-pane">
      <div className="chat-scroll">
        {messages.length === 0 ? (
          <motion.div
            className="welcome-card"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="wc-orbit" aria-hidden="true" />
            <div className="welcome-copy">
              <div className="welcome-badges">
                <span className="badge accent">
                  <Globe size={13} strokeWidth={1.8} /> 8 Languages + Auto-Detect
                </span>
                <span className="badge">
                  <Cpu size={13} strokeWidth={1.8} /> Cross-Lingual Hybrid RAG
                </span>
              </div>
              <h2>{ui.welcomeTitle}</h2>
              <p>{ui.welcomeDesc}</p>
              <div className="starter-label">{ui.starterTitle}</div>
              <div className="prompt-grid">
                {ui.samplePrompts.map((prompt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className="prompt-chip"
                    onClick={() => onSend(prompt)}
                  >
                    <span>{prompt}</span>
                    <ArrowUpRight size={15} strokeWidth={1.8} className="prompt-chip-arrow" />
                  </button>
                ))}
              </div>
            </div>
            <WorkspaceObject variant="assistant" className="wc-3d" />
          </motion.div>
        ) : (
          messages.map((msg) => (
            <motion.div
              key={msg.id}
              className="msg-row"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              {msg.role === 'user' ? (
                <div className="msg-user">{msg.content}</div>
              ) : (
                <div className="msg-assistant">
                  <div className="msg-assistant-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <span className="badge accent mono">
                        <Sparkles size={12} strokeWidth={1.8} />{' '}
                        {msg.mode === 'local-rag' ? 'Local Hybrid RAG' : msg.mode}
                      </span>
                      {msg.languageName && (
                        <span className="badge">
                          <Globe size={12} strokeWidth={1.8} /> {ui.detectedLang}:{' '}
                          {msg.detectedLanguage?.toUpperCase()} → {msg.languageName}
                        </span>
                      )}
                      {msg.confidence && msg.confidence !== 'none' && msg.grounded !== false && (
                        <span className="badge" title={`Retrieval coverage ${Math.round((msg.coverage || 0) * 100)}%`}>
                          <CheckCircle2 size={12} strokeWidth={1.8} /> {msg.confidence} confidence
                        </span>
                      )}
                      <span className="badge mono">
                        {jurisdiction} · {category}
                      </span>
                    </div>
                  </div>

                  <div className="msg-body">
                    <FormattedRagMarkdown
                      text={msg.content}
                      onCitationClick={onSelectCitation}
                    />
                  </div>

                  {msg.checklist && msg.checklist.length > 0 && (
                    <div className="checklist-box">
                      <h4>
                        <CheckCircle2 size={15} strokeWidth={1.8} /> {ui.checklistTitle}
                      </h4>
                      <ul>
                        {msg.checklist.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {msg.citations && msg.citations.length > 0 && (
                    <div className="citations-strip">
                      <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)' }}>
                        {ui.citationsTitle}:
                      </span>
                      {msg.citations.map((cit) => (
                        <button
                          key={cit.chunkId}
                          type="button"
                          className="source-chip"
                          onClick={() => onSelectCitation(cit.citationNumber)}
                        >
                          <BookOpen size={12} strokeWidth={1.8} style={{ color: 'var(--accent-ink)' }} />
                          <span className="mono">[{cit.citationNumber}]</span>
                          <span>
                            {cit.docTitle.slice(0, 34)}
                            {cit.docTitle.length > 34 ? '…' : ''}
                          </span>
                          <span className="source-chip-score">
                            {Math.round(cit.score * 100)}%
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  {onFeedback && !msg.isError && (
                    <div className="answer-feedback" role="group" aria-label="Was this answer helpful?">
                      <span>Was this answer helpful?</span>
                      <button
                        type="button"
                        className={`feedback-btn ${msg.feedbackRating === 1 ? 'is-active' : ''}`}
                        onClick={() => onFeedback(msg.id, 1)}
                        aria-pressed={msg.feedbackRating === 1}
                        aria-label="Helpful"
                      >
                        <ThumbsUp size={14} strokeWidth={1.8} />
                      </button>
                      <button
                        type="button"
                        className={`feedback-btn ${msg.feedbackRating === -1 ? 'is-active' : ''}`}
                        onClick={() => onFeedback(msg.id, -1)}
                        aria-pressed={msg.feedbackRating === -1}
                        aria-label="Not helpful"
                      >
                        <ThumbsDown size={14} strokeWidth={1.8} />
                      </button>
                    </div>
                  )}

                  {msg.sources && msg.sources.length > 0 && (
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 8,
                        fontSize: 11.5,
                        marginTop: 6,
                        color: 'var(--text-muted)',
                      }}
                    >
                      <span style={{ fontWeight: 600 }}>Sources:</span>
                      {msg.sources.slice(0, 5).map((src, idx) => (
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

                  {msg.disclaimer && (
                    <div className="disclaimer-note">
                      <AlertCircle size={13} strokeWidth={1.8} style={{ flexShrink: 0, marginTop: 2 }} />
                      <span>{msg.disclaimer}</span>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          ))
        )}

        {loading && (
          <div className="msg-row">
            <RagAnswerSkeleton />
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="composer-wrap">
        <form className="composer-form" onSubmit={handleSubmit}>
          <textarea
            className="composer-input"
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={ui.inputPlaceholder}
            aria-label={ui.inputPlaceholder}
          />
          <Button type="submit" variant="primary" disabled={loading || !input.trim()}>
            <Send size={14} strokeWidth={1.9} />
            <span>{ui.send}</span>
          </Button>
        </form>
      </div>
    </div>
  );
}

function FormattedRagMarkdown({ text, onCitationClick }) {
  if (!text) return null;
  const lines = text.split('\n');
  const elements = [];
  let listBuffer = [];

  const flushList = (keyPrefix) => {
    if (listBuffer.length === 0) return;
    elements.push(
      <ul key={`${keyPrefix}-ul`}>
        {listBuffer.map((item, idx) => (
          <li key={idx}>{renderInlineTokens(item, onCitationClick)}</li>
        ))}
      </ul>
    );
    listBuffer = [];
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line) {
      flushList(`empty-${idx}`);
      return;
    }
    if (line.startsWith('### ')) {
      flushList(`h3-${idx}`);
      elements.push(<h3 key={`h3-${idx}`}>{line.slice(4)}</h3>);
      return;
    }
    if (line.startsWith('> ')) {
      flushList(`bq-${idx}`);
      elements.push(
        <blockquote key={`bq-${idx}`}>
          {renderInlineTokens(line.slice(2), onCitationClick)}
        </blockquote>
      );
      return;
    }
    if (line.startsWith('- ') || line.startsWith('* ')) {
      listBuffer.push(line.slice(2));
      return;
    }
    flushList(`p-${idx}`);
    elements.push(<p key={`p-${idx}`}>{renderInlineTokens(line, onCitationClick)}</p>);
  });

  flushList('end');
  return <>{elements}</>;
}

function renderInlineTokens(text, onCitationClick) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[\d+\])/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    const citMatch = part.match(/^\[(\d+)\]$/);
    if (citMatch) {
      const num = Number(citMatch[1]);
      return (
        <button
          key={idx}
          type="button"
          className="cite-pill"
          onClick={() => onCitationClick(num)}
          title={`Inspect source [${num}]`}
        >
          [{num}]
        </button>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}
