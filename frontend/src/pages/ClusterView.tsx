import { useState } from 'react';
import {
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ScatterChart,
  Scatter,
  Cell,
} from 'recharts';
import GlassCard from '../components/GlassCard';
import ConfidenceBadge from '../components/ConfidenceBadge';
import { clusters, complaints, DEFECT_TYPES, REGIONS } from '../data/mockData';
import './ClusterView.css';

// Build heatmap data
const heatmapGrid = DEFECT_TYPES.map((defect, di) =>
  REGIONS.map((region, ri) => ({
    x: ri,
    y: di,
    value: complaints.filter((c) => c.defect_type === defect && c.region === region).length,
    defect: defect.replace('-', ' '),
    region,
  }))
).flat();

const MAX_VAL = Math.max(...heatmapGrid.map((d) => d.value));

function getHeatColor(val: number) {
  if (val === 0) return '#f1f3f9';
  const intensity = val / MAX_VAL;
  if (intensity > 0.7) return '#6366f1';
  if (intensity > 0.4) return '#a5b4fc';
  return '#e0e7ff';
}

export default function ClusterView() {
  const [selectedCluster, setSelectedCluster] = useState<string | null>(null);
  const selected = clusters.find((c) => c.cluster_id === selectedCluster);

  return (
    <div>
      <div className="page-header">
        <h1>Cluster Visualization</h1>
        <p>Complaint patterns grouped by defect type, region, and timeline</p>
      </div>

      {/* Heatmap */}
      <GlassCard className="chart-container">
        <h3>Defect × Region Heatmap</h3>
        <div className="heatmap-wrapper">
          <div className="heatmap-y-labels">
            {DEFECT_TYPES.map((d) => (
              <div key={d} className="heatmap-y-label">
                {d.replace('-', ' ')}
              </div>
            ))}
          </div>
          <div className="heatmap-grid-area">
            <div className="heatmap-x-labels">
              {REGIONS.map((r) => (
                <div key={r} className="heatmap-x-label">
                  {r}
                </div>
              ))}
            </div>
            <div
              className="heatmap-grid"
              style={{
                gridTemplateColumns: `repeat(${REGIONS.length}, 1fr)`,
                gridTemplateRows: `repeat(${DEFECT_TYPES.length}, 1fr)`,
              }}
            >
              {heatmapGrid.map((cell, i) => (
                <div
                  key={i}
                  className="heatmap-cell"
                  style={{ background: getHeatColor(cell.value) }}
                  title={`${cell.defect} in ${cell.region}: ${cell.value} complaints`}
                >
                  {cell.value > 0 && (
                    <span
                      style={{
                        color: cell.value / MAX_VAL > 0.4 ? 'white' : 'var(--text-secondary)',
                        fontWeight: 600,
                        fontSize: '0.82rem',
                      }}
                    >
                      {cell.value}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="heatmap-legend">
          <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>Low</span>
          <div className="heatmap-legend-bar" />
          <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>High</span>
        </div>
      </GlassCard>

      {/* Scatter Plot */}
      <div style={{ marginTop: 24 }}>
        <GlassCard className="chart-container">
          <h3>Cluster Size vs Confidence</h3>
          <ResponsiveContainer width="100%" height={280}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e6f0" />
              <XAxis
                dataKey="complaint_count"
                name="Complaints"
                tick={{ fontSize: 12, fill: '#5a6178' }}
                label={{ value: 'Complaint Count', position: 'insideBottom', offset: -5, fill: '#5a6178', fontSize: 12 }}
              />
              <YAxis
                dataKey="confidence"
                name="Confidence"
                domain={[0.8, 1]}
                tick={{ fontSize: 12, fill: '#5a6178' }}
                label={{ value: 'Confidence', angle: -90, position: 'insideLeft', fill: '#5a6178', fontSize: 12 }}
              />
              <Tooltip
                contentStyle={{
                  background: '#fff',
                  border: '1px solid #e2e6f0',
                  borderRadius: 12,
                }}
              />
              <Scatter data={clusters}>
                {clusters.map((_, i) => (
                  <Cell
                    key={i}
                    fill={['#6366f1', '#8b5cf6', '#06b6d4', '#f59e0b', '#ef4444'][i]}
                    r={8}
                  />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      {/* Cluster Cards */}
      <div className="cluster-cards-grid" style={{ marginTop: 24 }}>
        {clusters.map((cl) => (
          <GlassCard
            key={cl.cluster_id}
            className={`cluster-card ${selectedCluster === cl.cluster_id ? 'cluster-card-selected' : ''}`}
            interactive
            onClick={() =>
              setSelectedCluster(selectedCluster === cl.cluster_id ? null : cl.cluster_id)
            }
          >
            <div style={{ padding: 20 }}>
              <div className="cluster-card-header">
                <span
                  style={{ fontFamily: 'monospace', fontWeight: 700, fontSize: '0.85rem' }}
                >
                  {cl.cluster_id}
                </span>
                <span className={`badge badge-${cl.status.toLowerCase()}`}>{cl.status}</span>
              </div>
              <h4 style={{ margin: '10px 0 6px', fontSize: '0.95rem' }}>{cl.product_name}</h4>
              <span className="badge badge-info" style={{ marginBottom: 12 }}>
                {cl.defect_type.replace('-', ' ')}
              </span>
              <div className="cluster-card-stats">
                <div>
                  <span className="field-label">Complaints</span>
                  <span style={{ fontSize: '1.25rem', fontWeight: 700 }}>{cl.complaint_count}</span>
                </div>
                <div>
                  <span className="field-label">Confidence</span>
                  <ConfidenceBadge value={cl.confidence} showBar={false} />
                </div>
              </div>
              <div style={{ marginTop: 12, fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>
                {cl.date_range.start} → {cl.date_range.end} · {cl.regions.join(', ')}
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Cluster Detail Panel */}
      {selected && (
        <div className="cluster-detail" style={{ marginTop: 24 }}>
          <GlassCard>
            <div style={{ padding: 24 }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 16 }}>
                Cluster {selected.cluster_id} — Complaints
              </h3>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Complaint</th>
                    <th>Severity</th>
                    <th>Date</th>
                    <th>Confidence</th>
                  </tr>
                </thead>
                <tbody>
                  {complaints
                    .filter((c) => c.cluster_id === selected.cluster_id)
                    .map((c) => (
                      <tr key={c.complaint_id}>
                        <td style={{ fontFamily: 'monospace', fontWeight: 600 }}>
                          {c.complaint_id}
                        </td>
                        <td style={{ maxWidth: 400 }}>{c.raw_text}</td>
                        <td>
                          <span className={`badge badge-${c.severity.toLowerCase()}`}>
                            {c.severity}
                          </span>
                        </td>
                        <td>{c.complaint_date}</td>
                        <td style={{
                          fontWeight: 600,
                          color: c.confidence >= 0.9 ? 'var(--confidence-high)' : 'var(--confidence-medium)',
                        }}>
                          {(c.confidence * 100).toFixed(0)}%
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </div>
      )}
    </div>
  );
}
