import React, { useEffect, useState, useRef } from 'react';
import { useCheckout } from '../../context/CheckoutContext';
import { Step, Button, Input } from '../common';
import { formValidator, FormCommandManager } from '../../patterns';

export const ShippingInfo = ({ isActive, dispatch }) => {
  const { shippingInfo, setShippingInfo } = useCheckout();
  const [errors, setErrors] = useState({});
  const commandManagerRef = useRef(null);
  
  // Use a local state for input values to handle fast typing, sync to context on blur/change
  const [localData, setLocalData] = useState(shippingInfo);
  
  // Setup Command Manager for undo/redo
  useEffect(() => {
    if (!commandManagerRef.current) {
      commandManagerRef.current = new FormCommandManager((field, value) => {
        setLocalData(prev => ({ ...prev, [field]: value }));
        setShippingInfo(prev => ({ ...prev, [field]: value }));
      });
    }
  }, [setShippingInfo]);

  // Setup validation observer
  useEffect(() => {
    const unsubscribe = formValidator.subscribe(newErrors => {
      setErrors({ ...newErrors }); // Clone to trigger re-render
    });
    return unsubscribe;
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Command pattern: record change
    commandManagerRef.current.execute({
      field: name,
      oldValue: localData[name],
      newValue: value
    });

    // Observer pattern: validate in real-time
    const rules = getRulesForField(name);
    if (rules) {
      formValidator.validateField(name, value, rules);
    }
  };

  const getRulesForField = (field) => {
    const rules = {
      firstName: { required: true },
      lastName: { required: true },
      email: { required: true, email: true },
      address: { required: true, minLength: 5 },
      city: { required: true },
      zipCode: { required: true }
    };
    return rules[field];
  };

  const handleNext = () => {
    // Validate all before proceeding
    const allRules = {
      firstName: { required: true },
      lastName: { required: true },
      email: { required: true, email: true },
      address: { required: true, minLength: 5 },
      city: { required: true },
      zipCode: { required: true }
    };
    
    const isValid = formValidator.validateForm(localData, allRules);
    
    if (isValid) {
      // Sync local data to context one last time
      setShippingInfo(localData);
      dispatch({ type: 'NEXT' });
    }
  };

  const handleUndo = (e) => {
    e.preventDefault();
    commandManagerRef.current.undo();
  };

  const handleRedo = (e) => {
    e.preventDefault();
    commandManagerRef.current.redo();
  };

  return (
    <Step isActive={isActive}>
      <Step.Header 
        title="Shipping Information" 
        subtitle="Where should we send your order?"
      />
      
      <Step.Body>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', marginBottom: '1rem' }}>
          <button 
            onClick={handleUndo} 
            disabled={!commandManagerRef.current?.canUndo()}
            style={{ 
              padding: '0.25rem 0.75rem', 
              fontSize: '0.8rem', 
              borderRadius: '4px',
              backgroundColor: commandManagerRef.current?.canUndo() ? 'var(--color-primary-light)' : 'transparent',
              color: commandManagerRef.current?.canUndo() ? 'var(--color-primary)' : 'var(--color-text-muted)',
              border: '1px solid var(--color-border)',
              cursor: commandManagerRef.current?.canUndo() ? 'pointer' : 'not-allowed'
            }}
          >
            ↩ Undo
          </button>
          <button 
            onClick={handleRedo} 
            disabled={!commandManagerRef.current?.canRedo()}
            style={{ 
              padding: '0.25rem 0.75rem', 
              fontSize: '0.8rem', 
              borderRadius: '4px',
              backgroundColor: commandManagerRef.current?.canRedo() ? 'var(--color-primary-light)' : 'transparent',
              color: commandManagerRef.current?.canRedo() ? 'var(--color-primary)' : 'var(--color-text-muted)',
              border: '1px solid var(--color-border)',
              cursor: commandManagerRef.current?.canRedo() ? 'pointer' : 'not-allowed'
            }}
          >
            Redo ↪
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <Input 
            label="First Name" 
            name="firstName"
            value={localData.firstName}
            onChange={handleChange}
            error={errors.firstName}
            placeholder="Jane"
          />
          <Input 
            label="Last Name" 
            name="lastName"
            value={localData.lastName}
            onChange={handleChange}
            error={errors.lastName}
            placeholder="Doe"
          />
        </div>
        
        <Input 
          label="Email Address" 
          name="email"
          type="email"
          value={localData.email}
          onChange={handleChange}
          error={errors.email}
          placeholder="jane@example.com"
        />
        
        <Input 
          label="Street Address" 
          name="address"
          value={localData.address}
          onChange={handleChange}
          error={errors.address}
          placeholder="123 Main St"
        />
        
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem' }}>
          <Input 
            label="City" 
            name="city"
            value={localData.city}
            onChange={handleChange}
            error={errors.city}
            placeholder="San Francisco"
          />
          <Input 
            label="ZIP Code" 
            name="zipCode"
            value={localData.zipCode}
            onChange={handleChange}
            error={errors.zipCode}
            placeholder="94105"
          />
        </div>
      </Step.Body>
      
      <Step.Footer>
        <Button variant="ghost" onClick={() => dispatch({ type: 'BACK' })}>
          ← Back to Cart
        </Button>
        <Button onClick={handleNext}>
          Continue to Payment →
        </Button>
      </Step.Footer>
    </Step>
  );
};
