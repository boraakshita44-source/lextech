import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import {
  Scale,
  MessageSquare,
  Database,
  Wrench,
  Settings,
  RotateCcw,
  Sun,
  Moon,
  Globe,
  Menu,
  X,
  Layers,
  LogOut,
  Pencil,
  Trash2,
  Check,
  ArrowUpRight,
  LayoutGrid,
} from 'lucide-react';
import { ChatWorkspace } from './components/ChatWorkspace.jsx';
import WorkspaceTopBar from './components/WorkspaceTopBar.jsx';
import WorkspaceHub from './components/WorkspaceHub.jsx';
import { RetrievalInspector } from './components/RetrievalInspector.jsx';
import { KnowledgeBaseView } from './components/KnowledgeBaseView.jsx';
import { IpToolsView } from './components/IpToolsView.jsx';
import { SettingsModal } from './components/SettingsModal.jsx';
import { Select } from './components/ui/Select.jsx';
import { Button } from './components/ui/Button.jsx';
import { useAuth } from './context/AuthContext.jsx';
import { getUiText } from './i18n/uiTranslations.js';

const JURISDICTIONS = ['All', 'US', 'EU', 'India', 'Global'];
const TOPICS = [
  'All',
  'Patents',
  'Open Source',
  'Copyright & AI',
  'Trade Secrets',
  'Trademarks',
  'Tech Contracts',
  'Data & AI Governance',
  'Custom Policy',
];

