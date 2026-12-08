import { createFileRoute } from '@tanstack/react-router'
import AppointmentPage from '@/pages/AppointmentPage'

export const Route = createFileRoute('/appointment')({
  component: AppointmentPage,
})
