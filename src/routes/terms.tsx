import { createFileRoute } from '@tanstack/react-router'
import TermsPage from '@/features/terms'

export const Route = createFileRoute('/terms')({
  component: TermsPage,
})
