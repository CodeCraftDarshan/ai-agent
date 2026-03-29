import { useState } from 'react';
import {
  ShieldAlert,
  FileText,
  CheckCircle2,
  AlertTriangle,
  Download,
  Printer,
  BookOpen,
} from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { escalation, batches, clusters } from '../data/mockData';
import './EscalationReport.css';

export default function EscalationReport() {
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const cluster = clusters.find((c) => c.cluster_id === escalation.cluster_id);
  const batch = batches.find((b) => b.batch_id === escalation.batch_id);

  const toggleCheck = (index: number) => {
    setCheckedItems((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const completedCount = Object.values(checkedItems).filter(Boolean).length;
  const totalChecklist = escalation.action_checklist.length;

  return (
    <div>
      <div className="page-header">
        <h1>Escalation & Report</h1>
        <p>SOP-compliant escalation recommendation with action checklist and report export</p>
      </div>

      {/* Escalation Level Banner */}
      <div className="escalation-banner escalation-high">
        <div className="escalation-banner-icon">
          <ShieldAlert size={28} />
        </div>
        <div className="escalation-banner-content">
          <h2>Escalation Level: {escalation.escalation_level.toUpperCase()}</h2>
          <p>{escalation.recommended_action}</p>
        </div>
      </div>

      <div className="escalation-grid">
        {/* Left: SOP + Rationale */}
        <div className="escalation-left">
          {/* SOP Citation */}
          <GlassCard>
            <div style={{ padding: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <BookOpen size={20} color="var(--accent-primary)" />
                <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>SOP Citation</h3>
              </div>
              <div className="sop-citation">
                <div className="sop-section-badge">{escalation.sop_section}</div>
                <p>{escalation.sop_cite}</p>
              </div>
            </div>
          </GlassCard>

          {/* Rationale */}
          <GlassCard style={{ marginTop: 20 }}>
            <div style={{ padding: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <AlertTriangle size={20} color="var(--status-warning)" />
                <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>Rationale</h3>
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                {escalation.rationale}
              </p>
            </div>
          </GlassCard>

          {/* Investigation Summary */}
          <GlassCard style={{ marginTop: 20 }}>
            <div style={{ padding: 24 }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 16 }}>
                Investigation Summary
              </h3>
              <div className="summary-items">
                {cluster && (
                  <>
                    <div className="summary-item">
                      <span className="field-label">Cluster</span>
                      <span>{cluster.cluster_id} — {cluster.product_name}</span>
                    </div>
                    <div className="summary-item">
                      <span className="field-label">Defect Type</span>
                      <span className="badge badge-info">{cluster.defect_type.replace('-', ' ')}</span>
                    </div>
                    <div className="summary-item">
                      <span className="field-label">Complaints</span>
                      <span style={{ fontWeight: 600 }}>{cluster.complaint_count}</span>
                    </div>
                    <div className="summary-item">
                      <span className="field-label">Date Range</span>
                      <span>{cluster.date_range.start} → {cluster.date_range.end}</span>
                    </div>
                  </>
                )}
                {batch && (
                  <>
                    <div className="summary-item">
                      <span className="field-label">Suspect Batch</span>
                      <span style={{ fontFamily: 'monospace', fontWeight: 700, color: 'var(--accent-primary)' }}>
                        {batch.batch_id}
                      </span>
                    </div>
                    <div className="summary-item">
                      <span className="field-label">Supplier</span>
                      <span>{batch.supplier_name} ({batch.supplier_id})</span>
                    </div>
                    <div className="summary-item">
                      <span className="field-label">Facility</span>
                      <span>{batch.facility_id}</span>
                    </div>
                    <div className="summary-item">
                      <span className="field-label">Confidence</span>
                      <span style={{
                        fontWeight: 700,
                        color: batch.confidence >= 0.9 ? 'var(--confidence-high)' : 'var(--confidence-medium)',
                      }}>
                        {(batch.confidence * 100).toFixed(0)}%
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Right: Checklist + Actions */}
        <div className="escalation-right">
          {/* Action Checklist */}
          <GlassCard>
            <div style={{ padding: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <CheckCircle2 size={20} color="var(--status-success)" />
                  <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>Action Checklist</h3>
                </div>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-tertiary)', fontWeight: 500 }}>
                  {completedCount} / {totalChecklist} complete
                </span>
              </div>

              <div className="checklist-progress">
                <div
                  className="checklist-progress-fill"
                  style={{ width: `${(completedCount / totalChecklist) * 100}%` }}
                />
              </div>

              <div className="checklist-items">
                {escalation.action_checklist.map((item, i) => (
                  <label key={i} className={`checklist-item ${checkedItems[i] ? 'checked' : ''}`}>
                    <input
                      type="checkbox"
                      checked={!!checkedItems[i]}
                      onChange={() => toggleCheck(i)}
                    />
                    <span className="checkmark" />
                    <span className="checklist-text">{item}</span>
                  </label>
                ))}
              </div>
            </div>
          </GlassCard>

          {/* Export Actions */}
          <GlassCard style={{ marginTop: 20 }}>
            <div style={{ padding: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <FileText size={20} color="var(--accent-primary)" />
                <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>Export Report</h3>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 20, lineHeight: 1.6 }}>
                Generate a PDF report containing the full investigation chain, SOP citations,
                batch linkage, and action checklist for compliance records.
              </p>
              <div style={{ display: 'flex', gap: 12 }}>
                <button className="btn-primary">
                  <Download size={16} /> Export PDF
                </button>
                <button className="btn-secondary">
                  <Printer size={16} /> Print
                </button>
              </div>
            </div>
          </GlassCard>

          {/* Timestamp */}
          <GlassCard style={{ marginTop: 20, padding: '16px 24px' }}>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-tertiary)' }}>
              <strong>Generated:</strong> February 15, 2026, 09:00:09 UTC
              <br />
              <strong>Analyst:</strong> QA System (Automated)
              <br />
              <strong>Reference:</strong> INV-2026-0215-001
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
