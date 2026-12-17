import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Mainbnr from './main_banner.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Mainbnr />
  </StrictMode>,
)