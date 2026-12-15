import React, { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Scale, ArrowUpRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { StudioCanvas } from '../components/StudioCanvas.jsx';
import { WorkModal } from '../components/WorkModal.jsx';
import { studioState, resetStudioState } from '../lib/studioStore.js';

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
  { id: 'hero', name: 'Hero' },
  { id: 'pov', name: 'Point of view' },
  { id: 'work', name: 'Selected work' },
  { id: 'languages', name: 'Languages' },
  { id: 'contact', name: 'Contact' },
];

const LANGUAGES = [
  { name: 'English', code: 'EN' },
  { name: 'हिन्दी', code: 'HI' },
  { name: 'Español', code: 'ES' },
  { name: 'Français', code: 'FR' },
  { name: 'Deutsch', code: 'DE' },
  { name: '日本語', code: 'JA' },
  { name: '中文', code: 'ZH' },
  { name: 'Português', code: 'PT' },
];

const WORK = [
  {
    id: 'assistant',
    index: '01',
    name: 'Assistant',
    category: 'Multilingual RAG',
    title: 'Ask in your own language.',
    subtitle: 'Cited answers, not guesses.',
    body:
      'Ask about software patents, open-source licensing or copyright, and the answer comes back with inline citations, the matched concepts and an action checklist. Language detection and cross-lingual matching run before retrieval, so a Hindi or Japanese question can still reach the English clause it needs.',
    features: ['Inline citations', 'Detected language', 'Action checklist'],
    cta: { label: 'Open the assistant', to: '/app' },
  },
  {
    id: 'knowledge',
    index: '02',
    name: 'Knowledge base',
    category: 'Curated corpus',
    title: 'Your documents, in the index.',
    subtitle: 'Index a policy, then ask about it.',
    body:
      'The knowledge base holds the retrieval corpus. Add a document, ingest it, and it is chunked and ranked with the rest of the sources. Every entry shows its chunk count, so the size of the corpus stays visible.',
    features: ['Ingest documents', 'Chunk counts', 'Remove entries'],
    cta: { label: 'Open the knowledge base', to: '/app/knowledge-base' },
  },
  {
    id: 'tools',
    index: '03',
    name: 'IP tools',
    category: 'Licence and protection',
    title: 'Check a licence. Rate the risk.',
    subtitle: 'Two tools, one cited corpus.',
    body:
      'Run an open-source licence check on a stack of dependencies, or work through a protection assessment for a feature. Both tools keep a short history, so earlier results stay easy to compare.',
    features: ['Licence check', 'Protection check', 'History'],
    cta: { label: 'Open IP tools', to: '/app/tools' },
  },
  {
    id: 'evidence',
    index: '04',
    name: 'Evidence pane',
    category: 'Retrieval inspector',
    title: 'See the chunks behind the answer.',
    subtitle: 'Every score stays visible.',
    body:
      'The inspector lists each retrieved chunk with its source, its section and its relevance score. Select a citation inside an answer and the matching chunk is highlighted, so a legal claim can be traced back to its text.',
    features: ['Relevance scores', 'Concept matches', 'Citation jump'],
    cta: { label: 'Try it in the workspace', to: '/app' },
  },
  {
    id: 'sessions',
    index: '05',
    name: 'Sessions',
    category: 'Saved workspace',
    title: 'Pick up where you stopped.',
    subtitle: 'Saved threads, one workspace.',
    body:
      'Every conversation is saved to your account with its title, language, jurisdiction and topic filters. Rename a thread or delete it, and the same preferences are waiting the next time you log in.',
    features: ['Saved threads', 'Rename and delete', 'Saved preferences'],
    cta: { label: 'Log in to your workspace', to: '/login' },
  },
];

