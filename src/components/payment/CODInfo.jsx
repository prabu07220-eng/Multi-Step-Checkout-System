import React from 'react';

export const CODInfo = () => {
  return (
    <div className="animate-enter" style={{ textAlign: 'center', padding: '2rem 1rem' }}>
      <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>💵</div>
      <h3>Cash on Delivery</h3>
      <p className="text-muted mt-4">
        You can pay in cash to our courier when you receive the goods at your doorstep.
      </p>
      <div style={{ 
        marginTop: '1.5rem', 
        padding: '1rem', 
        backgroundColor: 'rgba(16, 185, 129, 0.1)', 
        color: 'var(--color-success)',
        borderRadius: '8px',
        fontSize: '0.875rem'
      }}>
        No additional fees apply.
      </div>
    </div>
  );
};
