import React, { createContext, useContext, useState } from 'react';
import { mockProducts } from '../data/mockProducts';

const CheckoutContext = createContext();

export const CheckoutProvider = ({ children }) => {
  const [cart, setCart] = useState(mockProducts);
  const [shippingInfo, setShippingInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('');
  const [paymentDetails, setPaymentDetails] = useState({});

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCart(cart.map(item => item.id === id ? { ...item, quantity: newQuantity } : item));
  };

  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 0 ? 199 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <CheckoutContext.Provider value={{
      cart,
      updateQuantity,
      removeItem,
      shippingInfo,
      setShippingInfo,
      paymentMethod,
      setPaymentMethod,
      paymentDetails,
      setPaymentDetails,
      subtotal,
      shipping,
      tax,
      total
    }}>
      {children}
    </CheckoutContext.Provider>
  );
};

export const useCheckout = () => {
  const context = useContext(CheckoutContext);
  if (context === undefined) {
    throw new Error('useCheckout must be used within a CheckoutProvider');
  }
  return context;
};
