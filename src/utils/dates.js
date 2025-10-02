export const fechaStr = (date = new Date()) => date.toISOString().slice(0,10);

export function obtenerDiaAnterior(isoDateStr){
    const d = new Date(isoDateStr)
    d.setDate(d.getDate() - 1)
    return d.toISOString().slice(0,10)
}

export function calcStreak(historyDates = []) {
  const set = new Set(historyDates) 
  let streak = 0
  let day = fechaStr()
  while (set.has(day)) {
    streak++
    day = obtenerDiaAnterior(day)
  }
  return streak
}

export function contarUltimosNDias(historyDates = [], n = 7) {
  const set = new Set(historyDates)
  let count = 0
  const today = new Date()
  for (let i = 0; i < n; i++) {
    const d = new Date(today)
    d.setDate(today.getDate() - i)
    const s = d.toISOString().slice(0,10)
    if (set.has(s)) count++
  }
  return count
}