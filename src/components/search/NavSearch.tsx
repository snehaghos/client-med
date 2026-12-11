import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'

export function NavSearch() {
  const navigate = useNavigate()
  const [value, setValue] = useState('')

  return (
    <>
      <form
        className="nav-search-bar"
        role="search"
        onSubmit={(event) => {
          event.preventDefault()
          void navigate({
            to: '/search',
            search: { q: value.trim() || undefined },
          })
        }}
      >
        <i className="bi bi-search" aria-hidden="true"></i>
        <input
          type="search"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Search Sonoscan Hospital…"
          aria-label="Search the Sonoscan Hospital website"
          autoComplete="off"
        />
        <button type="submit" aria-label="Submit search">
          <i className="bi bi-arrow-right" aria-hidden="true"></i>
        </button>
      </form>

      <button
        type="button"
        className="nav-search-link"
        aria-label="Open search"
        title="Search"
        onClick={() => void navigate({ to: '/search' })}
      >
        <i className="bi bi-search"></i>
        <span className="nav-search-label">Search</span>
      </button>
    </>
  )
}
