import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

const redirect = sessionStorage.getItem('portfolio-spa-redirect');
if (redirect) {
  try {
    const { path, search = '', hash = '' } = JSON.parse(redirect);
    const base = import.meta.env.BASE_URL.replace(/\/$/, '');
    if (typeof path === 'string' && path.startsWith('/')) {
      window.history.replaceState(null, '', `${base}${path}${search}${hash}`);
    }
  } finally {
    sessionStorage.removeItem('portfolio-spa-redirect');
  }
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename="/portfolio">
      <App />
    </BrowserRouter>
  </StrictMode>,
)
