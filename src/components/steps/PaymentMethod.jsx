import React, { useState } from 'react';
import { useCheckout } from '../../context/CheckoutContext';
import { Step, Button } from '../common';
import { paymentStrategies } from '../../patterns';
import { CreditCardForm } from '../payment/CreditCardForm';
import { UPIForm } from '../payment/UPIForm';
import { CODInfo } from '../payment/CODInfo';

export const PaymentMethod = ({ isActive, dispatch }) => {
  const { paymentMethod, setPaymentMethod, paymentDetails, setPaymentDetails } = useCheckout();
  const [errors, setErrors] = useState({});

  // Strategy Pattern: select the right component based on selected strategy
  const renderPaymentForm = () => {
    switch (paymentMethod) {
      case 'credit-card':
        return <CreditCardForm data={paymentDetails} onChange={handleChange} errors={errors} />;
      case 'upi':
        return <UPIForm data={paymentDetails} onChange={handleChange} errors={errors} />;
      case 'cod':
        return <CODInfo />;
      default:
        return (
          <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
            Please select a payment method above.
          </div>
        );
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPaymentDetails(prev => ({ ...prev, [name]: value }));
    // Clear error for field when typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleNext = () => {
    if (!paymentMethod) {
      alert('Please select a payment method');
      return;
    }

    // Strategy Pattern: validate using the selected strategy
    const strategy = paymentStrategies[paymentMethod];
    const validation = strategy.validate(paymentDetails);

    if (validation.isValid) {
      dispatch({ type: 'NEXT' });
    } else {
      setErrors(validation.errors);
    }
  };

  return (
    <Step isActive={isActive}>
      <Step.Header 
        title="Payment Method" 
        subtitle="Choose how you'd like to pay securely."
      />
      
      <Step.Body>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
          {Object.values(paymentStrategies).map(strategy => (
            <div 
              key={strategy.id}
              onClick={() => {
                setPaymentMethod(strategy.id);
                setErrors({});
              }}
              style={{
                padding: '1rem',
                border: `2px solid ${paymentMethod === strategy.id ? 'var(--color-primary)' : 'var(--color-border)'}`,
                borderRadius: '12px',
                cursor: 'pointer',
                textAlign: 'center',
                backgroundColor: paymentMethod === strategy.id ? 'var(--color-primary-light)' : 'var(--color-input-bg)',
                transition: 'all var(--transition-fast)'
              }}
            >
              <div style={{ fontWeight: '500' }}>{strategy.name}</div>
            </div>
          ))}
        </div>

        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          {renderPaymentForm()}
        </div>
      </Step.Body>
      
      <Step.Footer>
        <Button variant="ghost" onClick={() => dispatch({ type: 'BACK' })}>
          ← Back to Shipping
        </Button>
        <Button onClick={handleNext} disabled={!paymentMethod}>
          Review Order →
        </Button>
      </Step.Footer>
    </Step>
  );
};
