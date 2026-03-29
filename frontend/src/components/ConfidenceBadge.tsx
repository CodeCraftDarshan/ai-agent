interface ConfidenceBadgeProps {
  value: number;
  showBar?: boolean;
}

export default function ConfidenceBadge({ value, showBar = true }: ConfidenceBadgeProps) {
  const color =
    value >= 0.8
      ? 'var(--confidence-high)'
      : value >= 0.6
        ? 'var(--confidence-medium)'
        : 'var(--confidence-low)';

  const bgColor =
    value >= 0.8
      ? 'var(--status-success-bg)'
      : value >= 0.6
        ? 'var(--status-warning-bg)'
        : 'var(--status-danger-bg)';

  return (
    <div className="confidence-bar-container">
      {showBar && (
        <div className="confidence-bar">
          <div
            className="confidence-bar-fill"
            style={{
              width: `${value * 100}%`,
              background: color,
            }}
          />
        </div>
      )}
      <span
        className="confidence-value"
        style={{ color, background: bgColor, padding: '2px 8px', borderRadius: 12, fontSize: '0.78rem' }}
      >
        {(value * 100).toFixed(0)}%
      </span>
    </div>
  );
}
