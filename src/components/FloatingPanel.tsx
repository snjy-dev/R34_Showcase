import type { ReactNode, CSSProperties } from 'react';

interface FloatingPanelProps {
  title: string;
  children: ReactNode;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  lineDirection?: 'left' | 'right' | 'top' | 'bottom';
  delay?: number; 
  className?: string;
  style?: CSSProperties;
}

export default function FloatingPanel({ 
  title, 
  children, 
  top, left, right, bottom, 
  lineDirection = 'left',
  className = '',
  style = {}
}: FloatingPanelProps) {
  
  return (
    <div 
      className={`floating-panel pointer-events-auto ${className}`}
      style={{
        position: 'absolute',
        top, left, right, bottom,
        width: '280px',
        ...style
      }}
    >
      <div style={{
        fontSize: '0.75rem',
        textTransform: 'uppercase',
        letterSpacing: '3px',
        color: 'var(--color-accent-cyan)',
        fontWeight: 600,
        marginBottom: '0.25rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem'
      }}>
        <div style={{ width: '4px', height: '4px', background: 'var(--color-accent-cyan)', borderRadius: '50%', boxShadow: '0 0 8px var(--color-accent-cyan)' }}></div>
        {title}
      </div>
      
      <div style={{
        fontSize: '0.9rem',
        color: 'var(--color-text-secondary)',
        lineHeight: '1.4'
      }}>
        {children}
      </div>

      {/* SVG Connector Line */}
      <svg 
        style={{
          position: 'absolute',
          pointerEvents: 'none',
          ...(lineDirection === 'left' ? { right: '100%', top: '20px' } : {}),
          ...(lineDirection === 'right' ? { left: '100%', top: '20px' } : {}),
          ...(lineDirection === 'top' ? { bottom: '100%', left: '20px' } : {}),
          ...(lineDirection === 'bottom' ? { top: '100%', left: '20px' } : {}),
        }}
        width={lineDirection === 'left' || lineDirection === 'right' ? "100" : "1"}
        height={lineDirection === 'top' || lineDirection === 'bottom' ? "100" : "1"}
      >
        <line 
          x1="0" y1="0" 
          x2={lineDirection === 'left' || lineDirection === 'right' ? "100" : "0"} 
          y2={lineDirection === 'top' || lineDirection === 'bottom' ? "100" : "0"} 
          stroke="rgba(0, 243, 255, 0.4)" 
          strokeWidth="1"
          strokeDasharray="4 4"
        />
      </svg>
    </div>
  );
}
