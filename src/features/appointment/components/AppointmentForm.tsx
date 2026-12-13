import { useState } from 'react'
import type { FormEvent } from 'react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'
import { doctors, departments } from '@/data/hospital'
import type { AppointmentPayload } from '@/utils/form-api'
import {
  FormBackendUnavailableError,
  submitAppointment,
} from '@/utils/form-api'
import { appointmentSchema } from '@/features/appointment/data/schema'

const initialValues: AppointmentPayload = {
  name: '',
  email: '',
  phone: '',
  department: '',
  date: '',
  doctor: '',
  message: '',
}

type FieldErrors = Partial<Record<keyof AppointmentPayload, string>>

function validate(values: AppointmentPayload): FieldErrors {
  const result = appointmentSchema.safeParse(values)
  if (result.success) return {}

  const errors: FieldErrors = {}
  for (const issue of result.error.issues) {
    const field = issue.path[0] as keyof AppointmentPayload | undefined
    if (field && !errors[field]) errors[field] = issue.message
  }
  return errors
}

export function AppointmentForm() {
  const [values, setValues] = useState<AppointmentPayload>(initialValues)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [message, setMessage] = useState('')
  const [success, setSuccess] = useState(false)
  const [pending, setPending] = useState(false)

  const update =
    (field: keyof AppointmentPayload) =>
    (event: { target: { value: string } }) => {
      const value = event.target.value
      setValues((current) => ({ ...current, [field]: value }))
      setErrors((current) => ({ ...current, [field]: undefined }))
      setMessage('')
    }

  const controlClass = (field: keyof AppointmentPayload) =>
    errors[field] ? 'is-invalid' : undefined

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const result = appointmentSchema.safeParse(values)
    const nextErrors = validate(values)
    setErrors(nextErrors)
    setSuccess(false)

    if (!result.success || Object.keys(nextErrors).length > 0) {
      setMessage('Please correct the highlighted fields and try again.')
      return
    }

    setMessage('')
    setPending(true)
    try {
      await submitAppointment(result.data)
      setValues(initialValues)
      setSuccess(true)
    } catch (error) {
      if (error instanceof FormBackendUnavailableError) {
        setMessage(
          'Online booking is not connected to a server in this build. Please call 9775992733 / 9775992744 to schedule your appointment.',
        )
      } else {
        setMessage('Your appointment could not be submitted. Please try again.')
      }
    } finally {
      setPending(false)
    }
  }

  return (
    <form className="php-email-form" noValidate onSubmit={handleSubmit}>
      <div className="flex flex-wrap -mx-3 gap-y-6">
        <div className="px-3 w-full md:w-1/2">
          <Input
            type="text"
            name="name"
            className={controlClass('name')}
            placeholder="Full Name"
            value={values.name}
            onChange={update('name')}
            aria-invalid={Boolean(errors.name)}
            required
          />
        </div>
        <div className="px-3 w-full md:w-1/2">
          <Input
            type="email"
            name="email"
            className={controlClass('email')}
            placeholder="Email Address"
            value={values.email}
            onChange={update('email')}
            aria-invalid={Boolean(errors.email)}
            required
          />
        </div>
        <div className="px-3 w-full md:w-1/2">
          <Input
            type="tel"
            name="phone"
            className={controlClass('phone')}
            placeholder="Phone Number"
            value={values.phone}
            onChange={update('phone')}
            aria-invalid={Boolean(errors.phone)}
            required
          />
        </div>
        <div className="px-3 w-full md:w-1/2">
          <Select
            name="department"
            className={controlClass('department')}
            value={values.department}
            onChange={update('department')}
            aria-invalid={Boolean(errors.department)}
            required
          >
            <option value="">Select Department</option>
            {departments.map((department) => (
              <option key={department.id} value={department.id}>
                {department.name}
              </option>
            ))}
          </Select>
        </div>
        <div className="px-3 w-full md:w-1/2">
          <Input
            type="date"
            name="date"
            className={controlClass('date')}
            value={values.date}
            onChange={update('date')}
            aria-invalid={Boolean(errors.date)}
            required
          />
        </div>
        <div className="px-3 w-full md:w-1/2">
          <Select
            name="doctor"
            className={controlClass('doctor')}
            value={values.doctor}
            onChange={update('doctor')}
            aria-invalid={Boolean(errors.doctor)}
            required
          >
            <option value="">Select Doctor</option>
            {doctors.map((doctor) => (
              <option key={doctor.id} value={doctor.id}>
                {doctor.name}
              </option>
            ))}
          </Select>
        </div>
        <div className="px-3 w-full">
          <Textarea
            name="message"
            rows={4}
            placeholder="Additional notes or symptoms (optional)"
            value={values.message}
            onChange={update('message')}
          ></Textarea>
        </div>
        <div className="px-3 w-full">
          <div className={cn('loading', pending && 'block!')}>Loading</div>
          {message ? (
            <div className="error-message block!" role="alert">
              {message}
            </div>
          ) : (
            <div className="error-message"></div>
          )}
          <div className={cn('sent-message', success && 'block!')} role="status">
            Your appointment has been scheduled. Thank you!
          </div>
          <Button type="submit" variant="ghost" className="btn-book" disabled={pending}>
            Book Appointment Now
          </Button>
        </div>
      </div>
    </form>
  )
}
