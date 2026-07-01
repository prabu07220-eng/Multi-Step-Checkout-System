import React, { useReducer } from 'react'
import { ThemeToggle, ProgressBar } from './components/common'
import { OrderSummary } from './components/OrderSummary'
import { 
  CartReview, 
  ShippingInfo, 
  PaymentMethod, 
  OrderReview, 
  Confirmation 
} from './components/steps'
import { checkoutReducer, STEPS } from './patterns/checkoutMachine'
import './index.css'

function App() {
  const [currentStep, dispatch] = useReducer(checkoutReducer, STEPS.CART);

  return (
    <div className="container">
      <header className="flex justify-between items-center" style={{ marginBottom: '2rem' }}>
        <h1 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-primary)' }}>
          <span style={{ fontSize: '2rem' }}>⚡</span> Checkout
        </h1>
        <ThemeToggle />
      </header>

      {/* Only show progress bar if not on confirmation page */}
      {currentStep !== STEPS.CONFIRMATION && (
        <ProgressBar currentStep={currentStep} />
      )}

      <main className="checkout-layout" style={{ 
        gridTemplateColumns: currentStep === STEPS.CONFIRMATION ? '1fr' : '1.5fr 1fr' 
      }}>
        <div style={{ position: 'relative', minHeight: '400px' }}>
          {/* Pattern: State Machine controls which step is visible */}
          <CartReview isActive={currentStep === STEPS.CART} dispatch={dispatch} />
          <ShippingInfo isActive={currentStep === STEPS.SHIPPING} dispatch={dispatch} />
          <PaymentMethod isActive={currentStep === STEPS.PAYMENT} dispatch={dispatch} />
          <OrderReview isActive={currentStep === STEPS.REVIEW} dispatch={dispatch} />
          <Confirmation isActive={currentStep === STEPS.CONFIRMATION} dispatch={dispatch} />
        </div>

        {/* Sticky Sidebar */}
        <div style={{ display: currentStep === STEPS.CONFIRMATION ? 'none' : 'block' }}>
          <OrderSummary currentStep={currentStep} />
        </div>
      </main>
      
      <footer style={{ marginTop: '4rem', textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
        <p>Built with React & Vanilla CSS. Design Patterns: State Machine, Strategy, Observer, Command, Compound Component.</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '1rem' }}>
          <span>🔒 Secure Encrypted Checkout</span>
          <span>✓ 30-Day Returns</span>
        </div>
      </footer>
    </div>
  )
}

export default App
