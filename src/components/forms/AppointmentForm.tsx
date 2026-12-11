import { useState } from 'react'
import type { FormEvent } from 'react'

import type { AppointmentPayload } from '@/lib/form-api'
import {
  FormBackendUnavailableError,
  submitAppointment,
} from '@/lib/form-api'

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

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(values: AppointmentPayload): FieldErrors {
  const errors: FieldErrors = {}

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.'
  }
  if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (values.phone.replace(/\D/g, '').length < 7) {
    errors.phone = 'Please enter a valid phone number.'
  }
  if (!values.department) {
    errors.department = 'Please choose a department.'
  }
  if (!values.date) {
    errors.date = 'Please choose an appointment date.'
  } else {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    if (new Date(`${values.date}T00:00:00`) < today) {
      errors.date = 'Please choose today or a future date.'
    }
  }
  if (!values.doctor) {
    errors.doctor = 'Please choose a doctor.'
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

  const controlClass = (field: keyof AppointmentPayload, base: string) =>
    errors[field] ? `${base} is-invalid` : base

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    setSuccess(false)

    if (Object.keys(nextErrors).length > 0) {
      setMessage('Please correct the highlighted fields and try again.')
      return
    }

    setMessage('')
    setPending(true)
    try {
      await submitAppointment(values)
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
      <div className="row gy-4">
        <div className="col-md-6">
          <input
            type="text"
            name="name"
            className={controlClass('name', 'form-control')}
            placeholder="Full Name"
            value={values.name}
            onChange={update('name')}
            aria-invalid={Boolean(errors.name)}
            required
          />
        </div>
        <div className="col-md-6">
          <input
            type="email"
            name="email"
            className={controlClass('email', 'form-control')}
            placeholder="Email Address"
            value={values.email}
            onChange={update('email')}
            aria-invalid={Boolean(errors.email)}
            required
          />
        </div>
        <div className="col-md-6">
          <input
            type="tel"
            name="phone"
            className={controlClass('phone', 'form-control')}
            placeholder="Phone Number"
            value={values.phone}
            onChange={update('phone')}
            aria-invalid={Boolean(errors.phone)}
            required
          />
        </div>
        <div className="col-md-6">
          <select
            name="department"
            className={controlClass('department', 'form-select')}
            value={values.department}
            onChange={update('department')}
            aria-invalid={Boolean(errors.department)}
            required
          >
            <option value="">Select Department</option>
            <option value="general-medicine">General Medicine</option>
            <option value="critical-care">Critical Care &amp; ICU</option>
            <option value="orthopaedic">Orthopaedic &amp; Trauma Care</option>
            <option value="ent">ENT Surgery</option>
            <option value="neurosurgery">Neurosurgery</option>
            <option value="dialysis">Dialysis Care</option>
          </select>
        </div>
        <div className="col-md-6">
          <input
            type="date"
            name="date"
            className={controlClass('date', 'form-control')}
            value={values.date}
            onChange={update('date')}
            aria-invalid={Boolean(errors.date)}
            required
          />
        </div>
        <div className="col-md-6">
          <select
            name="doctor"
            className={controlClass('doctor', 'form-select')}
            value={values.doctor}
            onChange={update('doctor')}
            aria-invalid={Boolean(errors.doctor)}
            required
          >
            <option value="">Select Doctor</option>
            <option value="ujjwal-kumar-biswas">Ujjwal Kumar Biswas</option>
            <option value="sanjay-saha">Sanjay Saha</option>
            <option value="sushovan-banerjee">Sushovan Banerjee</option>
            <option value="subhodeep-mondal">Subhodeep Mondal</option>
            <option value="kurshid-pervej">Kurshid Pervej</option>
            <option value="dhruba-jyoti-satiar">Dhruba Jyoti Satiar</option>
            <option value="bapilal-bala">Bapilal Bala</option>
            <option value="pijush-kanti-mandal">Pijush Kanti Mandal</option>
            <option value="arun-kumar-saha">Arun Kumar Saha</option>
            <option value="priyanka-ghosh">Priyanka Ghosh</option>
            <option value="debanjan-sinha">Debanjan Sinha</option>
            <option value="koushik-mukherjee">Koushik Mukherjee</option>
          </select>
        </div>
        <div className="col-12">
          <textarea
            name="message"
            className="form-control"
            rows={4}
            placeholder="Additional notes or symptoms (optional)"
            value={values.message}
            onChange={update('message')}
          ></textarea>
        </div>
        <div className="col-12">
          <div className={pending ? 'loading d-block' : 'loading'}>Loading</div>
          {message ? (
            <div className="error-message d-block" role="alert">
              {message}
            </div>
          ) : (
            <div className="error-message"></div>
          )}
          <div className={success ? 'sent-message d-block' : 'sent-message'} role="status">
            Your appointment has been scheduled. Thank you!
          </div>
          <button type="submit" className="btn-book" disabled={pending}>
            Book Appointment Now
          </button>
        </div>
      </div>
    </form>
  )
}
