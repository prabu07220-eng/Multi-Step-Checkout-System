// Pattern: Strategy
// Purpose: Defines a family of payment algorithms, encapsulates them, and makes them interchangeable.

class CreditCardStrategy {
  constructor() {
    this.id = 'credit-card';
    this.name = 'Credit Card';
  }

  validate(details) {
    const errors = {};
    if (!details.cardNumber || details.cardNumber.length < 16) {
      errors.cardNumber = 'Valid 16-digit card number required';
    }
    if (!details.expiry) {
      errors.expiry = 'Expiry date required';
    }
    if (!details.cvv || details.cvv.length < 3) {
      errors.cvv = 'Valid CVV required';
    }
    
    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  }

  processPayment(amount) {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve({ success: true, method: this.name, transactionId: `CC-${Date.now()}` });
      }, 1500);
    });
  }
}

class UPIStrategy {
  constructor() {
    this.id = 'upi';
    this.name = 'UPI (GPay / PhonePe)';
  }

  validate(details) {
    const errors = {};
    if (!details.upiId || !details.upiId.includes('@')) {
      errors.upiId = 'Valid UPI ID required (e.g., user@bank)';
    }
    
    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  }

  processPayment(amount) {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve({ success: true, method: this.name, transactionId: `UPI-${Date.now()}` });
      }, 1000);
    });
  }
}

class CashOnDeliveryStrategy {
  constructor() {
    this.id = 'cod';
    this.name = 'Cash on Delivery';
  }

  validate(details) {
    return { isValid: true, errors: {} }; // No details needed for COD
  }

  processPayment(amount) {
    return Promise.resolve({ success: true, method: this.name, transactionId: `COD-${Date.now()}` });
  }
}

// Strategy Context / Factory
export const paymentStrategies = {
  'credit-card': new CreditCardStrategy(),
  'upi': new UPIStrategy(),
  'cod': new CashOnDeliveryStrategy()
};
