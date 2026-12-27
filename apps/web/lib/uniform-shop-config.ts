import type { SectionSlug } from '@73rd/tokens'
import type { UniformSize } from '@73rd/ui'

export interface UniformItem {
  name: string
  section: SectionSlug
  sizes: readonly UniformSize[]
  /** Shown as written, e.g. '£12'. Leave out to show "Price on request". */
  price?: string
  /**
   * Photo path, e.g. '/images/uniform/beavers-jumper.jpg' for a file in
   * public/images/uniform. Leave out to show "Photo coming soon".
   */
  photo?: string
}

/**
 * Add `fits` to show who a size fits, e.g. { label: 'S', fits: 'Ages 5–6' }.
 * Take it from the garment label. Leave it out until it is known.
 */
const SIZES: readonly UniformSize[] = [{ label: 'S' }, { label: 'M' }, { label: 'L' }]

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
    /** Traffic light colour: 'green', 'amber' or 'red' */
    status: 'amber',
    title: 'Stock is limited',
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
