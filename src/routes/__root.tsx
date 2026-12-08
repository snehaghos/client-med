import { Outlet, createRootRoute, useRouterState } from '@tanstack/react-router'

import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { ScrollTop } from '@/components/layout/ScrollTop'
import { usePageEffects, useTemplateBehavior } from '@/hooks/useTemplateEffects'

function RootLayout() {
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

export const Route = createRootRoute({
  component: RootLayout,
})
