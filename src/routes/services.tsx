import { createFileRoute } from '@tanstack/react-router'
import { Services } from '@/features/services'

export const Route = createFileRoute('/services')({
  component: RouteComponent,
})

function RouteComponent() {
  return <Services />
}
