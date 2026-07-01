import React from 'react';
import { useCheckout } from '../context/CheckoutContext';
import { STEPS } from '../patterns/checkoutMachine';

export const OrderSummary = ({ currentStep }) => {
  const { cart, subtotal, shipping, tax, total } = useCheckout();
  
  if (cart.length === 0 && currentStep !== STEPS.CONFIRMATION) {
    return null; // Don't show if empty cart, except on confirmation where it might be cleared but we want to show order details
  }

  return (
    <div className="glass-panel animate-enter" style={{ 
      padding: '1.5rem',
      position: 'sticky',
      top: '2rem'
    }}>
      <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Order Summary</h3>
      
      <div style={{ maxHeight: '300px', overflowY: 'auto', marginBottom: '1.5rem', paddingRight: '0.5rem' }}>
        {cart.map(item => (
          <div key={item.id} style={{ 
            display: 'flex', 
            gap: '1rem', 
            marginBottom: '1rem',
            paddingBottom: '1rem',
            borderBottom: '1px solid var(--color-border)'
          }}>
            <img 
              src={item.image} 
              alt={item.name} 
              style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px' }}
            />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: '500', fontSize: '0.9rem' }}>{item.name}</div>
              <div className="text-muted" style={{ fontSize: '0.8rem', marginTop: '0.25rem' }}>
                Qty: {item.quantity}
              </div>
            </div>
            <div style={{ fontWeight: '600' }}>
              ₹{(item.price * item.quantity).toFixed(2)}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <div className="flex justify-between text-muted text-sm">
          <span>Subtotal</span>
          <span>₹{subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-muted text-sm">
          <span>Shipping</span>
          <span>{shipping === 0 ? 'Free' : `₹${shipping.toFixed(2)}`}</span>
        </div>
        <div className="flex justify-between text-muted text-sm">
          <span>Tax</span>
          <span>₹{tax.toFixed(2)}</span>
        </div>
        
        <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)', margin: '0.5rem 0' }} />
        
        <div className="flex justify-between" style={{ fontSize: '1.25rem', fontWeight: '700' }}>
          <span>Total</span>
          <span style={{ color: 'var(--color-primary)' }}>₹{total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};
