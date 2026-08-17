import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { I18nProvider } from './i18n.jsx'
import { ConfigProvider } from './state/ConfigContext.jsx'
import { ToastProvider } from './components/Toast.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <I18nProvider>
      <ConfigProvider>
        <ToastProvider>
          <App />
        </ToastProvider>
      </ConfigProvider>
    </I18nProvider>
  </React.StrictMode>
)
