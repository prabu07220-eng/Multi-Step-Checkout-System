import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { CheckoutProvider } from './context/CheckoutContext.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <CheckoutProvider>
        <App />
      </CheckoutProvider>
    </ThemeProvider>
  </React.StrictMode>,
)
