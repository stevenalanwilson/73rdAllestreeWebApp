import type { SectionSlug } from '@73rd/tokens'

export interface UniformItem {
  name: string
  section: SectionSlug
  sizes: readonly string[]
  /** Shown as written, e.g. '£12'. Leave out to show "Price on request". */
  price?: string
}

const SIZES = ['S', 'M', 'L'] as const

/**
 * Everything that changes in the uniform shop lives here: where orders go, the
 * stock notice, and what is on sale. Edit, commit and deploy to update the page.
 *
 * There is no stock count. Leaders confirm availability when they reply.
 */
export const UNIFORM_SHOP = {
  /** Address that order emails are sent to */
  orderEmail: 'GSL@73DerbyScouts.org.uk',

  stockNotice: {
    title: 'Stock is limited.',
    detail:
      'Email us to order and we’ll let you know if we have your size. Please don’t pay until we’ve confirmed.',
  },

  items: [
    { section: 'squirrels', name: 'Jumper',     sizes: SIZES },
    { section: 'squirrels', name: 'Polo Shirt', sizes: SIZES },
    { section: 'beavers',   name: 'Jumper',     sizes: SIZES },
    { section: 'beavers',   name: 'Polo Shirt', sizes: SIZES },
    { section: 'cubs',      name: 'Jumper',     sizes: SIZES },
    { section: 'cubs',      name: 'Polo Shirt', sizes: SIZES },
    { section: 'scouts',    name: 'Jumper',     sizes: SIZES },
    { section: 'scouts',    name: 'Polo Shirt', sizes: SIZES },
  ] as UniformItem[],
} as const
