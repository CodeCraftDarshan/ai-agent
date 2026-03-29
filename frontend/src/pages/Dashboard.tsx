import {
  MessageSquareWarning,
  Boxes,
  Package,
  ShieldAlert,
  AlertTriangle,
  TrendingUp,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import StatCard from '../components/StatCard';
import GlassCard from '../components/GlassCard';
import { complaints, clusters, dashboardStats, DEFECT_TYPES, REGIONS } from '../data/mockData';

// Defect distribution for pie chart
const defectDistribution = DEFECT_TYPES.map((defect) => ({
  name: defect.replace('-', ' '),
  value: complaints.filter((c) => c.defect_type === defect).length,
}));

const PIE_COLORS = ['#6366f1', '#8b5cf6', '#06b6d4', '#f59e0b', '#ef4444', '#10b981', '#ec4899'];

// Complaints by region for bar chart
const regionData = REGIONS.map((region) => ({
  region,
  complaints: complaints.filter((c) => c.region === region).length,
}));

export default function Dashboard() {
  return (
    <div>
      <div className="page-header">
        <h1>Dashboard Overview</h1>
        <p>Real-time monitoring of complaint patterns and root-cause analysis</p>
      </div>

      {/* Stat Cards */}
      <div className="stats-grid">
        <StatCard
          icon={MessageSquareWarning}
          label="Total Complaints"
          value={dashboardStats.totalComplaints}
          trend={{ value: '+8 this week', direction: 'up' }}
          iconBg="var(--accent-primary-light)"
          iconColor="var(--accent-primary)"
        />
        <StatCard
          icon={Boxes}
          label="Active Clusters"
          value={dashboardStats.activeClusters}
          trend={{ value: '+2 new', direction: 'up' }}
          iconBg="var(--status-warning-bg)"
          iconColor="var(--status-warning)"
        />
        <StatCard
          icon={Package}
          label="Suspect Batches"
          value={dashboardStats.suspectBatches}
          iconBg="var(--status-info-bg)"
          iconColor="var(--status-info)"
        />
        <StatCard
          icon={ShieldAlert}
          label="Pending Escalations"
          value={dashboardStats.pendingEscalations}
          trend={{ value: 'Action required', direction: 'up' }}
          iconBg="var(--status-danger-bg)"
          iconColor="var(--status-danger)"
        />
        <StatCard
          icon={TrendingUp}
          label="Avg Confidence"
          value={(dashboardStats.avgConfidence * 100).toFixed(0) + '%'}
          iconBg="var(--status-success-bg)"
          iconColor="var(--status-success)"
        />
        <StatCard
          icon={AlertTriangle}
          label="High Severity"
          value={dashboardStats.highSeverityCount}
          trend={{ value: '56% of total', direction: 'up' }}
          iconBg="var(--status-danger-bg)"
          iconColor="var(--status-danger)"
        />
      </div>

      {/* Charts */}
      <div className="charts-grid">
        <GlassCard className="chart-container">
          <h3>Complaints by Region</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={regionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e6f0" />
              <XAxis
                dataKey="region"
                tick={{ fontSize: 12, fill: '#5a6178' }}
                axisLine={{ stroke: '#e2e6f0' }}
              />
              <YAxis
                tick={{ fontSize: 12, fill: '#5a6178' }}
                axisLine={{ stroke: '#e2e6f0' }}
              />
              <Tooltip
                contentStyle={{
                  background: '#fff',
                  border: '1px solid #e2e6f0',
                  borderRadius: 12,
                  boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
                }}
              />
              <Bar dataKey="complaints" fill="#6366f1" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard className="chart-container">
          <h3>Defect Type Distribution</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={defectDistribution}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={3}
                dataKey="value"
              >
                {defectDistribution.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: '#fff',
                  border: '1px solid #e2e6f0',
                  borderRadius: 12,
                  boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
                }}
              />
              <Legend
                iconType="circle"
                wrapperStyle={{ fontSize: 12 }}
              />
            </PieChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      {/* Recent Complaints */}
      <GlassCard>
        <div style={{ padding: '20px 24px 8px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>Recent Complaints</h3>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Product</th>
                <th>Defect</th>
                <th>Severity</th>
                <th>Region</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {complaints.slice(0, 8).map((c) => (
                <tr key={c.complaint_id}>
                  <td style={{ fontWeight: 600, fontFamily: 'monospace', fontSize: '0.82rem' }}>
                    {c.complaint_id}
                  </td>
                  <td>{c.product_name}</td>
                  <td>
                    <span className="badge badge-info">
                      {c.defect_type.replace('-', ' ')}
                    </span>
                  </td>
                  <td>
                    <span className={`badge badge-${c.severity.toLowerCase()}`}>
                      {c.severity}
                    </span>
                  </td>
                  <td>{c.region}</td>
                  <td style={{ color: 'var(--text-secondary)', fontSize: '0.84rem' }}>
                    {c.complaint_date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Active Clusters */}
      <div style={{ marginTop: 24 }}>
        <GlassCard>
          <div style={{ padding: '20px 24px 8px' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>Active Clusters</h3>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Cluster ID</th>
                  <th>Product</th>
                  <th>Defect</th>
                  <th>Complaints</th>
                  <th>Region</th>
                  <th>Status</th>
                  <th>Confidence</th>
                </tr>
              </thead>
              <tbody>
                {clusters.map((cl) => (
                  <tr key={cl.cluster_id}>
                    <td style={{ fontWeight: 600, fontFamily: 'monospace', fontSize: '0.82rem' }}>
                      {cl.cluster_id}
                    </td>
                    <td>{cl.product_name}</td>
                    <td>
                      <span className="badge badge-info">
                        {cl.defect_type.replace('-', ' ')}
                      </span>
                    </td>
                    <td style={{ fontWeight: 600 }}>{cl.complaint_count}</td>
                    <td>{cl.regions.join(', ')}</td>
                    <td>
                      <span className={`badge badge-${cl.status.toLowerCase()}`}>
                        {cl.status}
                      </span>
                    </td>
                    <td style={{ fontWeight: 600, color: cl.confidence >= 0.9 ? 'var(--confidence-high)' : 'var(--confidence-medium)' }}>
                      {(cl.confidence * 100).toFixed(0)}%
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
