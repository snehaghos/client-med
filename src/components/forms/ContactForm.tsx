import { useState } from 'react'
import type { FormEvent } from 'react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'
import type { ContactPayload } from '@/lib/form-api'
import {
  FormBackendUnavailableError,
  submitContactMessage,
} from '@/lib/form-api'

const initialValues: ContactPayload = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

type FieldErrors = Partial<Record<keyof ContactPayload, string>>

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(values: ContactPayload): FieldErrors {
  const errors: FieldErrors = {}

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name.'
  }
  if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!values.subject.trim()) {
    errors.subject = 'Please enter a subject.'
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.'
  }

  return errors
}

export function ContactForm() {
  const [values, setValues] = useState<ContactPayload>(initialValues)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [message, setMessage] = useState('')
  const [success, setSuccess] = useState(false)
  const [pending, setPending] = useState(false)

  const update =
    (field: keyof ContactPayload) =>
    (event: { target: { value: string } }) => {
      const value = event.target.value
      setValues((current) => ({ ...current, [field]: value }))
      setErrors((current) => ({ ...current, [field]: undefined }))
      setMessage('')
    }

  const controlClass = (field: keyof ContactPayload) => (errors[field] ? 'is-invalid' : undefined)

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
      await submitContactMessage(values)
      setValues(initialValues)
      setSuccess(true)
    } catch (error) {
      if (error instanceof FormBackendUnavailableError) {
        setMessage(
          'This contact form is not connected to a server in this build. Please email info@sonoscanhospital.com or call 9775992733 / 9775992744.',
        )
      } else {
        setMessage('Your message could not be sent. Please try again.')
      }
    } finally {
      setPending(false)
    }
  }

  return (
    <form className="php-email-form" noValidate onSubmit={handleSubmit}>
      <div className="flex flex-wrap -mx-3">
        <div className="px-3 w-full md:w-1/2">
          <Input
            type="text"
            className={controlClass('name')}
            name="name"
            id="name"
            placeholder="Your Name"
            value={values.name}
            onChange={update('name')}
            aria-invalid={Boolean(errors.name)}
            required
          />
        </div>

        <div className="px-3 w-full md:w-1/2">
          <Input
            type="email"
            className={controlClass('email')}
            name="email"
            id="email"
            placeholder="Your Email"
            value={values.email}
            onChange={update('email')}
            aria-invalid={Boolean(errors.email)}
            required
          />
        </div>

        <div className="px-3 w-full">
          <Input
            type="text"
            className={controlClass('subject')}
            name="subject"
            id="subject"
            placeholder="Subject"
            value={values.subject}
            onChange={update('subject')}
            aria-invalid={Boolean(errors.subject)}
            required
          />
        </div>

        <div className="px-3 w-full">
          <Textarea
            className={controlClass('message')}
            name="message"
            id="message"
            placeholder="Your Message"
            rows={6}
            value={values.message}
            onChange={update('message')}
            aria-invalid={Boolean(errors.message)}
            required
          />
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
            Your message has been sent. Thank you!
          </div>
        </div>

        <div className="px-3 w-full">
          <Button type="submit" variant="ghost" className="btn-submit" disabled={pending}>
            Send Message
          </Button>
        </div>
      </div>
    </form>
  )
}
