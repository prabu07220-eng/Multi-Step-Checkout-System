import React from 'react';
import { useCheckout } from '../../context/CheckoutContext';
import { Step, Button } from '../common';
import { STEPS } from '../../patterns/checkoutMachine';

export const CartReview = ({ isActive, dispatch }) => {
  const { cart, updateQuantity, removeItem } = useCheckout();

  return (
    <Step isActive={isActive}>
      <Step.Header 
        title="Review Your Cart" 
        subtitle="Make sure everything looks good before proceeding."
      />
      
      <Step.Body>
        {cart.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🛒</div>
            <h3>Your cart is empty</h3>
            <p className="text-muted mt-4">Looks like you haven't added anything yet.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {cart.map(item => (
              <div key={item.id} className="glass-panel" style={{ 
                display: 'flex', 
                gap: '1.5rem', 
                padding: '1rem',
                alignItems: 'center'
              }}>
                <img 
                  src={item.image} 
                  alt={item.name} 
                  style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '12px' }}
                />
                
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>{item.name}</h3>
                  <p className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>{item.description}</p>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      border: '1px solid var(--color-border)',
                      borderRadius: '8px',
                      overflow: 'hidden'
                    }}>
                      <button 
                        style={{ padding: '0.5rem 0.75rem', backgroundColor: 'var(--color-input-bg)' }}
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >-</button>
                      <span style={{ padding: '0 1rem', fontWeight: '500' }}>{item.quantity}</span>
                      <button 
                        style={{ padding: '0.5rem 0.75rem', backgroundColor: 'var(--color-input-bg)' }}
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >+</button>
                    </div>
                    
                    <button 
                      onClick={() => removeItem(item.id)}
                      style={{ color: 'var(--color-error)', fontSize: '0.875rem', textDecoration: 'underline' }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
                
                <div style={{ fontSize: '1.25rem', fontWeight: '600' }}>
                  ₹{(item.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        )}
      </Step.Body>
      
      <Step.Footer>
        <div /> {/* Empty div to push next button to right */}
        <Button 
          onClick={() => dispatch({ type: 'NEXT' })}
          disabled={cart.length === 0}
        >
          Continue to Shipping →
        </Button>
      </Step.Footer>
    </Step>
  );
};
