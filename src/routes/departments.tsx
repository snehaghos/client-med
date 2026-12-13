import { createFileRoute } from '@tanstack/react-router'
import DepartmentsPage from '@/features/departments'

export const Route = createFileRoute('/departments')({
  component: DepartmentsPage,
})
