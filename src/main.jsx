import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {TrafficLight} from './TrafficLight.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TrafficLight />
  </StrictMode>,
)
