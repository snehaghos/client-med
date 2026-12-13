import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'

import { AppRouter } from './AppRouter'
import { SearchProvider } from '@/core/contexts/search-context'
import { loadSiteData } from './data'
import * as TanstackQuery from './integrations/tanstack-query/root-provider'
import './styles.css'

function renderApp() {
  const rootElement = document.getElementById('app')
  if (rootElement && !rootElement.innerHTML) {
    const root = ReactDOM.createRoot(rootElement)
    root.render(
      <StrictMode>
        <TanstackQuery.Provider>
          <SearchProvider>
            <AppRouter />
          </SearchProvider>
        </TanstackQuery.Provider>
      </StrictMode>,
    )
  }
}

loadSiteData()
  .then(renderApp)
  .catch((error) => {
    console.error('Could not load site data from /data:', error)
    renderApp()
  })
