import type { LucideIcon } from 'lucide-react';
import GlassCard from './GlassCard';

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  trend?: { value: string; direction: 'up' | 'down' };
  iconBg: string;
  iconColor: string;
}

export default function StatCard({ icon: Icon, label, value, trend, iconBg, iconColor }: StatCardProps) {
  return (
    <GlassCard className="stat-card" interactive>
      <div className="stat-icon" style={{ background: iconBg }}>
        <Icon size={22} color={iconColor} />
      </div>
      <div className="stat-info">
        <div className="stat-label">{label}</div>
        <div className="stat-value">{value}</div>
        {trend && (
          <div className={`stat-trend ${trend.direction}`}>
            {trend.direction === 'up' ? '↑' : '↓'} {trend.value}
          </div>
        )}
      </div>
    </GlassCard>
  );
}
