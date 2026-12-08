import type { CSSProperties, ComponentType } from 'react'
import { Link } from 'react-router'
import { cn } from '@onix/ui-kit'
import { OnixMark } from './OnixMark'

export interface BrandLogoProps {
  to?: string
  label?: string
  icon?: ComponentType<{ className?: string; style?: CSSProperties }>
  hidden?: boolean
  height: number | string
  className?: string
  'data-part'?: string
}

export function BrandLogo({ to = '/', label = 'Onix — на главную', icon: Icon = OnixMark, hidden = false, height, className, ...rest }: BrandLogoProps) {
  return (
    <div
      data-part={rest['data-part']}
      className={cn('pointer-events-auto flex shrink-0 items-center hover:scale-[1.05]', hidden && 'pointer-events-none opacity-0', className)}
      aria-hidden={hidden || undefined}
      style={{ transitionProperty: 'opacity, translate, scale', transitionDuration: '0.35s, 0.45s, 0.45s', transitionTimingFunction: 'ease, var(--ease-out), var(--ease-out)' }}
    >
      <Link to={to} aria-label={label} tabIndex={hidden ? -1 : undefined} className="flex items-center rounded-[var(--radius-sm)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--nav-focus)]">
        <Icon className="h-full w-auto shrink-0 overflow-visible" style={{ height }} />
      </Link>
    </div>
  )
}
