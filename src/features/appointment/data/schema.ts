import { z } from 'zod'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const appointmentSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name.'),
  email: z.string().trim().regex(emailPattern, 'Please enter a valid email address.'),
  phone: z
    .string()
    .refine((value) => value.replace(/\D/g, '').length >= 7, 'Please enter a valid phone number.'),
  department: z.string().min(1, 'Please choose a department.'),
  date: z
    .string()
    .min(1, 'Please choose an appointment date.')
    .refine((value) => {
      const chosen = new Date(`${value}T00:00:00`)
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      return chosen >= today
    }, 'Please choose today or a future date.'),
  doctor: z.string().min(1, 'Please choose a doctor.'),
  message: z.string(),
})

export type AppointmentFormValues = z.infer<typeof appointmentSchema>
