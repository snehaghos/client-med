import { Outlet, useRouterState } from '@tanstack/react-router'

import { usePageEffects, useTemplateBehavior } from '@/core/hooks/use-template-effects'
import { Footer } from '@/layouts/components/Footer'
import { Header } from '@/layouts/components/Header'
import { ScrollTop } from '@/layouts/components/ScrollTop'

/**
 * Guest-facing site layout: header, page outlet, footer and scroll-to-top.
 * Matches the reference `layouts/GuestLayout.tsx` role.
 */
export function SiteLayout() {
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  useTemplateBehavior()
  usePageEffects(pathname)

  return (
    <>
      <Header />
      <Outlet />
      <Footer />
      <ScrollTop />
    </>
  )
}
