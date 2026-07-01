// Pattern: Observer
// Purpose: Allows UI components to subscribe to real-time validation events.

class FormValidator {
  constructor() {
    this.observers = [];
    this.errors = {};
  }

  // Subscribe a component to validation updates
  subscribe(observerFunction) {
    this.observers.push(observerFunction);
    
    // Return unsubscribe function
    return () => {
      this.observers = this.observers.filter(obs => obs !== observerFunction);
    };
  }

  // Notify all subscribers of current errors
  notify() {
    this.observers.forEach(observer => observer(this.errors));
  }

  // Validate a specific field based on rules
  validateField(field, value, rules) {
    let error = null;

    if (rules.required && !value) {
      error = 'This field is required';
    } else if (rules.email && !/^\S+@\S+\.\S+$/.test(value)) {
      error = 'Invalid email address';
    } else if (rules.minLength && value.length < rules.minLength) {
      error = `Must be at least ${rules.minLength} characters`;
    }

    if (error) {
      this.errors[field] = error;
    } else {
      delete this.errors[field];
    }

    this.notify();
    return !error;
  }
  
  validateForm(formData, validationRules) {
    let isValid = true;
    
    Object.keys(validationRules).forEach(field => {
      const fieldIsValid = this.validateField(field, formData[field], validationRules[field]);
      if (!fieldIsValid) isValid = false;
    });
    
    return isValid;
  }
  
  getErrors() {
    return this.errors;
  }
  
  clearErrors() {
    this.errors = {};
    this.notify();
  }
}

// Export a singleton instance
export const formValidator = new FormValidator();
