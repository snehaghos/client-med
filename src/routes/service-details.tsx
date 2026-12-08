import { createFileRoute } from '@tanstack/react-router'
import ServiceDetailsPage from '@/pages/ServiceDetailsPage'

export const Route = createFileRoute('/service-details')({
  component: ServiceDetailsPage,
})
