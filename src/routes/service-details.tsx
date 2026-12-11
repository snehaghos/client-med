import { createFileRoute } from '@tanstack/react-router'
import ServiceDetailsPage from '@/pages/ServiceDetailsPage'

type ServiceSearch = {
  service?: string
}

export const Route = createFileRoute('/service-details')({
  validateSearch: (search: Record<string, unknown>): ServiceSearch => ({
    service: typeof search.service === 'string' && search.service.length > 0 ? search.service : undefined,
  }),
  component: ServiceDetailsPage,
})
