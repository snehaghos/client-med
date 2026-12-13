export type AppointmentPayload = {
  name: string
  email: string
  phone: string
  department: string
  date: string
  doctor: string
  message: string
}

export type ContactPayload = {
  name: string
  email: string
  subject: string
  message: string
}

export class FormBackendUnavailableError extends Error {
  constructor() {
    super('No form backend is configured')
    this.name = 'FormBackendUnavailableError'
  }
}

const appointmentEndpoint = import.meta.env.VITE_APPOINTMENT_ENDPOINT as
  | string
  | undefined
const contactEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined

async function postJson(endpoint: string, payload: unknown) {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }
}

export async function submitAppointment(payload: AppointmentPayload) {
  if (!appointmentEndpoint) {
    throw new FormBackendUnavailableError()
  }
  await postJson(appointmentEndpoint, payload)
}

export async function submitContactMessage(payload: ContactPayload) {
  if (!contactEndpoint) {
    throw new FormBackendUnavailableError()
  }
  await postJson(contactEndpoint, payload)
}
