import React, { useState } from 'react';
import { useCheckout } from '../../context/CheckoutContext';
import { Step, Button } from '../common';
import { paymentStrategies } from '../../patterns';

export const OrderReview = ({ isActive, dispatch }) => {
  const { shippingInfo, paymentMethod, paymentDetails, total } = useCheckout();
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    
    try {
      // Strategy Pattern: Process payment using the selected strategy
      const strategy = paymentStrategies[paymentMethod];
      const result = await strategy.processPayment(total);
      
      if (result.success) {
        dispatch({ type: 'NEXT' });
      } else {
        alert('Payment failed. Please try again.');
      }
    } catch (error) {
      alert('An error occurred during checkout.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Step isActive={isActive}>
      <Step.Header 
        title="Review Your Order" 
        subtitle="Please check your details before placing the order."
      />
      
      <Step.Body>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Shipping Summary */}
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.1rem' }}>Shipping Information</h3>
              <button 
                onClick={() => {
                  // Hacky jump back to shipping by dispatching BACK twice
                  dispatch({ type: 'BACK' });
                  setTimeout(() => dispatch({ type: 'BACK' }), 10);
                }}
                style={{ color: 'var(--color-primary)', textDecoration: 'underline', fontSize: '0.875rem' }}
              >
                Edit
              </button>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', fontSize: '0.9rem' }}>
              <div>
                <span className="text-muted">Name:</span>
                <div>{shippingInfo.firstName} {shippingInfo.lastName}</div>
              </div>
              <div>
                <span className="text-muted">Contact:</span>
                <div>{shippingInfo.email}</div>
              </div>
              <div style={{ gridColumn: 'span 2' }}>
                <span className="text-muted">Address:</span>
                <div>{shippingInfo.address}, {shippingInfo.city}, {shippingInfo.zipCode}</div>
              </div>
            </div>
          </div>
          
          {/* Payment Summary */}
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.1rem' }}>Payment Method</h3>
              <button 
                onClick={() => dispatch({ type: 'BACK' })}
                style={{ color: 'var(--color-primary)', textDecoration: 'underline', fontSize: '0.875rem' }}
              >
                Edit
              </button>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ 
                padding: '0.5rem', 
                backgroundColor: 'var(--color-input-bg)', 
                borderRadius: '8px',
                border: '1px solid var(--color-border)'
              }}>
                {paymentMethod === 'credit-card' ? '💳' : paymentMethod === 'upi' ? '📱' : '💵'}
              </div>
              <div>
                <div style={{ fontWeight: '500' }}>
                  {paymentStrategies[paymentMethod]?.name || 'Unknown'}
                </div>
                {paymentMethod === 'credit-card' && (
                  <div className="text-muted" style={{ fontSize: '0.875rem' }}>
                    Ending in {paymentDetails.cardNumber?.slice(-4) || '****'}
                  </div>
                )}
                {paymentMethod === 'upi' && (
                  <div className="text-muted" style={{ fontSize: '0.875rem' }}>
                    {paymentDetails.upiId}
                  </div>
                )}
              </div>
            </div>
          </div>
          
        </div>
      </Step.Body>
      
      <Step.Footer>
        <Button variant="ghost" onClick={() => dispatch({ type: 'BACK' })} disabled={isProcessing}>
          ← Back to Payment
        </Button>
        <Button onClick={handlePlaceOrder} disabled={isProcessing}>
          {isProcessing ? 'Processing...' : `Place Order — ₹${total.toFixed(2)}`}
        </Button>
      </Step.Footer>
    </Step>
  );
};
