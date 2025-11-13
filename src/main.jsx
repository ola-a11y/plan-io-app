import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from "./contexts/ThemeContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import { TaskProvider } from "./contexts/TaskContext";
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <LanguageProvider>
              <TaskProvider>
    <App />
          </TaskProvider>
      </LanguageProvider>
    </ThemeProvider>
  </StrictMode>,
)
