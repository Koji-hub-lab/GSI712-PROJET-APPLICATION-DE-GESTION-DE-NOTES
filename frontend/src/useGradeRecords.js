import { useEffect, useState } from 'react'
import api, { unwrap, asList } from './api'

// Récupère les notes de chaque matière de chaque cours (les appels en échec sont ignorés).
async function courseRecords(courses, extra) {
  const out = []
  await Promise.all(courses.map(async (c) => {
    const subs = asList(unwrap(await api.get(`/course/${c.id}/subjects`).catch(() => ({ data: [] }))))
    await Promise.all(subs.map(async (s) => {
      const r = await api.get(`/courses/${c.id}/subjects/${s.id}/grades`, extra).catch(() => null)
      asList(r && unwrap(r)).forEach((g) => out.push({ ...g, courseName: g.courseName || c.name, subjectName: g.subjectName || s.name }))
    }))
  }))
  return out
}

export function useGradeRecords(group, user) {
  const [state, setState] = useState({ records: [], loading: true })
  useEffect(() => {
    let live = true
    ;(async () => {
      try {
        let records = []
        if (group === 'student') {
          records = asList(unwrap(await api.get(`/student/${user.studentId}/grades`)))
        } else if (group === 'teacher') {
          const tp = { params: { teacherId: user.teacherId } }
          records = await courseRecords(asList(unwrap(await api.get('/teacher/courses', tp))), tp)
        } else {
          records = await courseRecords(asList(unwrap(await api.get('/admin/courses'))))
        }
        if (live) setState({ records, loading: false })
      } catch {
        if (live) setState({ records: [], loading: false })
      }
    })()
    return () => { live = false }
  }, [])
  return state
}
