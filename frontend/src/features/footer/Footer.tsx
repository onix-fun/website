import { Link } from 'react-router'
import { Footer as UiFooter, SITE_CONTACT_URL } from '@onix/ui-kit'
import { BrandLogo } from '@/shared/brand/BrandLogo'

const links = [
  { to: '/about', label: 'О нас' },
  { to: '/services', label: 'Услуги' },
  { to: '/catalog', label: 'Прототипы и мерч' },
  { to: '/digital', label: 'Цифровые продукты' },
]

const legalLinks = [
  { to: '/privacy', label: 'Политика конфиденциальности' },
  { to: '/personal-data', label: 'Согласие на обработку данных' },
  { to: '/cookies', label: 'Политика cookie' },
]

export function Footer() {
  return (
    <UiFooter
      brand={<BrandLogo data-part="logo" height="var(--footer-logo-height)" />}
      description={<>Open-source системы<br />и прототипы</>}
      menuSections={[
        {
          ariaLabel: 'Навигация в подвале',
          links: links.map((l) => ({ label: l.label, href: l.to })),
        },
      ]}
      infoLinks={legalLinks.map((l) => ({ label: l.label, href: l.to }))}
      action={{ label: 'Написать в Telegram', href: SITE_CONTACT_URL }}
      copyright="ONIX · Цифровые продукты и светильники"
      secondary={<a href={SITE_CONTACT_URL} target="_blank" rel="noreferrer noopener" style={{ color: 'var(--onix-hero-text-primary)', textDecoration: 'none' }}>@doc_up</a>}
      renderLink={(link) => <Link to={link.href} style={{ color: 'var(--onix-hero-text-primary)', textDecoration: 'none' }}>{link.label}</Link>}
    />
  )
}
