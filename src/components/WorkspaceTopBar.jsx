import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Scale, Sun, Moon, Settings, LogOut, RotateCcw, LayoutGrid } from 'lucide-react';
import { Select } from './ui/Select.jsx';
import { Button } from './ui/Button.jsx';

const JURISDICTIONS = ['All', 'US', 'EU', 'India', 'Global'];
const TOPICS = [
  'All', 'Patents', 'Open Source', 'Copyright & AI', 'Trade Secrets',
  'Trademarks', 'Tech Contracts', 'Data & AI Governance', 'Custom Policy',
];

export default function WorkspaceTopBar({
  variant = 'hub',
  activeTab = 'assistant',
  user,
  theme,
  onThemeToggle,
  language = 'auto',
  languages = [],
  jurisdiction = 'All',
  category = 'All',
  onLanguageChange,
  onJurisdictionChange,
  onTopicChange,
  onNewSession,
  onLogout,
  onOpenSettings,
  onSelectNav,
  answerProvider = 'local',
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const onDoc = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  const langOptions = languages.map((l) => ({ value: l.code, label: l.nativeName, tag: l.code.toUpperCase() }));
  const currentLang = languages.find((l) => l.code === language) || languages[0];

  const navChips = [
    { key: 'assistant', label: '01 RAG Assistant', tab: 'assistant' },
    { key: 'knowledge', label: '02 Knowledge Base', tab: 'knowledge' },
    { key: 'tools', label: '03 IP Guidance Tools', tab: 'tools' },
  ];

  const initials = (name) => {
    if (!name) return 'LT';
    return name.trim().split(/\s+/).slice(0, 2).map((p) => p[0]?.toUpperCase() || '').join('') || 'LT';
  };

  return (
    <header className={`ws-topbar ws-topbar-${variant}`}>
      <div className="ws-topbar-left">
        <Link to="/app" className="ws-brand" aria-label="LexTech AI home">
          <span className="ws-brand-mark" aria-hidden="true">
            <Scale size={20} strokeWidth={2} />
          </span>
          <span className="ws-brand-text">
            <span className="ws-brand-name">LexTech AI</span>
            <span className="ws-brand-cap">MULTILINGUAL IP &amp; SOFTWARE TECH RAG</span>
          </span>
        </Link>

        {variant === 'inner' && (
          <nav className="ws-topbar-chips" aria-label="Workspace pages">
            {navChips.map((c) => (
              <button
                key={c.key}
                type="button"
                className={`ws-chip ${activeTab === c.key ? 'is-active' : ''}`}
                onClick={() => onSelectNav && onSelectNav(c.tab)}
                aria-current={activeTab === c.key ? 'page' : undefined}
              >
                {c.label}
              </button>
            ))}
          </nav>
        )}
      </div>

      <div className="ws-topbar-right">
        <div className="ws-pill-group">
          <Select
            value={language}
            onValueChange={onLanguageChange}
            options={langOptions}
            ariaLabel="Language"
            variant="pill"
          />
          <Select
            value={jurisdiction}
            onValueChange={onJurisdictionChange}
            options={JURISDICTIONS}
            ariaLabel="Jurisdiction"
            variant="pill"
          />
          <Select
            value={category}
            onValueChange={onTopicChange}
            options={TOPICS}
            ariaLabel="Topic focus"
            variant="pill"
          />
        </div>

        {variant === 'inner' && (
          <Button variant="secondary" size="sm" onClick={onNewSession} className="ws-new-session-btn">
            <RotateCcw size={13} strokeWidth={1.8} />
            <span>New Session</span>
          </Button>
        )}

        <button
          type="button"
          className="ws-theme-btn"
          onClick={onThemeToggle}
          aria-label="Toggle theme"
          title="Toggle Dark/Light Theme"
        >
          {theme === 'light' ? <Moon size={16} strokeWidth={1.8} /> : <Sun size={16} strokeWidth={1.8} />}
        </button>

        <div className="ws-avatar-wrap" ref={menuRef}>
          <button
            type="button"
            className="ws-avatar-btn"
            onClick={() => setMenuOpen((v) => !v)}
            aria-haspopup="menu"
            aria-expanded={menuOpen}
          >
            <span className="ws-avatar-circle" aria-hidden="true">{initials(user?.fullName)}</span>
            <span className="ws-avatar-name">{user?.fullName || 'User'}</span>
          </button>
          {menuOpen && (
            <div className="ws-avatar-menu" role="menu">
              <button type="button" role="menuitem" className="ws-menu-item" onClick={() => { setMenuOpen(false); onOpenSettings && onOpenSettings(); }}>
                <Settings size={14} strokeWidth={1.8} /> RAG Engine: {answerProvider === 'local' ? 'Built-in' : answerProvider.toUpperCase()}
              </button>
              <button type="button" role="menuitem" className="ws-menu-item" onClick={() => { setMenuOpen(false); onNewSession && onNewSession(); }}>
                <RotateCcw size={14} strokeWidth={1.8} /> New Session
              </button>
              <button type="button" role="menuitem" className="ws-menu-item" onClick={() => { setMenuOpen(false); onLogout && onLogout(); }}>
                <LogOut size={14} strokeWidth={1.8} /> Logout
              </button>
            </div>
          )}
        </div>

        {variant === 'hub' && (
          <Link to="/app" className="ws-pages-btn" aria-label="Pages">
            <LayoutGrid size={14} strokeWidth={1.8} />
            <span>Pages</span>
          </Link>
        )}
      </div>
    </header>
  );
}
