'use client';

import React, { useRef, useState } from 'react';

interface InteractiveCardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export default function InteractiveCard({ children, className = '', style = {} }: InteractiveCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [glow, setGlow] = useState({ x: 0, y: 0, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Mouse coordinates relative to card's top-left corner
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // rotation around axes: X axis (tilt vertical) and Y axis (tilt horizontal)
    // Keep it subtle: max 6 degrees rotation
    const x = (mouseY / height - 0.5) * -6; 
    const y = (mouseX / width - 0.5) * 6; 

    setRotate({ x, y });
    setGlow({ x: mouseX, y: mouseY, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
    setGlow((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative transition-all duration-300 ease-out select-none overflow-hidden ${className}`}
      style={{
        ...style,
        transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
        willChange: 'transform',
      }}
    >
      {/* 1. Inside Radial Spotlight Glow layer */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-10"
        style={{
          opacity: glow.opacity,
          background: `radial-gradient(140px circle at ${glow.x}px ${glow.y}px, rgba(163, 230, 53, 0.08), transparent 80%)`,
        }}
      />

      {/* 2. Spotlight Border Glow layer (Mask Composited) */}
      <div
        className="pointer-events-none absolute -inset-[1px] rounded-[inherit] transition-opacity duration-300 z-0"
        style={{
          opacity: glow.opacity,
          background: `radial-gradient(100px circle at ${glow.x}px ${glow.y}px, rgba(163, 230, 53, 0.25) 0%, rgba(6, 182, 212, 0.15) 50%, transparent 100%)`,
          padding: '1px',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />
      
      {/* 3. Card Content Wrapper */}
      <div className="relative z-10 w-full h-full rounded-[inherit] flex flex-col">
        {children}
      </div>
    </div>
  );
}
