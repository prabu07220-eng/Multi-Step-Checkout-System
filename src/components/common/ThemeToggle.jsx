import React from 'react';
import { useTheme } from '../../context/ThemeContext';

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button 
      onClick={toggleTheme}
      className="glass-panel"
      style={{ 
        padding: '0.5rem 1rem', 
        borderRadius: '20px',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        fontSize: '0.875rem',
        fontWeight: '500',
        transition: 'all var(--transition-fast)'
      }}
      aria-label="Toggle theme"
    >
      <span style={{ fontSize: '1.25rem' }}>{theme === 'light' ? '🌙' : '☀️'}</span>
      {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
    </button>
  );
};
