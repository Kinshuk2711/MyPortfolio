import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  size: number;
}

export function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationRef = useRef<number | undefined>(undefined);
  const lastPosRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const setCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const dx = clientX - lastPosRef.current.x;
      const dy = clientY - lastPosRef.current.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      // Create particles along the trail
      if (distance > 5) {
        const steps = Math.ceil(distance / 5);
        for (let i = 0; i < steps; i++) {
          const t = i / steps;
          const x = lastPosRef.current.x + dx * t;
          const y = lastPosRef.current.y + dy * t;

          particlesRef.current.push({
            x,
            y,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2,
            age: 0,
            size: Math.random() * 2 + 1,
          });
        }
      }

      lastPosRef.current = { x: clientX, y: clientY };
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const particle = particlesRef.current[i];
        const lifetime = 380; // milliseconds

        particle.age += 16.67; // approximate frame time
        particle.x += particle.vx;
        particle.y += particle.vy;

        const progress = particle.age / lifetime;
        const opacity = Math.max(0, 1 - progress);

        // Grow particle size toward cursor
        const currentSize = particle.size * (1 + progress * 0.5);

        ctx.save();
        ctx.globalAlpha = opacity;
        ctx.fillStyle = '#8b5cf6'; // violet
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, currentSize, 0, Math.PI * 2);
        ctx.fill();

        // Glow effect
        ctx.globalAlpha = opacity * 0.4;
        ctx.strokeStyle = '#a78bfa';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();

        // Remove dead particles
        if (particle.age >= lifetime) {
          particlesRef.current.splice(i, 1);
        }
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    setCanvasSize();
    animate();

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', setCanvasSize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', setCanvasSize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 25 }}
    />
  );
}