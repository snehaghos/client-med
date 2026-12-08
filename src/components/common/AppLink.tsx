import { Link } from '@tanstack/react-router'
import type { AnchorHTMLAttributes, ReactNode } from 'react'

export type RoutePath =
  | '/'
  | '/about'
  | '/departments'
  | '/services'
  | '/doctors'
  | '/department-details'
  | '/service-details'
  | '/appointment'
  | '/testimonials'
  | '/faq'
  | '/gallery'
  | '/terms'
  | '/privacy'
  | '/contact'
  | '/404'

type AppLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  to: RoutePath
  children: ReactNode
}

export function AppLink({ to, children, ...rest }: AppLinkProps) {
  return (
    <Link to={to} {...rest}>
      {children}
    </Link>
  )
}
