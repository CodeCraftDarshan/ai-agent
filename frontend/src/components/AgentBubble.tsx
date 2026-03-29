import type { AgentStep } from '../data/mockData';
import './AgentBubble.css';

const agentColors: Record<string, string> = {
  'Agent 1: NLU': 'var(--agent-1)',
  'Agent 2: Clustering': 'var(--agent-2)',
  'Agent 3: Batch Linking': 'var(--agent-3)',
  'Agent 4: Escalation': 'var(--agent-4)',
};

const agentEmojis: Record<string, string> = {
  'Agent 1: NLU': '🧠',
  'Agent 2: Clustering': '📊',
  'Agent 3: Batch Linking': '🔗',
  'Agent 4: Escalation': '🚨',
};

interface AgentBubbleProps {
  step: AgentStep;
  index: number;
}

export default function AgentBubble({ step, index }: AgentBubbleProps) {
  const color = agentColors[step.agent] || 'var(--accent-primary)';
  const emoji = agentEmojis[step.agent] || '🤖';

  return (
    <div
      className="agent-bubble-wrapper"
      style={{
        animationDelay: `${index * 200}ms`,
      }}
    >
      <div className="agent-timeline-dot" style={{ background: color }} />
      {index < 3 && <div className="agent-timeline-line" />}

      <div className="agent-bubble">
        <div className="agent-bubble-header">
          <div className="agent-avatar" style={{ background: color }}>
            <span>{emoji}</span>
          </div>
          <div className="agent-meta">
            <span className="agent-name" style={{ color }}>
              {step.agent}
            </span>
            <span className="agent-time">
              {new Date(step.timestamp).toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
              })}
            </span>
          </div>
          <span
            className="badge"
            style={{
              background:
                step.confidence >= 0.9
                  ? 'var(--status-success-bg)'
                  : 'var(--status-warning-bg)',
              color:
                step.confidence >= 0.9
                  ? 'var(--confidence-high)'
                  : 'var(--confidence-medium)',
            }}
          >
            {(step.confidence * 100).toFixed(0)}%
          </span>
        </div>

        <h4 className="agent-bubble-title">{step.title}</h4>
        <p className="agent-bubble-desc">{step.description}</p>

        <div className="agent-findings">
          {step.findings.map((finding, i) => (
            <div key={i} className="agent-finding">
              <span className="finding-bullet" style={{ background: color }} />
              <span>{finding}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
