import React, { createContext, useContext } from 'react';

// Pattern: Compound Component
// Purpose: Allows flexible assembly of a step (Header, Body, Footer) without rigid props.

const StepContext = createContext();

export const Step = ({ children, isActive }) => {
  if (!isActive) return null;
  
  return (
    <StepContext.Provider value={{ isActive }}>
      <div className="step-container animate-enter" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {children}
      </div>
    </StepContext.Provider>
  );
};

Step.Header = function StepHeader({ title, subtitle }) {
  return (
    <div className="step-header">
      <h2 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>{title}</h2>
      {subtitle && <p className="text-muted">{subtitle}</p>}
      <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)', margin: '1.5rem 0 0 0' }} />
    </div>
  );
};

Step.Body = function StepBody({ children }) {
  return (
    <div className="step-body">
      {children}
    </div>
  );
};

Step.Footer = function StepFooter({ children }) {
  return (
    <div className="step-footer" style={{ 
      display: 'flex', 
      justifyContent: 'space-between',
      alignItems: 'center',
      borderTop: '1px solid var(--color-border)',
      paddingTop: '1.5rem',
      marginTop: '1rem'
    }}>
      {children}
    </div>
  );
};
