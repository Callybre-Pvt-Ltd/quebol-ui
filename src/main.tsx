import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ClerkProvider } from '@clerk/react'
import { QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from 'styled-components'

import '@fontsource/poppins/400.css'
import '@fontsource/poppins/500.css'
import '@fontsource/poppins/600.css'
import '@fontsource/poppins/700.css'

import { App } from '@/App'
import '@/i18n'
import { ClerkSessionBridge } from '@/lib/auth/clerk-session-bridge'
import { clerkPublishableKey, clerkRedirectOrigins, isClerkEnabled } from '@/lib/auth/clerk'
import { queryClient } from '@/lib/query/client'
import { startQueryCachePersistence } from '@/lib/query/persist'
import { GlobalStyle } from '@/styles/global'
import { theme } from '@/styles/theme'
import { captureInstallPrompt } from '@/lib/pwa/install-store'

export function Root() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <GlobalStyle />
        <BrowserRouter>
          {isClerkEnabled() && <ClerkSessionBridge />}
          <App />
        </BrowserRouter>
      </ThemeProvider>
    </QueryClientProvider>
  )
}

captureInstallPrompt()
startQueryCachePersistence(queryClient)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {isClerkEnabled() ? (
      <ClerkProvider
        publishableKey={clerkPublishableKey()}
        afterSignOutUrl="/dashboard/login"
        signInUrl="/dashboard/login"
        signUpUrl="/dashboard/login"
        signInFallbackRedirectUrl="/dashboard"
        signUpFallbackRedirectUrl="/dashboard"
        allowedRedirectOrigins={clerkRedirectOrigins()}
      >
        <Root />
      </ClerkProvider>
    ) : (
      <Root />
    )}
  </StrictMode>,
)

// Printed on every boot so "which build is this tab running?" is answerable in
// one glance instead of by comparing bundle hashes across domains.
console.info(`QUEBOL build ${__BUILD_ID__}`)

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    void navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' }).then(
      (registration) => {
        // Ask on every load. Without it an installed app can sit on the worker
        // it was installed with for as long as the tab stays alive, which is how
        // one device ends up running a build from several deploys ago while
        // another is current.
        void registration.update()

        // Check again whenever the app comes back to the foreground. A kitchen
        // tablet can stay on one page for days without a single navigation, so
        // "it updates on reload" is not a plan — nothing ever reloads it.
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible') void registration.update()
        })
      },
    )

    // A new worker taking control means the shell it serves has changed, so the
    // JS this tab is running is already stale. Reload once — guarded, because
    // reloading on a controller change without one is an infinite loop.
    let reloading = false
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (reloading) return
      reloading = true
      window.location.reload()
    })
  })
}
