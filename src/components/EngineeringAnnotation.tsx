interface EngineeringAnnotationProps {
  title: string;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  lineDirection?: 'left' | 'right' | 'top' | 'bottom';
  lineLength?: number;
  className?: string;
  breatheClass?: string;
}

export default function EngineeringAnnotation({
  title,
  top, left, right, bottom,
  lineDirection = 'left',
  lineLength = 100,
  className = '',
  breatheClass = ''
}: EngineeringAnnotationProps) {
  return (
    <div 
      className={`engineering-annotation ${className}`}
      style={{
        position: 'absolute',
        top, left, right, bottom,
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        opacity: 0, // Will be animated by GSAP
        pointerEvents: 'none'
      }}
    >
      {/* Inner wrapper for CSS breathing animation to avoid GSAP transform conflicts */}
      <div className={breatheClass} style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        position: 'relative'
      }}>
        <div style={{
          fontSize: '0.65rem',
          textTransform: 'uppercase',
          letterSpacing: '4px',
          color: 'var(--color-text-primary)',
          whiteSpace: 'nowrap'
        }}>
          {title}
        </div>

        <svg 
          style={{
            position: 'absolute',
            ...(lineDirection === 'left' ? { right: '100%', top: '50%', transform: 'translateY(-50%)' } : {}),
            ...(lineDirection === 'right' ? { left: '100%', top: '50%', transform: 'translateY(-50%)' } : {}),
            ...(lineDirection === 'top' ? { bottom: '100%', left: '50%', transform: 'translateX(-50%)' } : {}),
            ...(lineDirection === 'bottom' ? { top: '100%', left: '50%', transform: 'translateX(-50%)' } : {}),
          }}
          width={lineDirection === 'left' || lineDirection === 'right' ? lineLength : 2}
          height={lineDirection === 'top' || lineDirection === 'bottom' ? lineLength : 2}
        >
          <line 
            x1={lineDirection === 'left' ? lineLength : 0} 
            y1={lineDirection === 'top' ? lineLength : 0} 
            x2={lineDirection === 'right' ? lineLength : 0} 
            y2={lineDirection === 'bottom' ? lineLength : 0} 
            stroke="rgba(255, 255, 255, 0.15)" 
            strokeWidth="1"
          />
          {/* Tiny connection dot */}
          <circle 
            cx={lineDirection === 'left' ? lineLength : 0} 
            cy={lineDirection === 'top' ? lineLength : 0} 
            r="1.5" 
            fill="rgba(255, 255, 255, 0.4)" 
          />
        </svg>
      </div>
    </div>
  );
}
