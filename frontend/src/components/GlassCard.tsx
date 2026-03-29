import type { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
  style?: React.CSSProperties;
  onClick?: () => void;
}

export default function GlassCard({
  children,
  className = '',
  interactive = false,
  style,
  onClick,
}: GlassCardProps) {
  return (
    <div
      className={`glass-card ${interactive ? 'glass-card-interactive' : ''} ${className}`}
      style={style}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
