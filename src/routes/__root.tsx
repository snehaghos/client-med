import { createRootRoute } from '@tanstack/react-router'

import { SiteLayout } from '@/layouts/SiteLayout'

export const Route = createRootRoute({
  component: SiteLayout,
})
