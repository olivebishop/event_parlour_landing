/**
 * Which seasonal accent the site shows on a given date (local time of the
 * visitor, so only call this in the browser; see AGENTS.md on error #418).
 */

export type Season = "valentine" | "easter" | "eid" | "halloween" | "christmas"

const DAY = 86_400_000

/** Easter Sunday (Gregorian), via the Anonymous Gregorian algorithm. */
export function easterSunday(year: number): Date {
  const a = year % 19
  const b = Math.floor(year / 100)
  const c = year % 100
  const d = Math.floor(b / 4)
  const e = b % 4
  const f = Math.floor((b + 8) / 25)
  const g = Math.floor((b - f + 1) / 3)
  const h = (19 * a + b - d - g + 15) % 30
  const i = Math.floor(c / 4)
  const k = c % 4
  const l = (32 + 2 * e + 2 * i - h - k) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const month = Math.floor((h + l - 7 * m + 114) / 31) // 3 = March, 4 = April
  const day = ((h + l - 7 * m + 114) % 31) + 1
  return new Date(year, month - 1, day)
}

/**
 * Expected Eid al-Fitr and Eid al-Adha dates (month is 1-based). Both follow
 * the moon sighting, so the real day can move by one; the window around each
 * absorbs that. Check and extend this list once a year.
 */
const EID_DATES: [number, number, number][] = [
  [2027, 3, 10],
  [2027, 5, 17],
  [2028, 2, 27],
  [2028, 5, 5],
  [2029, 2, 15],
  [2029, 4, 24],
  [2030, 2, 5],
  [2030, 4, 14],
]

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

function within(day: Date, center: Date, before: number, after: number) {
  const diff = Math.round((startOfDay(day).getTime() - center.getTime()) / DAY)
  return diff >= -before && diff <= after
}

export function seasonOn(date: Date): Season | null {
  const year = date.getFullYear()
  const month = date.getMonth()
  const day = date.getDate()

  // Eid: three days before to two days after.
  if (EID_DATES.some(([y, m, d]) => within(date, new Date(y, m - 1, d), 3, 2))) return "eid"
  // Easter: Palm Sunday to Easter Monday.
  if (within(date, easterSunday(year), 7, 1)) return "easter"
  if (month === 1 && day <= 14) return "valentine"
  if (month === 9) return "halloween"
  if (month === 11) return "christmas"
  return null
}
