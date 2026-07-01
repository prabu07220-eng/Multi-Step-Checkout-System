import React from 'react';
import { useCheckout } from '../../context/CheckoutContext';
import { Step, Button, Confetti } from '../common';

export const Confirmation = ({ isActive, dispatch }) => {
  const { shippingInfo, total } = useCheckout();
  const orderNumber = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
  
  // Calculate delivery date (3 days from now)
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 3);
  const formattedDate = deliveryDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <Step isActive={isActive}>
      {isActive && <Confetti />}
      
      <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
        <div style={{ 
          width: '80px', 
          height: '80px', 
          backgroundColor: 'var(--color-success)', 
          color: 'white',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '3rem',
          margin: '0 auto 2rem auto',
          boxShadow: '0 0 30px rgba(16, 185, 129, 0.4)'
        }}>
          ✓
        </div>
        
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Order Confirmed!</h2>
        <p className="text-muted" style={{ fontSize: '1.1rem', maxWidth: '400px', margin: '0 auto 2rem auto' }}>
          Thank you for your purchase, {shippingInfo.firstName}. We've received your order and are getting it ready.
        </p>
        
        <div className="glass-panel" style={{ 
          display: 'inline-block', 
          padding: '2rem', 
          textAlign: 'left',
          width: '100%',
          maxWidth: '500px'
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
            <div>
              <div className="text-muted" style={{ fontSize: '0.875rem', marginBottom: '0.25rem' }}>Order Number</div>
              <div style={{ fontWeight: '600', fontFamily: 'monospace', fontSize: '1.1rem' }}>{orderNumber}</div>
            </div>
            <div>
              <div className="text-muted" style={{ fontSize: '0.875rem', marginBottom: '0.25rem' }}>Amount Paid</div>
              <div style={{ fontWeight: '600', fontSize: '1.1rem' }}>₹{total.toFixed(2)}</div>
            </div>
          </div>
          
          <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)', margin: '1.5rem 0' }} />
          
          <div>
            <div className="text-muted" style={{ fontSize: '0.875rem', marginBottom: '0.5rem' }}>Estimated Delivery</div>
            <div style={{ fontWeight: '600', fontSize: '1.1rem', color: 'var(--color-primary)' }}>{formattedDate}</div>
            <div style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>
              To: {shippingInfo.address}, {shippingInfo.city}
            </div>
          </div>
        </div>
        
        <div style={{ marginTop: '3rem' }}>
          <Button onClick={() => window.location.reload()}>
            Continue Shopping
          </Button>
        </div>
      </div>
    </Step>
  );
};
