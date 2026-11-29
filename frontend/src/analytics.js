import { letterOf } from './api'

export const LETTERS = ['A', 'B', 'C', 'D', 'F']
const mean = (xs) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null)
// Évolution relative en % entre deux valeurs (null si le calcul n’a pas de sens).
export const pct = (cur, prev) => (cur == null || prev == null || prev === 0 ? null : ((cur - prev) / prev) * 100)

// Transforme une liste de notes { totalScore, grade, gradedAt, courseName, subjectName } en indicateurs.
export function summarize(records) {
  const rows = (records || []).filter((r) => typeof r.totalScore === 'number' && !Number.isNaN(r.totalScore))
  const scores = rows.map((r) => r.totalScore)
  const avg = mean(scores)
  const passRate = rows.length ? (scores.filter((s) => s >= 10).length / rows.length) * 100 : null
  const distribution = LETTERS.map((l) => ({ name: l, value: rows.filter((r) => (r.grade || letterOf(r.totalScore)) === l).length }))

  const group = (key) => {
    const m = new Map()
    rows.forEach((r) => { const k = r[key] || '—'; m.set(k, [...(m.get(k) || []), r.totalScore]) })
    return [...m].map(([name, xs]) => ({ name, avg: +mean(xs).toFixed(2), count: xs.length }))
  }

  const months = new Map()
  rows.forEach((r) => {
    const d = r.gradedAt ? new Date(r.gradedAt) : null
    if (!d || Number.isNaN(d.getTime())) return
    const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    months.set(k, [...(months.get(k) || []), r.totalScore])
  })
  const byMonth = [...months].sort(([a], [b]) => (a < b ? -1 : 1)).map(([k, xs]) => ({
    key: k,
    label: new Date(`${k}-01T12:00:00`).toLocaleDateString('fr-FR', { month: 'short', year: '2-digit' }),
    avg: +mean(xs).toFixed(2),
    count: xs.length,
    pass: (xs.filter((s) => s >= 10).length / xs.length) * 100,
  }))
  const last = byMonth[byMonth.length - 1]
  const prev = byMonth[byMonth.length - 2]

  return {
    count: rows.length, avg, passRate, distribution,
    byCourse: group('courseName'), bySubject: group('subjectName'), byMonth,
    delta: { avg: pct(last?.avg, prev?.avg), count: pct(last?.count, prev?.count), pass: last && prev ? last.pass - prev.pass : null },
  }
}
