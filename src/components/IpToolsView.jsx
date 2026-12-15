import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Scale,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  Check,
  BookOpen,
  History,
} from 'lucide-react';
import { Select } from './ui/Select.jsx';
import { Button } from './ui/Button.jsx';
import { WorkspaceObject } from './WorkspaceObject.jsx';

const LICENSE_OPTIONS = ['MIT', 'Apache-2.0', 'BSD-3-Clause', 'MPL-2.0', 'LGPL-3.0', 'GPL-3.0', 'AGPL-3.0'];

const DISTRIBUTION_OPTIONS = [
  { value: 'saas', label: 'Cloud SaaS / Hosted API (Network Interaction)' },
  { value: 'distributed', label: 'Distributed Binary / Mobile App / On-Prem Docker' },
  { value: 'internal', label: 'Strictly Internal R&D Tooling' },
];

const VISIBILITY_OPTIONS = [
  { value: 'backend', label: 'Server-Side / Cloud Backend (Non-Observable)' },
  { value: 'client', label: 'Client-Side / Edge / SDK / Binary (Observable)' },
  { value: 'hardware', label: 'Embedded Firmware / Hardware-Coupled System' },
];

const INNOVATION_OPTIONS = [
  { value: 'algorithm', label: 'AI/ML Pipeline, Model Weights, or Ranking Algorithm' },
  { value: 'protocol', label: 'Compression, Cryptography, or Network Protocol' },
  { value: 'api', label: 'API Design / Developer SDK' },
  { value: 'brand', label: 'SaaS Product Name, Logo & Domain' },
];

const JURISDICTION_OPTIONS = [
  { value: 'US', label: 'United States (USPTO / DTSA)' },
  { value: 'EU', label: 'Europe (EPO / EU Trade Secrets)' },
  { value: 'India', label: 'India (Section 3(k) / Copyright)' },
  { value: 'Global', label: 'Global / PCT Multi-Region' },
];

