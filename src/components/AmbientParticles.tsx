import { useEffect, useRef } from 'react';

export default function AmbientParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const particles: { x: number, y: number, radius: number, vx: number, vy: number, alpha: number, phase: number, phaseSpeed: number }[] = [];
    const particleCount = 120; // Sparse, luxurious amount

    for (let i = 0; i < particleCount; i++) {
      const depth = Math.random(); // 0 (far) to 1 (near)
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: depth * 1.2 + 0.3, // Very small particles: 0.3 to 1.5px
        vx: (Math.random() - 0.5) * 0.02, // Ultra-slow horizontal baseline
        vy: -Math.random() * 0.05 - 0.01, // Gentle upward thermal drift
        alpha: Math.random() * 0.12 + 0.02, // Barely noticeable opacity (max 0.14)
        phase: Math.random() * Math.PI * 2, // Starting phase for gentle sway
        phaseSpeed: Math.random() * 0.01 + 0.005, // Sway speed
      });
    }

    let animationFrameId: number;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      
      particles.forEach(p => {
        p.phase += p.phaseSpeed;
        
        // Add a natural sine-wave sway to the horizontal movement
        p.x += p.vx + Math.sin(p.phase) * 0.08; 
        p.y += p.vy;

        // Wrap around smoothly outside the bounds
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="ambient-particles"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 5,
        mixBlendMode: 'screen',
        opacity: 'calc(0.4 * var(--dust-opacity, 1))'
      }}
    />
  );
}
