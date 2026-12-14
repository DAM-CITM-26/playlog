import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import './index.css'
import './navegacion.css'
import App from './App.jsx'
import { registrarServiceWorker } from './registrarServiceWorker.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
)

registrarServiceWorker()
