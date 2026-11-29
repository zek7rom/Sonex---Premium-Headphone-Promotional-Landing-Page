import React from 'react'
import ReactDOM from 'react-dom/client'

import { MotionConfig, LazyMotion, domAnimation } from 'motion/react'
import { CartProvider } from './context/CartContext'
import { DemoProvider } from './context/DemoContext'
import App from './App'
import './styles/global.css'
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <LazyMotion features={domAnimation} strict><MotionConfig reducedMotion="user">
      <CartProvider><DemoProvider><App /></DemoProvider></CartProvider>
    </MotionConfig></LazyMotion>
  </React.StrictMode>,
)