const DEFAULT_LANGUAGES = [
  { code: 'auto', name: 'Auto-Detect', nativeName: 'Auto-Detect' },
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'es', name: 'Spanish', nativeName: 'Español' },
  { code: 'fr', name: 'French', nativeName: 'Français' },
  { code: 'de', name: 'German', nativeName: 'Deutsch' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語' },
  { code: 'zh', name: 'Chinese', nativeName: '中文' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português' },
];

function getInitials(name) {
  if (!name) return 'LT';
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() || '')
      .join('') || 'LT'
  );
}

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const activeTab = location.pathname.startsWith('/app/knowledge-base')
    ? 'knowledge'
    : location.pathname.startsWith('/app/tools')
    ? 'tools'
    : 'assistant';

  const [theme, setTheme] = useState(() => localStorage.getItem('lextech_theme') || 'light');
  const [languages, setLanguages] = useState(DEFAULT_LANGUAGES);

  const [language, setLanguage] = useState('auto');
  const [jurisdiction, setJurisdiction] = useState('All');
  const [category, setCategory] = useState('All');
  const prefsHydratedRef = useRef(false);

  const [sessions, setSessions] = useState([]);
  const [activeSessionId, setActiveSessionId] = useState(null);
  const [renamingSessionId, setRenamingSessionId] = useState(null);
  const [renameDraft, setRenameDraft] = useState('');

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const [latestCitations, setLatestCitations] = useState([]);
  const [latestConcepts, setLatestConcepts] = useState([]);
  const [highlightedCitation, setHighlightedCitation] = useState(null);

  const [documents, setDocuments] = useState([]);
  const [totalChunks, setTotalChunks] = useState(0);

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [mobileEvidenceOpen, setMobileEvidenceOpen] = useState(false);
  // The hub is the first screen after login (/app with no opened state).
  const [showLauncher, setShowLauncher] = useState(() => location.pathname === '/app' && !location.state?.opened);

  useEffect(() => {
    if (location.pathname !== '/app') {
      setShowLauncher(false);
    } else {
      setShowLauncher(!location.state?.opened);
    }
  }, [location]);

  const [answerProvider, setAnswerProvider] = useState(
    () => localStorage.getItem('lextech_answer_provider') || 'local'
  );
  // Which AI providers have a key on the server; the browser never handles keys.
  const [providers, setProviders] = useState({ local: true });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('lextech_theme', theme);
  }, [theme]);

  const refreshKnowledgeBase = useCallback(async () => {
    try {
      const resp = await fetch('/api/kb', { credentials: 'include' });
      if (!resp.ok) return;
      const data = await resp.json();
      setDocuments(data.documents || []);
      setTotalChunks(data.totalChunks || 0);
    } catch {
      // ignore offline error
    }
  }, []);

  const refreshSessions = useCallback(async () => {
    try {
      const resp = await fetch('/api/sessions', { credentials: 'include' });
      if (!resp.ok) return;
      const data = await resp.json();
      setSessions(data.sessions || []);
    } catch {
      // ignore offline error
    }
  }, []);

  useEffect(() => {
    // Earlier versions kept an API key in the browser. It is no longer used, so it is removed.
    localStorage.removeItem('lextech_llm_config');

    fetch('/api/llm/providers', { credentials: 'include' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.providers) setProviders(d.providers);
      })
      .catch(() => {
        // The default list is kept when the server cannot be reached.
      });

    fetch('/api/languages')
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.languages)) setLanguages(d.languages);
      })
      .catch(() => {});

    fetch('/api/preferences', { credentials: 'include' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.preferences) {
          if (d.preferences.language) setLanguage(d.preferences.language);
          if (d.preferences.jurisdiction) setJurisdiction(d.preferences.jurisdiction);
          if (d.preferences.topic) setCategory(d.preferences.topic);
          if (d.preferences.theme) setTheme(d.preferences.theme);
        }
      })
      .catch(() => {})
      .finally(() => {
        prefsHydratedRef.current = true;
      });

    refreshKnowledgeBase();
    refreshSessions();
  }, [refreshKnowledgeBase, refreshSessions]);

  const savePreferences = useCallback((patch) => {
    if (!prefsHydratedRef.current) return;
    fetch('/api/preferences', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(patch),
    }).catch(() => {});
  }, []);

  const handleLanguageChange = (val) => {
    setLanguage(val);
    savePreferences({ language: val });
  };

  const handleJurisdictionChange = (val) => {
    setJurisdiction(val);
    savePreferences({ jurisdiction: val });
  };

  const handleTopicChange = (val) => {
    setCategory(val);
    savePreferences({ topic: val });
  };

  const handleThemeToggle = () => {
    setTheme((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      savePreferences({ theme: next });
      return next;
    });
  };

  const handleSaveAnswerProvider = (provider) => {
    setAnswerProvider(provider);
    localStorage.setItem('lextech_answer_provider', provider);
  };

  const handleOpenSession = async (sessionId) => {
    try {
      const resp = await fetch(`/api/sessions/${encodeURIComponent(sessionId)}`, {
        credentials: 'include',
      });
      if (!resp.ok) return;
      const data = await resp.json();
      setActiveSessionId(sessionId);
      const loadedMessages = data.messages || [];
      setMessages(loadedMessages);

      const lastAssistant = [...loadedMessages].reverse().find((m) => m.role === 'assistant');
      setLatestCitations(lastAssistant?.citations || []);
      setLatestConcepts(lastAssistant?.matchedConcepts || []);
      setHighlightedCitation(null);
      setShowLauncher(false);
      navigate('/app', { state: { opened: true } });
      setMobileSidebarOpen(false);
    } catch {
      // ignore
    }
  };

  const handleStartRename = (ses) => {
    setRenamingSessionId(ses.id);
    setRenameDraft(ses.title);
  };

  const handleCommitRename = async (sessionId) => {
    const clean = renameDraft.trim();
    setRenamingSessionId(null);
    if (!clean) return;
    try {
      const resp = await fetch(`/api/sessions/${encodeURIComponent(sessionId)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ title: clean }),
      });
      if (resp.ok) {
        refreshSessions();
      }
    } catch {
      // ignore
    }
  };

  const handleDeleteSession = async (sessionId) => {
    try {
      const resp = await fetch(`/api/sessions/${encodeURIComponent(sessionId)}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (resp.ok) {
        if (activeSessionId === sessionId) {
          setActiveSessionId(null);
          setMessages([]);
          setLatestCitations([]);
          setLatestConcepts([]);
        }
        refreshSessions();
      }
    } catch {
      // ignore
    }
  };

  const handleSend = async (promptText) => {
    const query = (promptText || '').trim();
    if (!query || loading) return;

    navigate('/app', { state: { opened: true } });
    setShowLauncher(false);
    setMobileSidebarOpen(false);
    setInput('');
    setHighlightedCitation(null);

    const userMsg = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: query,
    };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const resp = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          query,
          language,
          jurisdiction,
          category,
          sessionId: activeSessionId,
          provider: answerProvider,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || 'Request failed');

      if (data.session?.id) {
        setActiveSessionId(data.session.id);
        refreshSessions();
      }

      const assistantMsg = {
        // The server's id is needed to rate the answer later.
        id: data.assistantMessageId || `a-${Date.now()}`,
        role: 'assistant',
        content: data.answer,
        checklist: data.checklist || [],
        citations: data.citations || [],
        feedbackRating: null,
        detectedLanguage: data.detectedLanguage,
        targetLanguage: data.targetLanguage,
        languageName: data.languageName,
        mode: data.mode,
        disclaimer: data.disclaimer,
      };

      setMessages((prev) => [...prev, assistantMsg]);
      setLatestCitations(data.citations || []);
      setLatestConcepts(data.matchedConcepts || []);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          content: `Error retrieving RAG guidance: ${err.message}`,
          citations: [],
          isError: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleFeedback = async (messageId, rating) => {
    try {
      const resp = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ messageId, rating }),
      });
      if (!resp.ok) return;
      setMessages((prev) => prev.map((m) => (m.id === messageId ? { ...m, feedbackRating: rating } : m)));
    } catch {
      // The rating is not shown as sent, so the user can simply try again.
    }
  };

  const handleIngest = async (payload) => {
    const resp = await fetch('/api/kb/ingest', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload),
    });
    const data = await resp.json();
    if (!resp.ok) throw new Error(data.error || 'Failed to ingest');
    await refreshKnowledgeBase();
  };

  const handleDeleteDoc = async (docId) => {
    const resp = await fetch(`/api/kb/${encodeURIComponent(docId)}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    if (resp.ok) {
      await refreshKnowledgeBase();
    }
  };

  const handleAskAboutDoc = (doc) => {
    handleSend(`Summarize key software IP guidance and action items from "${doc.title}".`);
  };

  // A conversation is saved on the server only once it has a question, so nothing is created here.
  const handleNewChat = () => {
    setMessages([]);
    setLatestCitations([]);
    setLatestConcepts([]);
    setHighlightedCitation(null);
    setActiveSessionId(null);
    setMobileSidebarOpen(false);
    navigate('/app', { state: { opened: true } });
  };

  const handleSelectNav = (tab) => {
    setShowLauncher(false);
    if (tab === 'knowledge') navigate('/app/knowledge-base');
    else if (tab === 'tools') navigate('/app/tools');
    else navigate('/app', { state: { opened: true } });
    setMobileSidebarOpen(false);
  };

  const handleLogout = async () => {
    await logout();
    navigate('/', { replace: true });
  };

  const handleSelectCitation = (num) => {
    setHighlightedCitation(num);
    if (window.innerWidth <= 1120) {
      setMobileEvidenceOpen(true);
    }
  };

  const ui = getUiText(language);
  const currentLangObj = languages.find((l) => l.code === language) || languages[0];
  const languageOptions = languages.map((lang) => ({
    value: lang.code,
    label: lang.nativeName,
    tag: lang.code.toUpperCase(),
  }));

  useEffect(() => {
    if (activeTab !== 'assistant') setShowLauncher(false);
  }, [activeTab]);

  const anyDrawerOpen = mobileSidebarOpen || mobileEvidenceOpen;

  return (
    <div className="app-shell">
      <WorkspaceTopBar
        variant={showLauncher ? 'hub' : 'inner'}
        activeTab={activeTab}
        user={user}
        theme={theme}
        onThemeToggle={handleThemeToggle}
        language={language}
        languages={languages}
        jurisdiction={jurisdiction}
        category={category}
        onLanguageChange={handleLanguageChange}
        onJurisdictionChange={handleJurisdictionChange}
        onTopicChange={handleTopicChange}
        onNewSession={handleNewChat}
        onLogout={handleLogout}
        onOpenSettings={() => setSettingsOpen(true)}
        onSelectNav={handleSelectNav}
        answerProvider={answerProvider}
      />

      <main className={showLauncher ? 'main-area' : 'main-area inner'}>
        {activeTab === 'assistant' && showLauncher && (
          <WorkspaceHub
            user={user}
            documents={documents}
            totalChunks={totalChunks}
            sessions={sessions}
            answerProvider={answerProvider}
            onSelect={handleSelectNav}
            onOpenSession={handleOpenSession}
            onNewSession={handleNewChat}
          />
        )}

        {activeTab === 'assistant' && !showLauncher && (
          <div className="workspace-split">
            <button
              type="button"
              className={`inspector-backdrop ${mobileEvidenceOpen ? 'open' : ''}`}
              aria-label="Close evidence panel"
              onClick={() => setMobileEvidenceOpen(false)}
            />
            <ChatWorkspace
              messages={messages}
              input={input}
              setInput={setInput}
              loading={loading}
              language={language}
              jurisdiction={jurisdiction}
              category={category}
              onSend={handleSend}
              onSelectCitation={handleSelectCitation}
              onFeedback={handleFeedback}
            />
            <RetrievalInspector
              citations={latestCitations}
              highlightedCitation={highlightedCitation}
              matchedConcepts={latestConcepts}
              language={language}
              mobileOpen={mobileEvidenceOpen}
              onCloseMobile={() => setMobileEvidenceOpen(false)}
            />
          </div>
        )}

        {activeTab === 'knowledge' && (
          <KnowledgeBaseView
            documents={documents}
            totalChunks={totalChunks}
            language={language}
            onIngest={handleIngest}
            onDelete={handleDeleteDoc}
            onAskAboutDoc={handleAskAboutDoc}
          />
        )}

        {activeTab === 'tools' && <IpToolsView language={language} onSendToChat={handleSend} />}
      </main>

      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        provider={answerProvider}
        providers={providers}
        onSave={handleSaveAnswerProvider}
      />
    </div>
  );
}
