import { useNavigate } from '@tanstack/react-router'
import type { FormEvent } from 'react'

import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { departments } from '@/data/hospital'

export function DoctorSearchForm() {
  const navigate = useNavigate()

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    void navigate({ to: '/doctors' })
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <div className="search-input-group">
        <div className="input-wrapper">
          <i className="bi bi-person"></i>
          <Input
            type="text"
            name="doctor_name"
            placeholder="Enter doctor name"
            aria-label="Doctor name"
          />
        </div>
        <div className="select-wrapper">
          <i className="bi bi-heart-pulse"></i>
          <Select name="specialty" aria-label="Specialty">
            <option value="">All Specialties</option>
            {departments.map((department) => (
              <option key={department.id} value={department.id}>
                {department.name}
              </option>
            ))}
          </Select>
        </div>
        <button type="submit" className="search-btn">
          <i className="bi bi-search"></i>
          Find Doctors
        </button>
      </div>
    </form>
  )
}
