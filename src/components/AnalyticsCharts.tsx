import React, { useState } from 'react';
import { TrendingUp, Shield, DollarSign, Zap } from 'lucide-react';

interface AnalyticsChartsProps {
  queryTopic?: string;
}

export const AnalyticsCharts: React.FC<AnalyticsChartsProps> = ({ queryTopic }) => {
  // Simulator state for SaaS Subscriber ARR & Unit Economics Simulator
  const [activeMerchants, setActiveMerchants] = useState<number>(400);
  const [subscriptionTiers, setSubscriptionTiers] = useState<number>(12);
  const [avgAOV, setAvgAOV] = useState<number>(89); // $49 to $499
  const [tokenOptimizationTier, setTokenOptimizationTier] = useState<number>(85); // 50% to 95%

  // Calculations for SaaS Simulator
  const totalSubscribers = activeMerchants * 50 + subscriptionTiers * 250;
  const projectedARR_M = (totalSubscribers * avgAOV * 12) / 1000000;
  const tokenSavingsPct = tokenOptimizationTier;
  const estimatedValuation_M = projectedARR_M * 12.0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', width: '100%', marginTop: '1.5rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '-0.5rem' }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
          <TrendingUp size={22} color="#22d3ee" /> FunnelKit & Sublium Commerce Analytics, GMV Growth & ARR Simulator
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Deterministic checkout latency, token-cost savings telemetry, and interactive WooCommerce SaaS margin economics.
          {queryTopic ? <span style={{ display: 'block', marginTop: '0.3rem', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#22d3ee' }}>Active Intent Focus: "{queryTopic}"</span> : null}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
        
        {/* Chart 1: Competitor Latency & Accuracy Benchmark (FunnelKit vs Recharge & WooCommerce) */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderRadius: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Shield size={16} color="#c084fc" /> FunnelKit & Sublium vs Competitors
            </h3>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(192, 132, 252, 0.1)', color: '#c084fc', padding: '0.2rem 0.5rem', borderRadius: '6px' }}>
              14ms vs Legacy
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Comparing end-to-end checkout synthesis latency (ms) and factual merchant grounding accuracy (%) against market peers.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginTop: '0.5rem' }}>
            {[
              { name: 'FunnelKit & Sublium (Ours)', latency: '14ms', accuracy: '99.4%', score: 99, color: '#22d3ee' },
              { name: 'Recharge', latency: '520ms', accuracy: '84.2%', score: 80, color: '#c084fc' },
              { name: 'WooCommerce (Native)', latency: '780ms', accuracy: '79.5%', score: 72, color: '#fbbf24' },
              { name: 'Legacy Checkouts', latency: '1350ms', accuracy: '71.0%', score: 62, color: '#f43f5e' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                  <span style={{ fontWeight: 600, color: '#fff' }}>{item.name}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: item.color, fontWeight: 700 }}>
                    {item.latency} ({item.accuracy} accuracy)
                  </span>
                </div>
                <div style={{ width: '100%', height: '10px', background: 'rgba(255,255,255,0.06)', borderRadius: '5px', overflow: 'hidden' }}>
                  <div style={{ width: `${item.score}%`, height: '100%', background: item.color, borderRadius: '5px' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chart 2: Checkout Token Savings & MCP Efficiency */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderRadius: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Zap size={16} color="#34d399" /> Checkout Token Savings & MCP Efficiency
            </h3>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(52, 211, 153, 0.1)', color: '#34d399', padding: '0.2rem 0.5rem', borderRadius: '6px' }}>
              82% Cost Reduction
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
            In-memory RAM vector cache and MCP tool routing eliminate redundant embedding queries, saving compute overhead across high-volume merchant sessions.
          </p>

          <div style={{ height: '170px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '12px', padding: '1rem 0 0 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
            {[
              { month: 'Q1', costWithoutCache: 4200, costWithCache: 750 },
              { month: 'Q2', costWithoutCache: 8900, costWithCache: 1400 },
              { month: 'Q3', costWithoutCache: 14500, costWithCache: 2200 },
              { month: 'Q4', costWithoutCache: 22000, costWithCache: 3100 },
            ].map((d, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end', gap: '6px' }}>
                <div style={{ width: '100%', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: '4px', height: '120px' }}>
                  <div
                    title={`Without Cache: $${d.costWithoutCache}`}
                    style={{
                      width: '12px',
                      height: `${(d.costWithoutCache / 25000) * 100}%`,
                      background: '#f43f5e',
                      borderRadius: '4px 4px 0 0',
                    }}
                  />
                  <div
                    title={`With 14ms RAM Cache: $${d.costWithCache}`}
                    style={{
                      width: '12px',
                      height: `${(d.costWithCache / 25000) * 100}%`,
                      background: '#34d399',
                      borderRadius: '4px 4px 0 0',
                    }}
                  />
                </div>
                <span style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>{d.month}</span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>
            <span style={{ color: '#f43f5e' }}>■ Unoptimized Cost</span>
            <span style={{ color: '#34d399' }}>■ FunnelKit MCP Optimized</span>
          </div>
        </div>

        {/* Chart 3: Interactive WooCommerce SaaS ARR & Margin Simulator */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderRadius: '16px', gridColumn: 'span 1' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <DollarSign size={16} color="#fbbf24" /> WooCommerce SaaS ARR & Margin Simulator
            </h3>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(251, 191, 36, 0.1)', color: '#fbbf24', padding: '0.2rem 0.5rem', borderRadius: '6px' }}>
              Live Revenue Model
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Simulate monthly recurring revenue (ARR) and valuation across global merchant partners and store networks.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', background: 'rgba(10,11,16,0.5)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Active Merchants</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#22d3ee' }}>{activeMerchants} stores</span>
              </div>
              <input
                type="range"
                min="50"
                max="2000"
                step="50"
                value={activeMerchants}
                onChange={(e) => setActiveMerchants(parseInt(e.target.value))}
                style={{ accentColor: '#22d3ee' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Subscription Tiers</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#c084fc' }}>{subscriptionTiers} tiers</span>
              </div>
              <input
                type="range"
                min="1"
                max="50"
                step="1"
                value={subscriptionTiers}
                onChange={(e) => setSubscriptionTiers(parseInt(e.target.value))}
                style={{ accentColor: '#c084fc' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Average AOV ($)</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#34d399' }}>${avgAOV} AOV</span>
              </div>
              <input
                type="range"
                min="49"
                max="499"
                step="10"
                value={avgAOV}
                onChange={(e) => setAvgAOV(parseInt(e.target.value))}
                style={{ accentColor: '#34d399' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Token Optimization Rate</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#fbbf24' }}>{tokenOptimizationTier}% saved</span>
              </div>
              <input
                type="range"
                min="50"
                max="95"
                step="5"
                value={tokenOptimizationTier}
                onChange={(e) => setTokenOptimizationTier(parseInt(e.target.value))}
                style={{ accentColor: '#fbbf24' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', textAlign: 'center' }}>
            <div style={{ background: 'rgba(34, 211, 238, 0.08)', border: '1px solid rgba(34, 211, 238, 0.3)', padding: '0.75rem', borderRadius: '10px' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>PROJECTED GMV</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#22d3ee', fontFamily: 'var(--font-mono)', marginTop: '0.2rem' }}>${projectedARR_M.toFixed(2)}M</div>
            </div>
            <div style={{ background: 'rgba(192, 132, 252, 0.08)', border: '1px solid rgba(192, 132, 252, 0.3)', padding: '0.75rem', borderRadius: '10px' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>TOKEN REDUCTION</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#c084fc', fontFamily: 'var(--font-mono)', marginTop: '0.2rem' }}>{tokenSavingsPct}%</div>
            </div>
            <div style={{ background: 'rgba(52, 211, 153, 0.08)', border: '1px solid rgba(52, 211, 153, 0.3)', padding: '0.75rem', borderRadius: '10px' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>EST. VALUATION (12x)</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#34d399', fontFamily: 'var(--font-mono)', marginTop: '0.2rem' }}>${estimatedValuation_M.toFixed(1)}M</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
