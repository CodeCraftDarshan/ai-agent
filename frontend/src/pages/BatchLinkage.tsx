import { useState } from 'react';
import { ChevronDown, ChevronRight, MapPin, Calendar, Factory, Truck } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import ConfidenceBadge from '../components/ConfidenceBadge';
import { batches } from '../data/mockData';
import './BatchLinkage.css';

export default function BatchLinkage() {
  const [expandedBatch, setExpandedBatch] = useState<string | null>(null);

  return (
    <div>
      <div className="page-header">
        <h1>Batch Linkage</h1>
        <p>Suspect batches ranked by confidence with supplier tracing and linkage explanations</p>
      </div>

      {/* Summary Stats */}
      <div className="batch-summary-grid">
        <GlassCard className="batch-summary-card">
          <div style={{ padding: 20, textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--accent-primary)' }}>
              {batches.length}
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-tertiary)', fontWeight: 500 }}>
              Suspect Batches
            </div>
          </div>
        </GlassCard>
        <GlassCard className="batch-summary-card">
          <div style={{ padding: 20, textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--status-danger)' }}>
              {batches.filter(b => b.confidence >= 0.9).length}
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-tertiary)', fontWeight: 500 }}>
              High Confidence
            </div>
          </div>
        </GlassCard>
        <GlassCard className="batch-summary-card">
          <div style={{ padding: 20, textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--status-warning)' }}>
              {new Set(batches.map(b => b.supplier_id)).size}
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-tertiary)', fontWeight: 500 }}>
              Linked Suppliers
            </div>
          </div>
        </GlassCard>
        <GlassCard className="batch-summary-card">
          <div style={{ padding: 20, textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--status-info)' }}>
              {new Set(batches.map(b => b.facility_id)).size}
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-tertiary)', fontWeight: 500 }}>
              Facilities
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Batch Table */}
      <GlassCard>
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ width: 40 }} />
                <th>Batch ID</th>
                <th>Product</th>
                <th>Production Date</th>
                <th>Supplier</th>
                <th>Region</th>
                <th>Confidence</th>
              </tr>
            </thead>
            <tbody>
              {batches
                .sort((a, b) => b.confidence - a.confidence)
                .map((batch) => (
                  <>
                    <tr
                      key={batch.batch_id}
                      onClick={() =>
                        setExpandedBatch(
                          expandedBatch === batch.batch_id ? null : batch.batch_id
                        )
                      }
                      style={{ cursor: 'pointer' }}
                    >
                      <td>
                        {expandedBatch === batch.batch_id ? (
                          <ChevronDown size={16} color="var(--text-tertiary)" />
                        ) : (
                          <ChevronRight size={16} color="var(--text-tertiary)" />
                        )}
                      </td>
                      <td
                        style={{
                          fontFamily: 'monospace',
                          fontWeight: 700,
                          fontSize: '0.85rem',
                          color: 'var(--accent-primary)',
                        }}
                      >
                        {batch.batch_id}
                      </td>
                      <td>{batch.product_name}</td>
                      <td>{batch.production_date}</td>
                      <td>
                        <div>
                          <span style={{ fontWeight: 500 }}>{batch.supplier_name}</span>
                          <br />
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
                            {batch.supplier_id}
                          </span>
                        </div>
                      </td>
                      <td>{batch.region}</td>
                      <td>
                        <ConfidenceBadge value={batch.confidence} />
                      </td>
                    </tr>
                    {expandedBatch === batch.batch_id && (
                      <tr key={`${batch.batch_id}-detail`}>
                        <td colSpan={7} style={{ padding: 0 }}>
                          <div className="batch-detail-panel">
                            <div className="batch-detail-explanation">
                              <h4>Linkage Explanation</h4>
                              <p>{batch.linkage_explanation}</p>
                            </div>
                            <div className="batch-detail-meta">
                              <div className="batch-meta-item">
                                <Factory size={16} color="var(--text-tertiary)" />
                                <div>
                                  <span className="field-label">Facility</span>
                                  <span>{batch.facility_id}</span>
                                </div>
                              </div>
                              <div className="batch-meta-item">
                                <Calendar size={16} color="var(--text-tertiary)" />
                                <div>
                                  <span className="field-label">Expiry Date</span>
                                  <span>{batch.expiry_date}</span>
                                </div>
                              </div>
                              <div className="batch-meta-item">
                                <Truck size={16} color="var(--text-tertiary)" />
                                <div>
                                  <span className="field-label">Dispatch Date</span>
                                  <span>{batch.dispatch_date}</span>
                                </div>
                              </div>
                              <div className="batch-meta-item">
                                <MapPin size={16} color="var(--text-tertiary)" />
                                <div>
                                  <span className="field-label">Quantity</span>
                                  <span>{batch.production_quantity.toLocaleString()} units</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </>
                ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}
