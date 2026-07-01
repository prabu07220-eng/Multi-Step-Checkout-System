import React from 'react';
import { Input } from '../common';

export const CreditCardForm = ({ data = {}, onChange, errors = {} }) => {
  return (
    <div className="animate-enter" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ 
        background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
        borderRadius: '16px',
        padding: '1.5rem',
        color: 'white',
        boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.3)',
        marginBottom: '1rem',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Card decorative elements */}
        <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '150px', height: '150px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%' }}></div>
        <div style={{ position: 'absolute', bottom: '-30px', left: '-30px', width: '100px', height: '100px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%' }}></div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
          <div style={{ width: '40px', height: '30px', background: 'linear-gradient(135deg, #fbbf24 0%, #d97706 100%)', borderRadius: '4px' }}></div>
          <div style={{ fontWeight: 'bold', fontStyle: 'italic', fontSize: '1.2rem' }}>VISA</div>
        </div>
        
        <div style={{ fontSize: '1.25rem', letterSpacing: '2px', marginBottom: '1.5rem', fontFamily: 'monospace' }}>
          {data.cardNumber ? data.cardNumber.match(/.{1,4}/g).join(' ') : '•••• •••• •••• ••••'}
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
          <div>
            <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.6rem', textTransform: 'uppercase' }}>Card Holder</div>
            <div>{data.cardName || 'YOUR NAME'}</div>
          </div>
          <div>
            <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.6rem', textTransform: 'uppercase' }}>Expires</div>
            <div>{data.expiry || 'MM/YY'}</div>
          </div>
        </div>
      </div>

      <Input 
        label="Name on Card" 
        name="cardName"
        value={data.cardName || ''}
        onChange={onChange}
        error={errors.cardName}
        placeholder="Jane Doe"
      />
      
      <Input 
        label="Card Number" 
        name="cardNumber"
        value={data.cardNumber || ''}
        onChange={onChange}
        error={errors.cardNumber}
        placeholder="0000 0000 0000 0000"
        maxLength={16}
      />
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <Input 
          label="Expiry Date" 
          name="expiry"
          value={data.expiry || ''}
          onChange={onChange}
          error={errors.expiry}
          placeholder="MM/YY"
          maxLength={5}
        />
        <Input 
          label="CVV" 
          name="cvv"
          type="password"
          value={data.cvv || ''}
          onChange={onChange}
          error={errors.cvv}
          placeholder="123"
          maxLength={4}
        />
      </div>
    </div>
  );
};
