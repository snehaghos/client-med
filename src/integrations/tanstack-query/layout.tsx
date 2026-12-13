import type { ReactNode } from 'react'

import { Provider } from './root-provider'

export function TanStackQueryLayout({ children }: { children: ReactNode }) {
  return <Provider>{children}</Provider>
}
