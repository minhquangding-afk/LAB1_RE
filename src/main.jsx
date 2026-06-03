import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Re from './Re.jsx';
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Re />
  </StrictMode>,
)
