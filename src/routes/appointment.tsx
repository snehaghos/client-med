import { createFileRoute } from '@tanstack/react-router'
import AppointmentPage from '@/features/appointment'

export const Route = createFileRoute('/appointment')({
  component: AppointmentPage,
})
