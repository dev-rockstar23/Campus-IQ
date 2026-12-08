import React from 'react';

const boxes = [
  { size: 80,  top: '20%', left: '10%', delay: '0s',  duration: '8s'  },
  { size: 60,  top: '30%', left: '75%', delay: '2s',  duration: '10s' },
  { size: 100, top: '60%', left: '50%', delay: '4s',  duration: '7s'  },
];

export const FloatingObjects: React.FC = () => (
  <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
    {boxes.map((b, i) => (
      <div
        key={i}
        style={{
          position: 'absolute',
          top: b.top,
          left: b.left,
          width: b.size,
          height: b.size,
          border: '1px solid rgba(249,115,22,0.6)',
          background: 'rgba(249,115,22,0.05)',
          boxShadow: '0 0 60px rgba(249,115,22,0.4), inset 0 0 20px rgba(249,115,22,0.1)',
          transformStyle: 'preserve-3d',
          animation: `float ${b.duration} ${b.delay} ease-in-out infinite`,
          borderRadius: '8px',
        }}
      />
    ))}
  </div>
);

export default FloatingObjects;
