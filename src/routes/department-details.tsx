import { createFileRoute } from '@tanstack/react-router'
import DepartmentDetailsPage from '@/pages/DepartmentDetailsPage'

type DepartmentSearch = {
  dept?: string
}

export const Route = createFileRoute('/department-details')({
  validateSearch: (search: Record<string, unknown>): DepartmentSearch => ({
    dept: typeof search.dept === 'string' && search.dept.length > 0 ? search.dept : undefined,
  }),
  component: DepartmentDetailsPage,
})
