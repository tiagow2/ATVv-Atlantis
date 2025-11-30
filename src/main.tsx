import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ArmazemProvider } from './store/ArmazemContext'
import App from './pages/App'

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <ArmazemProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ArmazemProvider>
  </React.StrictMode>
)
