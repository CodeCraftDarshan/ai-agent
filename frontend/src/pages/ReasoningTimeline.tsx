import AgentBubble from '../components/AgentBubble';
import GlassCard from '../components/GlassCard';
import { agentSteps } from '../data/mockData';
import { Clock, Zap, CheckCircle2 } from 'lucide-react';

export default function ReasoningTimeline() {
  const totalTime = '~9 seconds';
  const totalSteps = agentSteps.length;
  const avgConfidence =
    agentSteps.reduce((sum, s) => sum + s.confidence, 0) / totalSteps;

  return (
    <div>
      <div className="page-header">
        <h1>AI Reasoning Timeline</h1>
        <p>Step-by-step agent reasoning chain for the investigation</p>
      </div>

      {/* Overview Stats */}
      <div style={{ display: 'flex', gap: 20, marginBottom: 28, flexWrap: 'wrap' }}>
        <GlassCard style={{ padding: '16px 24px', display: 'flex', alignItems: 'center', gap: 12 }}>
          <Clock size={20} color="var(--accent-primary)" />
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', fontWeight: 500 }}>
              Total Time
            </div>
            <div style={{ fontSize: '1rem', fontWeight: 700 }}>{totalTime}</div>
          </div>
        </GlassCard>
        <GlassCard style={{ padding: '16px 24px', display: 'flex', alignItems: 'center', gap: 12 }}>
          <Zap size={20} color="var(--status-warning)" />
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', fontWeight: 500 }}>
              Agents Executed
            </div>
            <div style={{ fontSize: '1rem', fontWeight: 700 }}>{totalSteps} / 4</div>
          </div>
        </GlassCard>
        <GlassCard style={{ padding: '16px 24px', display: 'flex', alignItems: 'center', gap: 12 }}>
          <CheckCircle2 size={20} color="var(--status-success)" />
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', fontWeight: 500 }}>
              Avg Confidence
            </div>
            <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--confidence-high)' }}>
              {(avgConfidence * 100).toFixed(0)}%
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Scenario Title */}
      <GlassCard style={{ padding: '20px 24px', marginBottom: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: '1.4rem' }}>🧪</span>
          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>
              Investigation: Mango Juice 500mL — Package Swelling
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: 2 }}>
              Cluster CLT-001 · 10 complaints · Chennai region · Feb 10–14, 2026
            </p>
          </div>
        </div>
      </GlassCard>

      {/* Agent Bubbles */}
      <div style={{ maxWidth: 800 }}>
        {agentSteps.map((step, index) => (
          <AgentBubble key={step.id} step={step} index={index} />
        ))}
      </div>

      {/* Final Summary */}
      <div style={{ marginTop: 16, maxWidth: 800 }}>
        <GlassCard
          style={{
            padding: '24px',
            borderLeft: '4px solid var(--status-success)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <CheckCircle2 size={20} color="var(--status-success)" />
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--status-success)' }}>
              Investigation Complete
            </h3>
          </div>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
            All 4 agents completed successfully. Root cause identified: <strong>Batch M-909</strong> produced
            with materials from <strong>Supplier SUP-42 (FreshPack Materials)</strong>. Recommended action:
            <strong> Lab Testing + Supplier Notification</strong> per SOP Section 3.2. Proceed to the
            Escalation page to view the full recommendation and action checklist.
          </p>
        </GlassCard>
      </div>
    </div>
  );
}
