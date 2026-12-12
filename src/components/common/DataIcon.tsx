import { Bone, Brain, type LucideIcon } from 'lucide-react'

const lucideIcons: Record<string, LucideIcon> = {
  bone: Bone,
  brain: Brain,
}

type DataIconProps = {
  name: string
  size?: number
  className?: string
}

/**
 * Renders an icon from the data files.
 * Lucide icons are used where named in data; other values render as icon-font classes.
 */
export default function DataIcon({ name, size = 24, className }: DataIconProps) {
  const Icon = lucideIcons[name]

  if (Icon) {
    return <Icon size={size} strokeWidth={1.8} className={className} aria-hidden="true" />
  }

  return <i className={name} aria-hidden="true"></i>
}
