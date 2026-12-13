type Period = { start: Date; end: Date | null }

const periods: Period[] = [
  { start: new Date(2022, 8, 7), end: new Date(2024, 5, 21) },
  { start: new Date(2024, 9, 14), end: new Date(2025, 1, 11) },
  { start: new Date(2025, 3, 29), end: null },
]

const today = () => {
  const now = new Date()
  return new Date(now.getFullYear(), now.getMonth(), now.getDate())
}

const addMonths = (date: Date, months: number) => {
  const result = new Date(date.getFullYear(), date.getMonth(), 1)
  const targetMonth = result.getMonth() + months
  result.setMonth(targetMonth)
  const lastDay = new Date(result.getFullYear(), result.getMonth() + 1, 0).getDate()
  result.setDate(Math.min(date.getDate(), lastDay))
  return result
}

const daysBetween = (start: Date, end: Date) =>
  Math.round((Date.UTC(end.getFullYear(), end.getMonth(), end.getDate()) -
    Date.UTC(start.getFullYear(), start.getMonth(), start.getDate())) / 86400000)

const calendarDuration = (start: Date, end: Date) => {
  let cursor = new Date(start)
  let years = 0
  let months = 0
  while (addMonths(cursor, 12) <= end) { cursor = addMonths(cursor, 12); years += 1 }
  while (addMonths(cursor, 1) <= end) { cursor = addMonths(cursor, 1); months += 1 }
  return { years, months, days: daysBetween(cursor, end) }
}

const format = ({ years, months, days }: { years: number; months: number; days: number }) => {
  const parts = [
    years ? `${years} ${years === 1 ? 'year' : 'years'}` : '',
    months ? `${months} ${months === 1 ? 'month' : 'months'}` : '',
    days ? `${days} ${days === 1 ? 'day' : 'days'}` : '',
  ].filter(Boolean)
  return parts.length ? parts.join(', ') : 'Less than a day'
}

export type RoleKey = 'tcs' | 'wpp' | 'quadra'

export function getRoleDuration(role: RoleKey) {
  const period = periods[{ tcs: 2, wpp: 1, quadra: 0 }[role]]
  return format(calendarDuration(period.start, period.end ?? today()))
}

export function getTotalExperience() {
  const end = today()
  const totalDays = periods.reduce((total, period) => {
    return total + Math.max(0, daysBetween(period.start, period.end ?? end))
  }, 0)
  let cursor = new Date(periods[0].start)
  let remaining = totalDays
  let years = 0
  let months = 0
  while (daysBetween(cursor, addMonths(cursor, 12)) <= remaining) {
    const next = addMonths(cursor, 12)
    const span = daysBetween(cursor, next)
    if (span <= 0) break
    remaining -= span; cursor = next; years += 1
  }
  while (daysBetween(cursor, addMonths(cursor, 1)) <= remaining) {
    const next = addMonths(cursor, 1)
    const span = daysBetween(cursor, next)
    if (span <= 0) break
    remaining -= span; cursor = next; months += 1
  }
  return format({ years, months, days: remaining })
}
