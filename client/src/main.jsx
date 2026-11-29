import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import SharedReading from './screens/SharedReading.jsx'
import { AuthProvider } from './context/AuthContext.jsx'

// /b/:token adalah halaman baca publik: tanpa login, jadi tidak lewat AuthProvider dan App.
const shared = window.location.pathname.match(/^\/b\/([^/]+)\/?$/)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {shared ? (
      <SharedReading token={decodeURIComponent(shared[1])} />
    ) : (
      <AuthProvider>
        <App />
      </AuthProvider>
    )}
  </StrictMode>,
)
