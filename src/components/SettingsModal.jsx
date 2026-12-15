import React, { useState } from 'react';
import { X, Cpu } from 'lucide-react';
import { Select } from './ui/Select.jsx';
import { Button } from './ui/Button.jsx';

const PROVIDER_LABELS = {
  local: 'Built-in retrieval (no AI model)',
  gemini: 'Google Gemini (configured on this server)',
  openai: 'OpenAI-compatible (configured on this server)',
};

const PROVIDER_ORDER = ['local', 'gemini', 'openai'];

export function SettingsModal({ open, onClose, provider, providers = {}, onSave }) {
  // A choice that is no longer configured on the server falls back to the built-in method.
  const isAvailable = (id) => id === 'local' || providers[id] === true;
  const [selection, setSelection] = useState(isAvailable(provider) ? provider : 'local');

  if (!open) return null;

  const options = PROVIDER_ORDER.filter(isAvailable).map((id) => ({ value: id, label: PROVIDER_LABELS[id] }));

  const handleSave = (e) => {
    e.preventDefault();
    onSave(selection);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            <Cpu size={18} strokeWidth={1.8} style={{ color: 'var(--accent-ink)' }} />
            <h2 id="settings-modal-title" className="panel-heading" style={{ fontSize: '1.125rem' }}>
              How answers are written
            </h2>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose} aria-label="Close modal" style={{ padding: 6 }}>
            <X size={16} strokeWidth={1.8} />
          </Button>
        </div>

        <form onSubmit={handleSave}>
          <div className="field">
            <label htmlFor="settings-provider">Answer mode</label>
            <Select
              id="settings-provider"
              value={selection}
              onValueChange={setSelection}
              options={options}
              ariaLabel="Answer mode"
            />
          </div>

          <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: 16 }}>
            {selection === 'local'
              ? 'Finds the most relevant passages by keyword matching and shows them with their sources. No AI model is involved, so answers repeat the source text rather than explain it.'
              : 'An AI model configured on this server writes the answer from the retrieved passages and cites them. The server uses its own key, so you never enter one here.'}
          </p>

          {!isAvailable(provider) && (
            <p role="status" style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.55, marginBottom: 16 }}>
              Your earlier choice ({provider}) is not configured on this server, so the built-in method is used.
            </p>
          )}

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 16 }}>
            <Button variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Save
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
