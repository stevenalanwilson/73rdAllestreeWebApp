import { SECTIONS } from '@73rd/tokens'
import { FLAGS } from '@/lib/flags'

/** Footer links, the same on every page */
export const FOOTER_LINKS = [
  ...SECTIONS.filter((section) => FLAGS.sections[section.slug]).map((section) => ({
    label: section.name,
    href: `/${section.slug}`,
  })),
  { label: 'About',     href: '/about' },
  ...(FLAGS.pages.fundraising ? [{ label: 'Fundraising', href: '/fundraising' }] : []),
  { label: 'Contact',   href: '/contact' },
  { label: 'Component library', href: '/components' },
]
