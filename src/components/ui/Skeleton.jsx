import React from 'react';

export function RagAnswerSkeleton() {
  return (
    <div className="lt-skeleton-card" aria-busy="true" aria-label="Retrieving grounded guidance">
      <div className="lt-skeleton-row">
        <div className="lt-skeleton-pill" style={{ width: 112 }} />
        <div className="lt-skeleton-pill" style={{ width: 148 }} />
      </div>
      <div className="lt-skeleton-line" style={{ width: '54%', height: 18, marginTop: 14 }} />
      <div className="lt-skeleton-line" style={{ width: '96%', marginTop: 10 }} />
      <div className="lt-skeleton-line" style={{ width: '88%', marginTop: 8 }} />
      <div className="lt-skeleton-line" style={{ width: '74%', marginTop: 8 }} />
      <div className="lt-skeleton-line" style={{ width: '42%', height: 14, marginTop: 18 }} />
      <div className="lt-skeleton-line" style={{ width: '90%', marginTop: 8 }} />
    </div>
  );
}

export function CorpusListSkeleton() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {[1, 2, 3].map((idx) => (
        <div key={idx} className="lt-skeleton-card">
          <div className="lt-skeleton-line" style={{ width: '62%', height: 16 }} />
          <div className="lt-skeleton-line" style={{ width: '92%', marginTop: 10 }} />
        </div>
      ))}
    </div>
  );
}
