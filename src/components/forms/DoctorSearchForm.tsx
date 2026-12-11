import { useNavigate } from '@tanstack/react-router'
import type { FormEvent } from 'react'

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
          <input
            type="text"
            className="form-control"
            name="doctor_name"
            placeholder="Enter doctor name"
            aria-label="Doctor name"
          />
        </div>
        <div className="select-wrapper">
          <i className="bi bi-heart-pulse"></i>
          <select className="form-select" name="specialty" aria-label="Specialty">
            <option value="">All Specialties</option>
            <option value="general-medicine">General Medicine</option>
            <option value="critical-care">Critical Care &amp; ICU</option>
            <option value="orthopaedic">Orthopaedic &amp; Trauma</option>
            <option value="ent">ENT Surgery</option>
            <option value="neurosurgery">Neurosurgery</option>
            <option value="dialysis">Dialysis Care</option>
          </select>
        </div>
        <button type="submit" className="search-btn">
          <i className="bi bi-search"></i>
          Find Doctors
        </button>
      </div>
    </form>
  )
}
