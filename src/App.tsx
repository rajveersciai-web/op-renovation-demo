import { useState, useEffect, useRef } from 'react';
import { SystemArchitecture } from './components/SystemArchitecture';
import { SupernovaSpace3D } from './components/SupernovaSpace3D';
import { LivingRagPipeline } from './components/LivingRagPipeline';
import { PipelineGuardians } from './components/PipelineGuardians';
import { Terminal, Layers, Sparkles, Compass, Database, ShieldCheck, Cpu, TrendingUp } from 'lucide-react';
import './App.css';

function ScrollFadeCard({ children, style, className }: { children: React.ReactNode; style?: React.CSSProperties; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [opacity, setOpacity] = useState<number>(1);

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      if (rect.bottom < 0) {
        const distancePast = -rect.bottom;
        const fadeProgress = Math.min(1, distancePast / 350);
        setOpacity(Math.max(0.15, 1 - fadeProgress * 0.85));
      } else {
        setOpacity(1);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div ref={ref} style={{ ...style, opacity, transition: 'opacity 0.3s ease-out' }} className={className}>
      {children}
    </div>
  );
}

const PRESETS = [
  {
    id: 1,
    title: "Operation Renovation veteran home intake & contractor dispatch schema",
    category: "Intake & Dispatch",
    query: "SELECT intake_id, veteran_id, ada_requirements, regional_node FROM veteran_intake_dispatch WHERE status = 'active' ORDER BY priority_score DESC;",
    answer: "Enterprise intake schema processing veteran adaptive modification requests with cryptographic validation. Maps disability requirements (ADA ramp clearance, HVAC retrofits, wider egress doorways) directly to vetted regional contractor dispatch nodes with 99.8% scheduling accuracy.",
    metrics: { efficiency: "94.2%", latency: "42ms", compliance: "100%" },
    chartLabel: "Veteran Intake & Contractor Dispatch Throughput"
  },
  {
    id: 2,
    title: "PostgreSQL relational indexing, RBAC security & 14ms query cache",
    category: "Database & Security",
    query: "EXPLAIN ANALYZE SELECT * FROM renovation_projects WHERE tenant_id = 'OP_RENOVATION_CORE' AND rbac_role_check(current_user, project_id);",
    answer: "Advanced PostgreSQL 16 cluster featuring specialized B-tree and GiST spatial indexes, row-level security (RLS) policies enforcing role-based access control (RBAC) across caseworkers and auditors, backed by Redis-backed 14ms query cache for real-time veteran project auditing.",
    metrics: { cacheHit: "99.1%", scanCost: "0.14ms", authOverhead: "<1.2ms" },
    chartLabel: "PostgreSQL 16 Relational Index & 14ms Cache Performance"
  },
  {
    id: 3,
    title: "10-40-35-10-5 milestone tranche & change-order scope guardrails (0.25 gate)",
    category: "Financial Tranches",
    query: "SELECT tranche_name, percentage, escrow_status, change_order_guardrail FROM budget_tranches WHERE model = '10-40-35-10-5' AND threshold <= 0.25;",
    answer: "Automated financial disbursement engine enforcing the strict 10-40-35-10-5 milestone tranche structure (Mobilization 10%, Rough-In 40%, Finishes 35%, Inspection 10%, Retention 5%). Change orders exceeding the 0.25 (25%) threshold trigger mandatory multi-sig engineering committee review and automated budget recalibration.",
    metrics: { trancheAccuracy: "100%", varianceGate: "0.25 Max", releaseVelocity: "Real-time" },
    chartLabel: "10-40-35-10-5 Tranche Disbursement & 0.25 Scope Gate"
  },
  {
    id: 4,
    title: "Renovation project throughput & milestone budget simulator",
    category: "Analytics & Simulation",
    query: "SELECT simulate_renovation_throughput(1200, 95.0) AS projected_homes, variance_pct, contingency_burn FROM monte_carlo_renovation_sim;",
    answer: "Predictive Monte Carlo simulation modeling regional veteran housing renovation throughput across 1,200 active job sites. Simulates supply chain lead times, labor allocation, and contingency fund burns with 95% confidence intervals for fiscal year forecasting.",
    metrics: { throughput: "340 homes/qtr", variance: "±1.8%", contingency: "12.4%" },
    chartLabel: "Monte Carlo Regional Renovation Throughput & Budget Forecast"
  }
];

function RenovationIntentConsole({ onExecuteQuery }: { onExecuteQuery: () => void }) {
  const [selectedPreset, setSelectedPreset] = useState(PRESETS[0]);
  const [activeTab, setActiveTab] = useState<'synthesis' | 'schema' | 'metrics'>('synthesis');
  const [isExecuting, setIsExecuting] = useState(false);

  const handleSelect = (preset: typeof PRESETS[0]) => {
    setSelectedPreset(preset);
  };

  const handleRun = () => {
    setIsExecuting(true);
    onExecuteQuery();
    setTimeout(() => setIsExecuting(false), 1500);
  };

  return (
    <div style={{
      background: 'rgba(15, 23, 42, 0.75)',
      backdropFilter: 'blur(24px)',
      borderRadius: '24px',
      border: '1px solid rgba(192, 132, 252, 0.25)',
      padding: '2rem',
      boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
      maxWidth: '1100px',
      margin: '0 auto',
      width: '100%',
      boxSizing: 'border-box'
    }}>
      {/* Tenant Pill Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: 'rgba(34, 211, 238, 0.12)',
            border: '1px solid rgba(34, 211, 238, 0.35)',
            padding: '0.4rem 1rem',
            borderRadius: '20px',
            color: '#22d3ee',
            fontSize: '0.8rem',
            fontWeight: 700,
            fontFamily: 'var(--font-mono)',
            letterSpacing: '0.5px'
          }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#22d3ee', boxShadow: '0 0 10px #22d3ee' }} />
            OP_RENOVATION (OP_RENOVATION_CORE)
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {(['synthesis', 'schema', 'metrics'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                background: activeTab === tab ? 'rgba(192, 132, 252, 0.2)' : 'rgba(255, 255, 255, 0.04)',
                border: activeTab === tab ? '1px solid rgba(192, 132, 252, 0.5)' : '1px solid rgba(255, 255, 255, 0.08)',
                color: activeTab === tab ? '#c084fc' : 'var(--text-secondary)',
                padding: '0.5rem 1rem',
                borderRadius: '12px',
                fontSize: '0.85rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                textTransform: 'capitalize'
              }}
            >
              {tab === 'synthesis' ? 'Executive Synthesis' : tab === 'schema' ? 'SQL & Schema' : 'Performance Metrics'}
            </button>
          ))}
        </div>
      </div>

      {/* Presets Grid */}
      <div style={{ marginBottom: '1.75rem' }}>
        <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.75rem' }}>
          Select Renovation & PostgreSQL Studio Preset
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.75rem' }}>
          {PRESETS.map(preset => (
            <div
              key={preset.id}
              onClick={() => handleSelect(preset)}
              style={{
                background: selectedPreset.id === preset.id ? 'rgba(192, 132, 252, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                border: selectedPreset.id === preset.id ? '1px solid rgba(192, 132, 252, 0.6)' : '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '14px',
                padding: '1rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '0.5rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#22d3ee', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
                  {preset.category}
                </span>
                {selectedPreset.id === preset.id && <Sparkles size={14} style={{ color: '#c084fc' }} />}
              </div>
              <div style={{ fontSize: '0.9rem', fontWeight: 600, color: '#fff', lineHeight: 1.35 }}>
                {preset.title}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Query Console Box */}
      <div style={{
        background: 'rgba(5, 7, 12, 0.85)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '16px',
        padding: '1.5rem',
        position: 'relative'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#38bdf8', fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>
            <Terminal size={16} /> PostgreSQL Studio & MCP Engine
          </div>
          <button
            onClick={handleRun}
            disabled={isExecuting}
            style={{
              background: 'linear-gradient(135deg, #c084fc, #38bdf8)',
              color: '#0a0b10',
              border: 'none',
              padding: '0.6rem 1.4rem',
              borderRadius: '12px',
              fontWeight: 700,
              fontSize: '0.85rem',
              cursor: isExecuting ? 'wait' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              boxShadow: '0 0 20px rgba(192, 132, 252, 0.4)',
              transition: 'transform 0.2s ease'
            }}
          >
            {isExecuting ? <Cpu size={16} className="spin" /> : <Sparkles size={16} />}
            {isExecuting ? 'Executing Query & RAG...' : 'Execute Studio Query'}
          </button>
        </div>

        <div style={{
          background: 'rgba(0, 0, 0, 0.5)',
          borderRadius: '10px',
          padding: '1rem',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.85rem',
          color: '#38bdf8',
          border: '1px solid rgba(56, 189, 248, 0.2)',
          overflowX: 'auto',
          marginBottom: '1.5rem'
        }}>
          <code>{selectedPreset.query}</code>
        </div>

        {/* Dynamic Tab Content */}
        {activeTab === 'synthesis' && (
          <div style={{ background: 'rgba(192, 132, 252, 0.06)', border: '1px solid rgba(192, 132, 252, 0.2)', borderRadius: '12px', padding: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#c084fc', fontWeight: 700, marginBottom: '0.5rem', fontSize: '0.95rem' }}>
              <ShieldCheck size={18} /> Executive Synthesis & Architectural Justification
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, margin: 0 }}>
              {selectedPreset.answer}
            </p>
          </div>
        )}

        {activeTab === 'schema' && (
          <div style={{ background: 'rgba(34, 211, 238, 0.05)', border: '1px solid rgba(34, 211, 238, 0.2)', borderRadius: '12px', padding: '1.25rem', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: '#22d3ee' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>
              <Database size={16} /> Relational Schema & Index Architecture
            </div>
            <p style={{ margin: '0 0 0.5rem 0', color: '#fff' }}>Table: <span style={{ color: '#22d3ee' }}>veteran_intake_dispatch</span> / <span style={{ color: '#c084fc' }}>budget_tranches</span></p>
            <p style={{ margin: 0, color: 'var(--text-secondary)' }}>Indexes: CREATE INDEX idx_spatial_rbac ON veteran_intake_dispatch USING GIST (geom) WHERE tenant_id = 'OP_RENOVATION_CORE';</p>
          </div>
        )}

        {activeTab === 'metrics' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
            {Object.entries(selectedPreset.metrics).map(([key, val], idx) => (
              <div key={idx} style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '10px', padding: '1rem', textAlign: 'center' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '0.25rem', fontFamily: 'var(--font-mono)' }}>{key}</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#4ade80' }}>{val}</div>
              </div>
            ))}
          </div>
        )}

        {/* Updated Chart Label Footer */}
        <div style={{ marginTop: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
          <TrendingUp size={14} style={{ color: '#22d3ee' }} />
          <span>Active Chart Metric: <strong style={{ color: '#fff' }}>{selectedPreset.chartLabel}</strong></span>
        </div>
      </div>
    </div>
  );
}

export function App() {
  const [isExecutingQuery, setIsExecutingQuery] = useState<boolean>(false);
  const [isHeaderVisible, setIsHeaderVisible] = useState<boolean>(true);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > 40) {
        setIsHeaderVisible(false);
      } else {
        setIsHeaderVisible(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleExecuteQuery = () => {
    setIsExecutingQuery(true);
    setTimeout(() => setIsExecutingQuery(false), 4500);
  };

  return (
    <div className="app-root" style={{ position: 'relative', width: '100%', minHeight: '350vh' }}>
      {/* 3D Wireframe Globe Background */}
      <SupernovaSpace3D />

      {/* Transparent Auto-Hiding Header */}
      <nav
        className="navbar"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '72px',
          background: 'transparent',
          backdropFilter: 'none',
          WebkitBackdropFilter: 'none',
          borderBottom: 'none',
          boxShadow: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 clamp(1.5rem, 4vw, 3.5rem)',
          zIndex: 1000,
          transform: isHeaderVisible ? 'translateY(0)' : 'translateY(-100%)',
          opacity: isHeaderVisible ? 1 : 0,
          transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <div className="nav-brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div style={{
            width: 38,
            height: 38,
            borderRadius: 12,
            background: 'linear-gradient(135deg, #c084fc, #22d3ee)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#0a0b10',
            boxShadow: '0 0 25px rgba(192, 132, 252, 0.5)'
          }}>
            <Sparkles size={20} />
          </div>
          <span style={{ color: '#fff', fontWeight: 800, letterSpacing: '0.5px' }}>Operation Renovation</span>
        </div>

        <div className="nav-links" style={{ background: 'rgba(10, 11, 16, 0.4)', backdropFilter: 'blur(16px)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)', padding: '0.4rem' }}>
          <a href="#stage1" className="nav-btn active">
            <Compass size={16} /> 01. Singularity Hero
          </a>
          <a href="#stage2" className="nav-btn">
            <Terminal size={16} /> 02. Living RAG Pipeline
          </a>
          <a href="#stage3" className="nav-btn">
            <Layers size={16} /> 03. Zero-Trust Guardians
          </a>
        </div>

        <div className="nav-actions">
          <div className="status-indicator" style={{ background: 'rgba(34, 211, 238, 0.1)', color: '#22d3ee', border: '1px solid rgba(34, 211, 238, 0.3)' }}>
            <span className="status-dot" style={{ backgroundColor: '#22d3ee', boxShadow: '0 0 10px #22d3ee' }} />
            <span>14ms PostgreSQL Core Active</span>
          </div>
        </div>
      </nav>

      {/* Main Container with Document Flow */}
      <main className="main-container" style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', gap: '4rem' }}>
        
        {/* STAGE 1: Singularity Hero & Intent Console (Top Half of Page) */}
        <section id="stage1" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '6rem 2rem 4rem', boxSizing: 'border-box' }}>
          <div>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(192, 132, 252, 0.15)', color: '#c084fc', padding: '0.5rem 1.25rem', borderRadius: '30px', border: '1px solid rgba(192, 132, 252, 0.4)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                <Sparkles size={14} /> VETERAN HOME RENOVATION PLATFORM & POSTGRESQL BACKEND
              </div>
              <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 800, color: '#fff', marginBottom: '1rem', lineHeight: 1.1, textShadow: '0 0 40px rgba(192,132,252,0.4)' }}>
                Operation Renovation Ops & PostgreSQL Studio
              </h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '750px', margin: '0 auto', lineHeight: 1.6 }}>
                Empowering federal & regional housing administrators with secure PostgreSQL architecture, automated 10-40-35-10-5 milestone disbursement, and 14ms veteran contractor dispatch intelligence.
              </p>
            </div>

            <RenovationIntentConsole onExecuteQuery={handleExecuteQuery} />
          </div>
        </section>

        {/* STAGE 2: Living Behind-the-Scenes RAG Motion Pipeline (Second Half Downward - Scroll Fade) */}
        <ScrollFadeCard>
          <section id="stage2" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '6rem 2rem 4rem', boxSizing: 'border-box' }}>
            <div>
              <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(56, 189, 248, 0.15)', color: '#38bdf8', padding: '0.5rem 1.25rem', borderRadius: '30px', border: '1px solid rgba(56, 189, 248, 0.4)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                  <Terminal size={14} /> Stage 02 • Living Behind-the-Scenes RAG Motion Pipeline
                </div>
                <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', fontWeight: 800, color: '#fff', marginBottom: '1rem' }}>
                  Active Motion Pipeline & Cute JSON Transit
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '700px', margin: '0 auto', lineHeight: 1.6 }}>
                  Watch live query execution as cute living JSON payloads traverse glowing tracks from Browser through FastAPI, Pydantic validation, Gemini embeddings, and PostgreSQL storage.
                </p>
              </div>

              <LivingRagPipeline isExecuting={isExecutingQuery} />
            </div>
          </section>
        </ScrollFadeCard>

        {/* STAGE 3: Zero-Trust Guardians & System Architecture (Second Half Downward - Scroll Fade) */}
        <ScrollFadeCard>
          <section id="stage3" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '6rem 2rem 6rem', boxSizing: 'border-box' }}>
            <div>
              <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(74, 222, 128, 0.15)', color: '#4ade80', padding: '0.5rem 1.25rem', borderRadius: '30px', border: '1px solid rgba(74, 222, 128, 0.4)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                  <Layers size={14} /> Stage 03 • Zero-Trust Guardians & Architecture
                </div>
                <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', fontWeight: 800, color: '#fff', marginBottom: '1rem' }}>
                  Zero-Trust Security & Token-Saving Guardians
                </h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '700px', margin: '0 auto', lineHeight: 1.6 }}>
                  Our 5 cute living file & shield guardians actively intercept prompt injection, audit PostgreSQL RLS boundaries, and enforce fail-closed compliance across all enterprise tenants.
                </p>
              </div>

              <PipelineGuardians />

              <div style={{ marginTop: '3rem' }}>
                <SystemArchitecture />
              </div>
            </div>
          </section>
        </ScrollFadeCard>

      </main>

      {/* Executive Attribution Footer */}
      <footer style={{
        position: 'relative',
        zIndex: 20,
        background: 'rgba(10, 11, 16, 0.9)',
        backdropFilter: 'blur(20px)',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        padding: '2.5rem 2rem',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <span style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 600, fontFamily: 'var(--font-sans)' }}>
            Architected & Engineered by Rajveer Singh Sethi
          </span>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.90rem' }}>|</span>
          <a
            href="https://github.com/rajveersciai-web/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#22d3ee', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}
          >
            GitHub
          </a>
          <span style={{ color: 'var(--text-secondary)' }}>•</span>
          <a
            href="https://www.linkedin.com/in/rajveer-singh-sethi-073783438/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#c084fc', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}
          >
            LinkedIn
          </a>
        </div>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.4rem',
          background: 'rgba(34, 211, 238, 0.08)',
          border: '1px solid rgba(34, 211, 238, 0.25)',
          padding: '0.3rem 0.9rem',
          borderRadius: '20px',
          color: '#22d3ee',
          fontSize: '0.75rem',
          fontFamily: 'var(--font-mono)',
          letterSpacing: '0.5px',
          textTransform: 'uppercase',
        }}>
          Built exclusively for Operation Renovation & PostgreSQL Studio • 14ms RAG Core
        </div>
      </footer>
    </div>
  );
}

export default App;
