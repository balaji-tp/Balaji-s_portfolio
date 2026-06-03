'use client';

import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/* ── Particle Interface ── */
interface Particle {
  x: number;
  y: number;
  r: number; // Distance from center
  theta: number; // Angle
  speed: number; // Angular speed
  radialSpeed: number; // Radial velocity
  size: number;
  color: string;
  alpha: number;
}

export default function PortalTransition() {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionPhase, setTransitionPhase] = useState<'idle' | 'sucking' | 'assembling'>('idle');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const requestRef = useRef<number | null>(null);
  const targetSectionRef = useRef<string>('');

  // Dimensions
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleResize = () => {
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Listen to navigation events
  useEffect(() => {
    const handlePortalNavigate = (e: Event) => {
      const customEvent = e as CustomEvent<{ sectionId: string }>;
      const { sectionId } = customEvent.detail;
      
      if (isTransitioning) return; // Prevent double trigger
      
      targetSectionRef.current = sectionId;
      startTransition();
    };

    window.addEventListener('portal-navigate', handlePortalNavigate);
    return () => window.removeEventListener('portal-navigate', handlePortalNavigate);
  }, [isTransitioning, dimensions]);

  // Start transition timeline
  const startTransition = () => {
    setIsTransitioning(true);
    setTransitionPhase('sucking');
    
    // Add phase class to body
    document.body.classList.add('portal-sucking');
    
    // Initialize sucking particles
    initParticles('sucking');

    // Sucking phase lasts 900ms
    setTimeout(() => {
      // Instant scroll target behind the scenes
      const target = document.getElementById(targetSectionRef.current);
      if (target) {
        target.scrollIntoView({ behavior: 'auto', block: 'start' });
      }

      document.body.classList.remove('portal-sucking');
      document.body.classList.add('portal-assembling');
      setTransitionPhase('assembling');
      initParticles('assembling');

      // Assembling phase lasts 900ms
      setTimeout(() => {
        document.body.classList.remove('portal-assembling');
        setTransitionPhase('idle');
        setIsTransitioning(false);
        particlesRef.current = [];
      }, 900);

    }, 900);
  };

  // Initialize Particles Swirl
  const initParticles = (phase: 'sucking' | 'assembling') => {
    const particles: Particle[] = [];
    const count = 180;
    const colors = ['#06b6d4', '#a3e635', '#ffffff']; // Cyan, Lime Green, White
    const maxRadius = Math.max(dimensions.width, dimensions.height);

    for (let i = 0; i < count; i++) {
      const color = colors[Math.floor(Math.random() * colors.length)];
      const theta = Math.random() * Math.PI * 2;
      const size = Math.random() * 2.5 + 0.8;
      
      if (phase === 'sucking') {
        // Spawn at edges, move inward
        const r = maxRadius * (Math.random() * 0.4 + 0.8);
        particles.push({
          x: dimensions.width / 2 + Math.cos(theta) * r,
          y: dimensions.height / 2 + Math.sin(theta) * r,
          r,
          theta,
          speed: (Math.random() * 0.05 + 0.02) * (Math.random() > 0.5 ? 1 : -1),
          radialSpeed: Math.random() * 15 + 10,
          size,
          color,
          alpha: Math.random() * 0.5 + 0.5,
        });
      } else {
        // Spawn at center, move outward
        const r = Math.random() * 20;
        particles.push({
          x: dimensions.width / 2 + Math.cos(theta) * r,
          y: dimensions.height / 2 + Math.sin(theta) * r,
          r,
          theta,
          speed: (Math.random() * 0.04 + 0.01) * (Math.random() > 0.5 ? 1 : -1),
          radialSpeed: Math.random() * 12 + 8,
          size,
          color,
          alpha: 1,
        });
      }
    }
    particlesRef.current = particles;
  };

  // Canvas loop
  useEffect(() => {
    if (!isTransitioning || !canvasRef.current) {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      return;
    }

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
      ctx.fillRect(0, 0, dimensions.width, dimensions.height);

      const cx = dimensions.width / 2;
      const cy = dimensions.height / 2;

      particlesRef.current.forEach((p) => {
        if (transitionPhase === 'sucking') {
          // Swirl and contract
          p.theta += p.speed;
          p.r -= p.radialSpeed;
          if (p.r < 5) p.r = 5;
          p.x = cx + Math.cos(p.theta) * p.r;
          p.y = cy + Math.sin(p.theta) * p.r;
          p.alpha = Math.max(0, p.r / (Math.max(dimensions.width, dimensions.height) * 0.5));
        } else if (transitionPhase === 'assembling') {
          // Swirl and expand
          p.theta += p.speed * 0.8;
          p.r += p.radialSpeed * 1.2;
          p.x = cx + Math.cos(p.theta) * p.r;
          p.y = cy + Math.sin(p.theta) * p.r;
          p.alpha = Math.max(0, 1 - p.r / (Math.max(dimensions.width, dimensions.height) * 0.8));
        }

        // Draw particle
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      requestRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isTransitioning, transitionPhase, dimensions]);

  return (
    <>
      {/* ── Visual Overlap transition effect container ── */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            className="fixed inset-0 z-[9999] pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Swirling Canvas */}
            <canvas
              ref={canvasRef}
              className="absolute inset-0 block h-full w-full pointer-events-none"
              style={{ mixBlendMode: 'screen' }}
            />

            {/* Dark curtain that fades to black in the center vortex */}
            <motion.div
              className="absolute inset-0 bg-black pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: transitionPhase === 'sucking' ? [0, 0.5, 1] : [1, 0.5, 0] 
              }}
              transition={{ duration: 0.9, ease: 'easeInOut' }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Main content wrapper animation hooks ── */}
      {isTransitioning && (
        <style jsx global>{`
          body {
            overflow: hidden !important;
          }
        `}</style>
      )}
    </>
  );
}
