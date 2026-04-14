import type { ReactNode } from 'react'

type BadgeProps = {
  children: ReactNode
  tone?: 'default' | 'accent'
}

export function Badge({ children, tone = 'default' }: BadgeProps) {
  return <span className={tone === 'accent' ? 'badge badge-accent' : 'badge'}>{children}</span>
}
