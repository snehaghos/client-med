import { createFileRoute } from '@tanstack/react-router'

import type { SearchCategory } from '@/features/search/data/search'
import SearchPage from '@/features/search'
import { searchCategories } from '@/features/search/data/search'

type SearchParams = {
  q?: string
  category?: SearchCategory
}

export const Route = createFileRoute('/search')({
  validateSearch: (search: Record<string, unknown>): SearchParams => {
    const rawCategory = typeof search.category === 'string' ? search.category : undefined
    const category = searchCategories.includes(rawCategory as SearchCategory)
      ? (rawCategory as SearchCategory)
      : undefined

    return {
      q: typeof search.q === 'string' && search.q.length > 0 ? search.q : undefined,
      category,
    }
  },
  component: SearchPage,
})
