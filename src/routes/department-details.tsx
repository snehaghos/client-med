import { createFileRoute } from '@tanstack/react-router'
import DepartmentDetailsPage from '@/pages/DepartmentDetailsPage'

export const Route = createFileRoute('/department-details')({
  component: DepartmentDetailsPage,
})
