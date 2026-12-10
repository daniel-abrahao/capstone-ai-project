const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export const DELIVERY_DAYS = 5

export function deliveryDate(from: Date = new Date(), days: number = DELIVERY_DAYS): string {
  const date = new Date(from)
  date.setDate(date.getDate() + days)
  const day = String(date.getDate()).padStart(2, '0')
  return `${WEEKDAYS[date.getDay()]}, ${day} ${MONTHS[date.getMonth()]}`
}
