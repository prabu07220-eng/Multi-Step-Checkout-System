import React, { useEffect, useState } from 'react';

export const Confetti = () => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // Generate 50 confetti particles
    const newParticles = Array.from({ length: 50 }).map((_, i) => {
      const colors = ['#7c3aed', '#10b981', '#ef4444', '#f59e0b', '#3b82f6'];
      return {
        id: i,
        x: Math.random() * 100, // percentage
        y: -10 - Math.random() * 20, // start above screen
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 10 + 5,
        rotation: Math.random() * 360,
        speedY: Math.random() * 3 + 2,
        speedX: (Math.random() - 0.5) * 2,
        speedRotation: (Math.random() - 0.5) * 10,
        delay: Math.random() * 0.5
      };
    });
    setParticles(newParticles);

    // Simple animation loop using setInterval for demonstration
    // (In production, requestAnimationFrame is better, but this works nicely for a burst)
    const interval = setInterval(() => {
      setParticles(prev => prev.map(p => {
        // Only start moving after delay
        if (p.delay > 0) {
          return { ...p, delay: p.delay - 0.05 };
        }
        
        return {
          ...p,
          y: p.y + p.speedY,
          x: p.x + p.speedX,
          rotation: p.rotation + p.speedRotation,
          // Add some gravity/friction
          speedY: p.speedY < 10 ? p.speedY + 0.1 : p.speedY
        };
      }).filter(p => p.y < 120)); // Remove when far off screen
    }, 16); // ~60fps

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      pointerEvents: 'none',
      zIndex: 9999,
      overflow: 'hidden'
    }}>
      {particles.map(p => (
        <div
          key={p.id}
          style={{
            position: 'absolute',
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            transform: `rotate(${p.rotation}deg)`,
            opacity: p.y > 90 ? (100 - p.y) / 10 : 1 // fade out at bottom
          }}
        />
      ))}
    </div>
  );
};
