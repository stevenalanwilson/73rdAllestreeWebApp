export interface OrderEmailDetails {
  /** Address the order is sent to */
  orderEmail: string
  /** Full item name, e.g. "Beavers Jumper" */
  itemName: string
  /** Chosen size. Left for the customer to fill in when null. */
  size: string | null
  /** Display price, e.g. "£12" */
  price?: string
}

/**
 * Builds a mailto: link holding a ready-written order. The customer's own email
 * app opens it, so no customer details ever pass through the website.
 */
export function buildOrderEmail({ orderEmail, itemName, size, price }: OrderEmailDetails): string {
  const subject = size
    ? `Uniform order: ${itemName}, size ${size}`
    : `Uniform order: ${itemName}`

  const body = [
    'Hello,',
    '',
    'I would like to order:',
    '',
    `Item: ${itemName}`,
    `Size: ${size ?? ''}`,
    'Quantity: 1',
    ...(price ? [`Price: ${price}`] : []),
    '',
    'Please can you confirm if this is available?',
    '',
    'My name: ',
    '',
    'Thank you',
  ].join('\r\n')

  return `mailto:${orderEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
