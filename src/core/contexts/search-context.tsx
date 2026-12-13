import { createContext, useContext, useState, type ReactNode } from 'react'

type SearchContextValue = {
  query: string
  setQuery: (query: string) => void
}

const SearchContext = createContext<SearchContextValue | null>(null)

export function SearchProvider({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState('')

  return <SearchContext.Provider value={{ query, setQuery }}>{children}</SearchContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSearch() {
  const context = useContext(SearchContext)

  if (!context) {
    throw new Error('useSearch must be used within <SearchProvider>')
  }

  return context
}
