import React from 'react';
import { STEPS } from '../../patterns/checkoutMachine';

export const ProgressBar = ({ currentStep }) => {
  const stepsList = [
    { id: STEPS.CART, label: 'Cart' },
    { id: STEPS.SHIPPING, label: 'Shipping' },
    { id: STEPS.PAYMENT, label: 'Payment' },
    { id: STEPS.REVIEW, label: 'Review' },
  ];

  const currentIndex = stepsList.findIndex(s => s.id === currentStep);
  // Confirmation step is past the end
  const activeIndex = currentIndex === -1 ? stepsList.length : currentIndex;

  return (
    <div style={{ marginBottom: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
        {stepsList.map((step, index) => {
          const isCompleted = index < activeIndex;
          const isActive = index === activeIndex;
          
          let color = 'var(--color-text-muted)';
          if (isActive) color = 'var(--color-primary)';
          if (isCompleted) color = 'var(--color-success)';

          return (
            <div key={step.id} style={{ 
              color,
              fontWeight: isActive ? '600' : '400',
              fontSize: '0.875rem',
              transition: 'color var(--transition-normal)'
            }}>
              {step.label}
            </div>
          );
        })}
      </div>
      
      {/* Track */}
      <div style={{ 
        height: '4px', 
        backgroundColor: 'var(--color-border)', 
        borderRadius: '2px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Fill */}
        <div style={{
          position: 'absolute',
          top: 0, left: 0, bottom: 0,
          backgroundColor: 'var(--color-primary)',
          width: `${(activeIndex / (stepsList.length - 1)) * 100}%`,
          transition: 'width 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
        }} />
      </div>
    </div>
  );
};
