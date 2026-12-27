import { existsSync } from 'node:fs'
import { join } from 'node:path'

/**
 * True when a file in public exists at build time. Event photos stay out of the
 * public repository until photo consent is confirmed, so pages must read well without them.
 */
export function hasPublicPhoto(src: string): boolean {
  return existsSync(join(process.cwd(), 'public', src))
}
