import { useState } from 'react';
import { Send, Upload, FileText, CheckCircle2 } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { complaints } from '../data/mockData';
import './ComplaintInput.css';

const sampleComplaint = `The bottle was swollen and the juice tasted sour when I opened it. I bought this mango juice from a local store in Chennai and the packaging looked abnormal. The cap was about to pop off. Very unsafe product, requesting immediate refund and quality check.`;

export default function ComplaintInput() {
  const [inputText, setInputText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<null | typeof complaints[0]>(null);

  const handleAnalyze = () => {
    if (!inputText.trim()) return;
    setIsProcessing(true);
    setResult(null);

    // Simulate processing
    setTimeout(() => {
      setIsProcessing(false);
      setResult({
        complaint_id: 'C-NEW',
        raw_text: inputText,
        sku: 'MJ-500',
        product_name: 'Mango Juice 500mL',
        complaint_date: '2026-02-15',
        region: 'Chennai',
        customer_name: 'User Input',
        defect_type: 'package-swelling',
        severity: 'High',
        confidence: 0.94,
        cluster_id: 'CLT-001',
      });
    }, 2000);
  };

  return (
    <div>
      <div className="page-header">
        <h1>Complaint Input</h1>
        <p>Submit complaints for AI-powered analysis and defect classification</p>
      </div>

      <div className="complaint-input-grid">
        {/* Input Section */}
        <GlassCard className="input-section">
          <div style={{ padding: 24 }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 16 }}>
              Enter Complaint Text
            </h3>
            <textarea
              className="textarea-input"
              placeholder="Paste or type a customer complaint here..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            />
            <div className="input-actions">
              <button className="btn-primary" onClick={handleAnalyze} disabled={isProcessing}>
                {isProcessing ? (
                  <>
                    <div className="spinner" /> Analyzing...
                  </>
                ) : (
                  <>
                    <Send size={16} /> Analyze Complaint
                  </>
                )}
              </button>
              <button
                className="btn-secondary"
                onClick={() => setInputText(sampleComplaint)}
              >
                <FileText size={16} /> Load Sample
              </button>
              <button className="btn-secondary">
                <Upload size={16} /> Upload CSV
              </button>
            </div>
          </div>
        </GlassCard>

        {/* Result Section */}
        <GlassCard className="result-section">
          <div style={{ padding: 24 }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 16 }}>
              Analysis Result
            </h3>

            {!result && !isProcessing && (
              <div className="result-empty">
                <FileText size={48} color="var(--text-tertiary)" />
                <p>Submit a complaint to see the AI analysis</p>
              </div>
            )}

            {isProcessing && (
              <div className="result-processing">
                <div className="processing-steps">
                  {['Parsing text...', 'Extracting entities...', 'Classifying defect...', 'Scoring severity...'].map(
                    (step, i) => (
                      <div
                        key={i}
                        className="processing-step"
                        style={{ animationDelay: `${i * 500}ms` }}
                      >
                        <div className="step-dot" />
                        <span>{step}</span>
                      </div>
                    )
                  )}
                </div>
              </div>
            )}

            {result && (
              <div className="result-card">
                <div className="result-header">
                  <CheckCircle2 size={20} color="var(--status-success)" />
                  <span style={{ color: 'var(--status-success)', fontWeight: 600 }}>
                    Analysis Complete
                  </span>
                </div>
                <div className="result-fields">
                  <div className="result-field">
                    <span className="field-label">Defect Type</span>
                    <span className="badge badge-info">{result.defect_type.replace('-', ' ')}</span>
                  </div>
                  <div className="result-field">
                    <span className="field-label">Severity</span>
                    <span className={`badge badge-${result.severity.toLowerCase()}`}>
                      {result.severity}
                    </span>
                  </div>
                  <div className="result-field">
                    <span className="field-label">SKU</span>
                    <span style={{ fontFamily: 'monospace', fontWeight: 600 }}>{result.sku}</span>
                  </div>
                  <div className="result-field">
                    <span className="field-label">Product</span>
                    <span>{result.product_name}</span>
                  </div>
                  <div className="result-field">
                    <span className="field-label">Region</span>
                    <span>{result.region}</span>
                  </div>
                  <div className="result-field">
                    <span className="field-label">Confidence</span>
                    <span
                      style={{
                        fontWeight: 700,
                        color: result.confidence >= 0.8 ? 'var(--confidence-high)' : 'var(--confidence-medium)',
                      }}
                    >
                      {(result.confidence * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div className="result-field">
                    <span className="field-label">Matched Cluster</span>
                    <span className="badge badge-info">{result.cluster_id || 'None'}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </GlassCard>
      </div>

      {/* Complaint History */}
      <div style={{ marginTop: 28 }}>
        <GlassCard>
          <div style={{ padding: '20px 24px 8px' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>Complaint History</h3>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Complaint</th>
                  <th>Product</th>
                  <th>Defect</th>
                  <th>Severity</th>
                  <th>Confidence</th>
                </tr>
              </thead>
              <tbody>
                {complaints.map((c) => (
                  <tr key={c.complaint_id}>
                    <td style={{ fontFamily: 'monospace', fontWeight: 600, fontSize: '0.82rem' }}>
                      {c.complaint_id}
                    </td>
                    <td style={{ maxWidth: 300, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {c.raw_text}
                    </td>
                    <td>{c.product_name}</td>
                    <td>
                      <span className="badge badge-info">{c.defect_type.replace('-', ' ')}</span>
                    </td>
                    <td>
                      <span className={`badge badge-${c.severity.toLowerCase()}`}>{c.severity}</span>
                    </td>
                    <td style={{
                      fontWeight: 600,
                      color: c.confidence >= 0.8 ? 'var(--confidence-high)' : 'var(--confidence-medium)'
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
    </div>
  );
}
