import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, X } from 'lucide-react';

const FOCUSABLE = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'textarea:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

/**
 * Case-study modal for the selected work section.
 * Closes on Escape, on the backdrop and on the close button; keeps focus inside.
 */
export function WorkModal({ item, onClose }) {
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const returnFocusRef = useRef(null);
  const titleId = React.useId();

  useEffect(() => {
    if (!item) return undefined;

    returnFocusRef.current = document.activeElement;
    const panel = panelRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move focus into the dialog.
    const focusables = panel?.querySelectorAll(FOCUSABLE);
    (focusables?.[0] || closeRef.current)?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !panel) return;
      const nodes = Array.from(panel.querySelectorAll(FOCUSABLE)).filter(
        (node) => node.offsetParent !== null
      );
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      if (returnFocusRef.current instanceof HTMLElement) {
        returnFocusRef.current.focus();
      }
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="st-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="st-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        ref={panelRef}
      >
        <button
          type="button"
          className="st-modal-close"
          onClick={onClose}
          aria-label="Close case study"
          ref={closeRef}
        >
          <X size={17} strokeWidth={2} aria-hidden="true" />
        </button>

        <p className="st-modal-eyebrow">
          {item.category} / {item.index}
        </p>
        <h2 className="st-modal-title" id={titleId}>
          {item.title}
        </h2>
        <p className="st-modal-sub">{item.subtitle}</p>
        <p className="st-modal-body">{item.body}</p>
        <ul className="st-modal-features">
          {item.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        <Link className="st-modal-cta" to={item.cta.to} onClick={onClose}>
          {item.cta.label}
          <ArrowUpRight size={14} strokeWidth={2.2} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
