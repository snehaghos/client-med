import { z } from 'zod'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.'),
  email: z.string().trim().regex(emailPattern, 'Please enter a valid email address.'),
  subject: z.string().trim().min(1, 'Please enter a subject.'),
  message: z.string().trim().min(10, 'Please enter a message of at least 10 characters.'),
})

export type ContactFormValues = z.infer<typeof contactSchema>
