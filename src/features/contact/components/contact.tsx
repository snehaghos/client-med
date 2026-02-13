import React, { useState } from 'react'
import { contactPageData as data } from '@/data/contact/contact.data'

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSubmitted(false), 3000)
  }

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="w-full overflow-x-hidden">
      <section className="bg-linear-to-r from-gray-50 to-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-light text-gray-900 mb-4">{data.header.title}</h1>
          <p className="text-gray-600 text-lg">
            {data.header.description}
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-light text-gray-900 mb-3">{data.contactInfo.address.title}</h3>
                <p className="text-gray-700 text-lg">{data.contactInfo.address.value}</p>
              </div>

              <div>
                <h3 className="text-2xl font-light text-gray-900 mb-3">{data.contactInfo.email.title}</h3>
                {data.contactInfo.email.values.map((email, index) => (
                  <p key={index} className="text-gray-700 text-lg">{email}</p>
                ))}
              </div>

              <div>
                <h3 className="text-2xl font-light text-gray-900 mb-3">{data.contactInfo.hours.title}</h3>
                {data.contactInfo.hours.values.map((hour, index) => (
                  <p key={index} className="text-gray-700 text-lg">{hour}</p>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-8 rounded-lg">
              <h3 className="text-2xl font-light text-gray-900 mb-2">{data.form.title}</h3>
              <p className="text-gray-600 mb-6">{data.form.description}</p>

              {submitted && (
                <div className="mb-6 p-4 bg-green-100 text-green-800 rounded-lg">
                  {data.form.successMessage}
                </div>
              )}

              <form onSubmit={onSubmit} className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">{data.form.labels.name}</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">{data.form.labels.email}</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={onChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">{data.form.labels.message}</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={onChange}
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 resize-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-light hover:bg-blue-700 transition"
                >
                  {data.form.labels.submit}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
