import React from 'react';
import { Input } from '../common';

export const UPIForm = ({ data = {}, onChange, errors = {} }) => {
  return (
    <div className="animate-enter">
      <div style={{ 
        padding: '1.5rem', 
        backgroundColor: 'var(--color-input-bg)',
        borderRadius: '12px',
        border: '1px solid var(--color-border)',
        marginBottom: '1.5rem',
        display: 'flex',
        alignItems: 'center',
        gap: '1rem'
      }}>
        <div style={{ 
          width: '40px', height: '40px', 
          backgroundColor: 'var(--color-primary-light)', 
          borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.2rem'
        }}>
          📱
        </div>
        <div>
          <h4 style={{ margin: 0 }}>Pay with any UPI App</h4>
          <p className="text-muted" style={{ margin: 0, fontSize: '0.875rem' }}>GPay, PhonePe, Paytm, etc.</p>
        </div>
      </div>

      <Input 
        label="UPI ID" 
        name="upiId"
        value={data.upiId || ''}
        onChange={onChange}
        error={errors.upiId}
        placeholder="username@bankname"
      />
      
      <p className="text-muted" style={{ fontSize: '0.875rem', marginTop: '1rem', textAlign: 'center' }}>
        A payment request will be sent to this UPI ID.
      </p>
    </div>
  );
};