export default function LandingPage() {
  const { user } = useAuth();
  const pageRef = useRef(null);
  const veilRef = useRef(null);
  const progressRef = useRef(null);
  const [chapter, setChapter] = useState(0);
  const [openWork, setOpenWork] = useState(null);
  const [active, setActive] = useState(true);
  const titleId = useId();

  const primaryCta = user
    ? { to: '/app', label: 'Open workspace' }
    : { to: '/signup', label: 'Get started' };

  const openCard = useCallback((id) => setOpenWork(id), []);

  // Pointer parallax for the scene and for the open card highlight.
  useEffect(() => {
    const onPointer = (event) => {
      studioState.pointerX = (event.clientX / window.innerWidth) * 2 - 1;
      studioState.pointerY = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    const onVisibility = () => setActive(!document.hidden);

    window.addEventListener('pointermove', onPointer, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.removeEventListener('pointermove', onPointer);
      document.removeEventListener('visibilitychange', onVisibility);
      resetStudioState();
    };
  }, []);

  // Scroll timeline: smooth scroll, page progress, background shift, chapters.
  useLayoutEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    studioState.reducedMotion = reduced;

    const page = pageRef.current;
    if (!page) return undefined;

    // Mobile address-bar resizes must not trigger a full ScrollTrigger refresh.
    ScrollTrigger.config({ ignoreMobileResize: true });

    let lenis = null;
    let tick = null;

    if (!reduced) {
      lenis = new Lenis({
        duration: 0.9,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.4,
      });
      lenis.on('scroll', ScrollTrigger.update);
      tick = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    // Section midpoints are measured on load and on resize only. Reading
    // offsetTop inside a scroll handler forces a layout on every frame.
    const sections = CHAPTERS.map((item) => document.getElementById(item.id));
    let mids = [];
    const measure = () => {
      mids = sections.map((el) => (el ? el.offsetTop + el.offsetHeight * 0.5 : 0));
    };
    measure();
    ScrollTrigger.addEventListener('refresh', measure);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: page,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          studioState.progress = self.progress;
          if (progressRef.current) {
            progressRef.current.style.transform = `scaleX(${self.progress})`;
          }

          // The chapter follows the section that crosses the middle of the view.
          const middle = self.scroll() + window.innerHeight * 0.5;
          let next = 0;
          for (let i = 0; i < mids.length; i += 1) {
            if (mids[i] <= middle) next = i;
          }
          setChapter((current) => (current === next ? current : next));
        },
      });

      if (!reduced && veilRef.current) {
        // Animating one overlay's opacity is composited. Animating the page
        // background colour repaints the whole viewport on every scroll tick.
        gsap.fromTo(
          veilRef.current,
          { opacity: 0 },
          {
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: page,
              start: 'top top',
              end: () => `+=${window.innerHeight * 1.4}`,
              scrub: true,
            },
          }
        );

        gsap.from('.st-glass-panel', {
          y: 70,
          opacity: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '#pov',
            start: 'top 80%',
            end: 'top 35%',
            scrub: true,
          },
        });

        // Only the offset animates, so the copy is never left invisible.
        gsap.from('.st-work-head, .st-chips', {
          y: 36,
          ease: 'power2.out',
          stagger: 0.1,
          scrollTrigger: { trigger: '#work', start: 'top 65%' },
        });
      }

      CHAPTERS.forEach((item, index) => {
        const from = index / CHAPTERS.length;
        const to = (index + 1) / CHAPTERS.length;

        // The scene follows each section, so the staging stays on its keyframe
        // no matter how tall the sections become.
        ScrollTrigger.create({
          trigger: `#${item.id}`,
          start: 'top top',
          end: 'bottom top',
          onUpdate: (self) => {
            studioState.progress = from + self.progress * (to - from);
          },
        });

      });
    }, page);

    return () => {
      ctx.revert();
      ScrollTrigger.removeEventListener('refresh', measure);
      if (tick) gsap.ticker.remove(tick);
      if (lenis) lenis.destroy();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  // Dark chrome once the hero red has faded out.
  const darkChrome = chapter > 0;

  const scrollTo = (event, id) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="studio" ref={pageRef} data-phase={darkChrome ? 'dark' : 'red'}>
      <div className="st-veil" ref={veilRef} aria-hidden="true" />
      <StudioCanvas active={active} />

      <header className="studio-nav">
        <Link to="/" className="st-brand" aria-label="LexTech AI home">
          <span className="st-brand-mark" aria-hidden="true">
            <Scale size={17} strokeWidth={2.2} />
          </span>
          <span className="st-brand-text">
            <span className="st-brand-name">LexTech AI</span>
            <span className="st-brand-cap">IP + software RAG</span>
          </span>
        </Link>

        <nav className="st-nav-right" aria-label="Primary">
          <a className="st-nav-link" href="#work" onClick={(e) => scrollTo(e, 'work')}>
            Product ↗
          </a>
          <a className="st-nav-link" href="#contact" onClick={(e) => scrollTo(e, 'contact')}>
            Let&apos;s talk ↗
          </a>
          <Link className="st-nav-link" to={user ? '/app' : '/login'}>
            {user ? 'Workspace ↗' : 'Log in ↗'}
          </Link>
        </nav>
      </header>

      <main>
        {/* 01 — Hero */}
        <section id="hero" className="st-section st-hero" aria-labelledby={`${titleId}-hero`}>
          <p className="st-hand one" aria-hidden="true">make it cite</p>
          <p className="st-hand two" aria-hidden="true">draft → check → ship</p>

          <div className="st-hero-copy">
            <span className="st-hero-eyebrow">
              <span className="st-dot" aria-hidden="true" />
              Multilingual IP &amp; software RAG
            </span>
            <h1 className="st-hero-statement" id={`${titleId}-hero`}>
              Ask in your language.
              <br />
              Get answers you can <em>cite</em>.
            </h1>
            <p className="st-hero-sub">
              LexTech AI answers questions about patents, trademarks, copyright and
              open-source licensing, then shows the sources behind every answer.
            </p>
            <div className="st-hero-actions">
              <Link className="st-btn st-btn-ink" to={primaryCta.to}>
                {primaryCta.label}
                <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
              </Link>
              <a
                className="st-scroll-link"
                href="#pov"
                onClick={(e) => scrollTo(e, 'pov')}
              >
                Scroll to make it real ↓
              </a>
            </div>
          </div>

          <div className="st-hero-side" aria-hidden="true">
            <span>Source-cited answers</span>
            <span>8+ languages · 4 jurisdictions</span>
          </div>
        </section>

        {/* 02 — Point of view */}
        <section id="pov" className="st-section st-pov">
          <div className="st-glass-panel">
            <p className="st-panel-label">02 / The point of view</p>
            <h2 className="st-panel-heading">
              Less noise.
              <em>More meaning.</em>
            </h2>
            <p className="st-panel-body">
              Most chatbots answer from memory. LexTech AI retrieves from a curated
              corpus, ranks every chunk and returns inline citations with an action
              checklist. A claim can be checked before it reaches a filing.
            </p>
          </div>
        </section>

        {/* 03 — Selected work */}
        <section id="work" className="st-section st-work" aria-labelledby={`${titleId}-work`}>
          <div className="st-work-head">
            <div>
              <span className="st-section-tag">
                <span className="st-dot" aria-hidden="true" />
                03 / Selected work
              </span>
              <h2 className="st-display" id={`${titleId}-work`} style={{ marginTop: 14 }}>
                Selected work<span className="st-period">.</span>
              </h2>
            </div>
            <p className="st-work-note">
              Five paths through one workspace. Open a card to see what it does.
            </p>
          </div>

          <div className="st-chips" role="list">
            {WORK.map((item) => (
              <button
                key={item.id}
                type="button"
                role="listitem"
                className={`st-chip ${openWork === item.id ? 'is-active' : ''}`}
                onMouseEnter={() => {
                  studioState.highlight = item.id;
                }}
                onMouseLeave={() => {
                  studioState.highlight = null;
                }}
                onFocus={() => {
                  studioState.highlight = item.id;
                }}
                onBlur={() => {
                  studioState.highlight = null;
                }}
                onClick={() => openCard(item.id)}
                aria-haspopup="dialog"
              >
                <span className="st-chip-num">{item.index}</span>
                {item.name}
                <span aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
        </section>

        {/* 04 — Languages */}
        <section id="languages" className="st-section st-lang" aria-labelledby={`${titleId}-lang`}>
          <div>
            <span className="st-section-tag">
              <span className="st-dot" aria-hidden="true" />
              04 / Languages
            </span>
            <h2 className="st-display" id={`${titleId}-lang`} style={{ marginTop: 14 }}>
              Ask in your script<span className="st-period">.</span>
            </h2>
          </div>
          <div className="st-lang-grid">
            {LANGUAGES.map((lang) => (
              <div className="st-lang-pill" key={lang.code}>
                <span>{lang.code}</span>
                <span>{lang.name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 05 — Closing CTA */}
        <section id="contact" className="st-section st-cta" aria-labelledby={`${titleId}-cta`}>
          <p className="st-hand one" aria-hidden="true">answers, with receipts</p>
          <p className="st-hand two" aria-hidden="true">no guesses</p>

          <div className="st-cta-inner">
            <span className="st-cta-eyebrow">05 / Start</span>
            <h2 className="st-cta-title" id={`${titleId}-cta`}>
              <span className="st-cta-line">Let&apos;s make</span>
              <span className="st-cta-serif">
                it real<span className="st-asterisk">*</span>.
              </span>
            </h2>
            <div className="st-cta-actions">
              <Link className="st-btn st-btn-paper" to={primaryCta.to}>
                {primaryCta.label}
                <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
              </Link>
              <a className="st-cta-mail" href="#work" onClick={(e) => scrollTo(e, 'work')}>
                See the product
              </a>
            </div>
            <p className="st-cta-eyebrow" style={{ letterSpacing: '0.06em' }}>
              *LexTech AI provides general information, not legal advice.
            </p>
          </div>
        </section>
      </main>

      <footer className="st-footer">
        <span>LexTech AI · © {new Date().getFullYear()}</span>
        <span>Multilingual IP &amp; software RAG</span>
        <Link to={user ? '/app' : '/login'}>{user ? 'Workspace ↗' : 'Log in ↗'}</Link>
      </footer>

      <div className="studio-progress" aria-hidden="true">
        <span ref={progressRef} />
      </div>

      <div className="studio-hud" aria-hidden="true">
        <span>
          {String(chapter + 1).padStart(2, '0')} / {String(CHAPTERS.length).padStart(2, '0')}{' '}
          {CHAPTERS[chapter].name}
        </span>
        <span className="st-hud-mid">Scroll to explore ↓</span>
        <span>Make it real</span>
      </div>

      <WorkModal
        item={WORK.find((work) => work.id === openWork) || null}
        onClose={() => setOpenWork(null)}
      />
    </div>
  );
}
