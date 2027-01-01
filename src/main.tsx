import { registerSW } from 'virtual:pwa-register'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import {
  applyUpdatesInBackground,
  checkForUpdates,
  offerUpdate,
  reloadAfterUpdate,
  reloadUncontrolledPage,
} from './appUpdate'

const rootEl = document.getElementById('root')
if (!rootEl) throw new Error('Root element not found')

let registration: ServiceWorkerRegistration | undefined
const updateServiceWorker = registerSW({
  immediate: true,
  onNeedRefresh: () =>
    offerUpdate(() => {
      reloadUncontrolledPage(registration)
      void updateServiceWorker()
    }),
  onNeedReload: () => reloadAfterUpdate(),
  onRegisteredSW: (_url, registered) => {
    registration = registered
    if (registered) checkForUpdates(registered)
  },
})
applyUpdatesInBackground()

createRoot(rootEl).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
