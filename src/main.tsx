import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { inject } from '@vercel/analytics'
import App from './App.tsx'
import { bootstrapThemeFromStorage, ThemeProvider } from './hooks/useTheme'
import './index.css'

inject()
bootstrapThemeFromStorage()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>,
)
