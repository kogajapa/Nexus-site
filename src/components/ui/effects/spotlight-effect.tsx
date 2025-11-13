import React from 'react';

export const SpotlightEffect = () => (
  <div className="absolute inset-x-0 top-0 h-96 pointer-events-none">
    <div 
      className="absolute inset-0"
      style={{
        background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(184, 198, 219, 0.1) 0%, rgba(184, 198, 219, 0.05) 40%, transparent 80%)',
      }}
    />
  </div>
);