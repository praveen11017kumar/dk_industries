const euro = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })
export const money = (n: number) => (n === 0 ? 'Free' : euro.format(n))

export function longDate(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}
export function dayMonth(iso: string) {
  const d = new Date(`${iso}T12:00:00`)
  return { day: d.toLocaleDateString('en-GB', { day: '2-digit' }), month: d.toLocaleDateString('en-GB', { month: 'short' }), weekday: d.toLocaleDateString('en-GB', { weekday: 'long' }) }
}
