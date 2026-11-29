import { describe, it, expect } from 'vitest'
import { summarize, pct } from './analytics'

const recs = [
  { totalScore: 12, grade: 'C', gradedAt: '2026-10-05T10:00:00', courseName: 'Systèmes', subjectName: 'SE' },
  { totalScore: 8, grade: 'F', gradedAt: '2026-10-20T10:00:00', courseName: 'Systèmes', subjectName: 'SE' },
  { totalScore: 15, grade: 'B', gradedAt: '2026-11-03T10:00:00', courseName: 'Réseaux', subjectName: 'TCP' },
  { totalScore: 18, grade: 'A', gradedAt: '2026-11-10T10:00:00', courseName: 'Réseaux', subjectName: 'TCP' },
]

describe('pct', () => {
  it('calcule l’évolution relative', () => { expect(pct(11, 10)).toBeCloseTo(10) })
  it('renvoie null sans base de comparaison', () => { expect(pct(5, 0)).toBeNull(); expect(pct(5, null)).toBeNull() })
})

describe('summarize', () => {
  const s = summarize(recs)
  it('calcule la moyenne et le taux de réussite', () => { expect(s.avg).toBeCloseTo(13.25); expect(s.passRate).toBeCloseTo(75) })
  it('répartit les mentions', () => { expect(s.distribution.map((d) => d.value)).toEqual([1, 1, 1, 0, 1]) })
  it('groupe par mois et calcule l’évolution', () => {
    expect(s.byMonth.map((m) => m.avg)).toEqual([10, 16.5])
    expect(s.delta.avg).toBeCloseTo(65)
    expect(s.delta.count).toBeCloseTo(0)
    expect(s.delta.pass).toBeCloseTo(50)
  })
  it('groupe par cours', () => { expect(s.byCourse.find((c) => c.name === 'Réseaux').avg).toBeCloseTo(16.5) })
  it('gère une liste vide', () => { const e = summarize([]); expect(e.count).toBe(0); expect(e.avg).toBeNull() })
})