export function IpToolsView({ language, onSendToChat }) {
  const [selectedLicenses, setSelectedLicenses] = useState(['Apache-2.0', 'AGPL-3.0']);
  const [distributionModel, setDistributionModel] = useState('saas');
  const [ossResult, setOssResult] = useState(null);
  const [ossLoading, setOssLoading] = useState(false);

  const [visibility, setVisibility] = useState('backend');
  const [innovationType, setInnovationType] = useState('algorithm');
  const [protJurisdiction, setProtJurisdiction] = useState('US');
  const [protResult, setProtResult] = useState(null);
  const [protLoading, setProtLoading] = useState(false);
  const [history, setHistory] = useState([]);

  const loadHistory = useCallback(async () => {
    try {
      const resp = await fetch('/api/assess/history', { credentials: 'include' });
      if (resp.ok) {
        const data = await resp.json();
        setHistory(data.runs || []);
      }
    } catch {
      // ignore offline error
    }
  }, []);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const toggleLicense = (lic) => {
    setSelectedLicenses((prev) =>
      prev.includes(lic) ? prev.filter((l) => l !== lic) : [...prev, lic]
    );
  };

  const runOssAssessment = async () => {
    setOssLoading(true);
    try {
      const resp = await fetch('/api/assess/license', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          licenses: selectedLicenses,
          distributionModel,
          language: language === 'auto' ? 'en' : language,
        }),
      });
      const data = await resp.json();
      setOssResult(data);
      loadHistory();
    } finally {
      setOssLoading(false);
    }
  };

  const runProtectionAssessment = async () => {
    setProtLoading(true);
    try {
      const resp = await fetch('/api/assess/protection', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          visibility,
          innovationType,
          jurisdiction: protJurisdiction,
          language: language === 'auto' ? 'en' : language,
        }),
      });
      const data = await resp.json();
      setProtResult(data);
      loadHistory();
    } finally {
      setProtLoading(false);
    }
  };

  return (
    <div className="page-scroll">
      <div className="page-container">
        <header className="ws-page-head">
          <div className="ws-page-head-copy">
            <span className="ws-page-eyebrow">Assessments</span>
            <h1>IP tools</h1>
            <p>Run a license or protection check, then continue the analysis in the assistant.</p>
          </div>
          <WorkspaceObject variant="tools" className="ws-head-3d" />
        </header>

        <div className="tools-grid">
          {/* Tool 1: OSS Compliance Checker */}
          <motion.div
            className="panel-primary tool-card"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="tool-card-body">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <Scale size={18} strokeWidth={1.8} style={{ color: 'var(--accent-ink)' }} />
                <h2 className="panel-heading">OSS License &amp; SaaS Risk Checker</h2>
              </div>
              <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', margin: '0 0 18px', lineHeight: 1.55 }}>
                Select dependencies in your stack and deployment model to run a RAG-backed copyleft &amp; SBOM risk check.
              </p>

              <div className="field">
                <label>Stack Licenses</label>
                <div className="license-chip-grid" role="group" aria-label="Stack Licenses">
                  {LICENSE_OPTIONS.map((lic) => {
                    const active = selectedLicenses.includes(lic);
                    return (
                      <button
                        key={lic}
                        type="button"
                        aria-pressed={active}
                        className={`lt-license-chip ${active ? 'selected' : ''}`}
                        onClick={() => toggleLicense(lic)}
                      >
                        {active && <Check size={12} strokeWidth={2.4} />}
                        <span>{lic}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="field" style={{ marginTop: 14 }}>
                <label htmlFor="tool-dist-model">Distribution / Delivery Model</label>
                <Select
                  id="tool-dist-model"
                  value={distributionModel}
                  onValueChange={setDistributionModel}
                  options={DISTRIBUTION_OPTIONS}
                  ariaLabel="Distribution / Delivery Model"
                />
              </div>
            </div>

            <div style={{ marginTop: 14 }}>
              <Button
                variant="primary"
                onClick={runOssAssessment}
                disabled={ossLoading || selectedLicenses.length === 0}
              >
                {ossLoading ? 'Evaluating…' : 'Run License RAG Check'}
              </Button>

              {ossResult && (
                <div
                  className="panel-secondary"
                  style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 10 }}
                >
                  {ossResult.riskFlags?.map((flag, idx) => {
                    const badgeClass =
                      flag.level === 'high' ? 'high' : flag.level === 'medium' ? 'med' : 'low';
                    return (
                      <div
                        key={idx}
                        style={{
                          padding: '10px 12px',
                          borderRadius: 'var(--radius-md)',
                          background: 'var(--bg-surface)',
                          border: '1px solid var(--border-hairline)',
                          fontSize: 12.5,
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 4 }}>
                          <span style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
                            {flag.level === 'low' ? (
                              <CheckCircle2 size={14} strokeWidth={1.8} style={{ color: 'var(--status-low-fg)' }} />
                            ) : (
                              <AlertTriangle size={14} strokeWidth={1.8} style={{ color: flag.level === 'high' ? 'var(--status-high-fg)' : 'var(--status-med-fg)' }} />
                            )}
                            <span>{flag.license}</span>
                          </span>
                          <span className={`badge mono ${badgeClass}`}>
                            {flag.level.toUpperCase()} RISK
                          </span>
                        </div>
                        <div style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>{flag.note}</div>
                      </div>
                    );
                  })}

                  {ossResult.citations && ossResult.citations.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 2 }}>
                      {ossResult.citations.slice(0, 3).map((cit) => (
                        <span key={cit.chunkId} className="badge mono" style={{ fontSize: 11 }}>
                          <BookOpen size={11} strokeWidth={1.8} /> [{cit.citationNumber}] {cit.docTitle.slice(0, 26)}…
                        </span>
                      ))}
                    </div>
                  )}

                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() =>
                      onSendToChat(
                        `Analyze OSS compliance and SBOM obligations for ${selectedLicenses.join(', ')} in a ${distributionModel} architecture.`
                      )
                    }
                  >
                    <span>Deep-Dive in Multilingual RAG</span>
                    <ArrowRight size={14} strokeWidth={1.8} />
                  </Button>
                </div>
              )}
            </div>
          </motion.div>

          {/* Tool 2: Software IP Protection Strategy Advisor */}
          <motion.div
            className="panel-primary tool-card"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, delay: 0.05 }}
          >
            <div className="tool-card-body">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <ShieldCheck size={18} strokeWidth={1.8} style={{ color: 'var(--accent-ink)' }} />
                <h2 className="panel-heading">Software IP Protection Strategy Advisor</h2>
              </div>
              <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', margin: '0 0 18px', lineHeight: 1.55 }}>
                Determine whether your software asset fits a Patent, Trade Secret, Copyright, or Trademark strategy.
              </p>

              <div className="field">
                <label htmlFor="tool-visibility">Where Does the Technical Asset Execute?</label>
                <Select
                  id="tool-visibility"
                  value={visibility}
                  onValueChange={setVisibility}
                  options={VISIBILITY_OPTIONS}
                  ariaLabel="Where Does the Technical Asset Execute?"
                />
              </div>

              <div className="field">
                <label htmlFor="tool-innovation">Asset / Innovation Type</label>
                <Select
                  id="tool-innovation"
                  value={innovationType}
                  onValueChange={setInnovationType}
                  options={INNOVATION_OPTIONS}
                  ariaLabel="Asset / Innovation Type"
                />
              </div>

              <div className="field">
                <label htmlFor="tool-jurisdiction">Target Jurisdiction</label>
                <Select
                  id="tool-jurisdiction"
                  value={protJurisdiction}
                  onValueChange={setProtJurisdiction}
                  options={JURISDICTION_OPTIONS}
                  ariaLabel="Target Jurisdiction"
                />
              </div>
            </div>

            <div style={{ marginTop: 14 }}>
              <Button variant="primary" onClick={runProtectionAssessment} disabled={protLoading}>
                {protLoading ? 'Analyzing…' : 'Recommend IP Strategy'}
              </Button>

              {protResult && (
                <div
                  className="panel-secondary"
                  style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 10 }}
                >
                  {protResult.recommendations?.map((rec, idx) => (
                    <div
                      key={idx}
                      style={{
                        padding: '12px',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border-hairline)',
                        background: 'var(--bg-surface)',
                        fontSize: 12.5,
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 5 }}>
                        <span style={{ fontWeight: 600, fontFamily: 'var(--font-serif)', fontSize: 14 }}>
                          {rec.strategy}
                        </span>
                        <span className="badge accent mono">{rec.fit}</span>
                      </div>
                      <div style={{ color: 'var(--text-secondary)', lineHeight: 1.55 }}>{rec.reason}</div>
                    </div>
                  ))}

                  {protResult.citations && protResult.citations.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 2 }}>
                      {protResult.citations.slice(0, 3).map((cit) => (
                        <span key={cit.chunkId} className="badge mono" style={{ fontSize: 11 }}>
                          <BookOpen size={11} strokeWidth={1.8} /> [{cit.citationNumber}] {cit.docTitle.slice(0, 26)}…
                        </span>
                      ))}
                    </div>
                  )}

                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() =>
                      onSendToChat(
                        `Compare patent vs trade secret vs copyright protection in ${protJurisdiction} for a ${visibility} ${innovationType}.`
                      )
                    }
                  >
                    <span>Ask RAG Assistant with Citations</span>
                    <ArrowRight size={14} strokeWidth={1.8} />
                  </Button>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {history.length > 0 && (
          <div className="panel-primary">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <History size={16} strokeWidth={1.8} style={{ color: 'var(--accent-ink)' }} />
              <h3 className="panel-heading" style={{ fontSize: '1.0625rem' }}>
                Saved Assessment History
              </h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {history.slice(0, 6).map((run) => {
                const isOss = run.toolType === 'oss-license';
                const summary = isOss
                  ? `${(run.inputPayload?.licenses || []).join(', ')} (${run.inputPayload?.distributionModel || 'saas'})`
                  : `${run.inputPayload?.visibility || 'backend'} · ${run.inputPayload?.innovationType || 'algorithm'} · ${run.inputPayload?.jurisdiction || 'US'}`;
                return (
                  <div key={run.id} className="kb-doc-item" style={{ padding: '10px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <span className="badge accent mono">
                        {isOss ? 'OSS RISK' : 'IP STRATEGY'}
                      </span>
                      <span style={{ fontSize: 13, fontWeight: 500 }}>{summary}</span>
                    </div>
                    <span className="badge mono" style={{ fontSize: 11 }}>
                      {new Date(run.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
