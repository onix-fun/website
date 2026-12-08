import { Header } from '@onix/ui-kit'
import { navItems } from '../model/nav-items'
import { BrandLogo } from '@/shared/brand/BrandLogo'

export interface AppHeaderProps {
  onCollapseChange?: (collapsed: boolean) => void
  onMenuChange?: (open: boolean) => void
  className?: string
}

export function AppHeader({ onCollapseChange, onMenuChange, className }: AppHeaderProps) {
  return (
    <Header
      items={navItems}
      className={className}
      onCollapseChange={onCollapseChange}
      onMenuChange={onMenuChange}
      brand={({ hidden, logoHeight }) => <BrandLogo hidden={hidden} height={logoHeight} />}
    />
  )
}
