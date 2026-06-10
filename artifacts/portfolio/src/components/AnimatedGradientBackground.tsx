import { useEffect, useRef } from 'react';

export function AnimatedGradientBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | undefined>(undefined);
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const setCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const animate = () => {
      timeRef.current += 0.005;

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Create three moving radial gradients
      const gradients = [
        {
          x: canvas.width * 0.3 + Math.sin(timeRef.current) * 200,
          y: canvas.height * 0.2 + Math.cos(timeRef.current * 0.7) * 150,
          color: 'rgba(139, 92, 246, 0.15)', // violet
          radius: 400
        },
        {
          x: canvas.width * 0.7 + Math.cos(timeRef.current * 1.3) * 250,
          y: canvas.height * 0.6 + Math.sin(timeRef.current * 0.9) * 200,
          color: 'rgba(59, 130, 246, 0.12)', // blue
          radius: 350
        },
        {
          x: canvas.width * 0.5 + Math.sin(timeRef.current * 0.5) * 180,
          y: canvas.height * 0.8 + Math.cos(timeRef.current * 1.1) * 220,
          color: 'rgba(147, 51, 234, 0.1)', // purple
          radius: 450
        }
      ];

      gradients.forEach(gradient => {
        const radialGradient = ctx.createRadialGradient(
          gradient.x, gradient.y, 0,
          gradient.x, gradient.y, gradient.radius
        );
        radialGradient.addColorStop(0, gradient.color);
        radialGradient.addColorStop(1, 'transparent');

        ctx.fillStyle = radialGradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    setCanvasSize();
    animate();

    const handleResize = () => setCanvasSize();
    window.addEventListener('resize', handleResize);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}