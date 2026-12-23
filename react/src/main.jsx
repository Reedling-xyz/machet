import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Mainbnr from './main_banner.jsx'
import Left from './left_element.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Mainbnr />
    <Left colour = '#b878d8'/>
  </StrictMode>,
)