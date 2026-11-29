import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { useGradeRecords } from '../useGradeRecords'
import { summarize } from '../analytics'

const COLORS = { A: '#0b5d3b', B: '#00a651', C: '#e9b824', D: '#f08a24', F: '#c0392b' }
const TITLES = { student: 'Mon évolution', teacher: 'Résultats de mes cours', admin: 'Vue d’ensemble des résultats' }

function Delta({ value, unit }) {
  if (value == null) return <small className="delta flat"><Minus size={14} />Pas encore de comparaison</small>
  const dir = value > 0.05 ? 'up' : value < -0.05 ? 'down' : 'flat'
  const Icon = dir === 'up' ? TrendingUp : dir === 'down' ? TrendingDown : Minus
  return <small className={`delta ${dir}`}><Icon size={14} />{value > 0 ? '+' : ''}{value.toFixed(1)} {unit} vs mois précédent</small>
}

const Kpi = ({ label, value, delta, unit }) => (
  <div className="stat"><span>{label}</span><b>{value}</b><Delta value={delta} unit={unit} /></div>
)

export default function Insights({ group, user }) {
  const { records, loading } = useGradeRecords(group, user)
  const s = summarize(records)
  const title = TITLES[group]
  if (loading) return <section className="box"><h2>{title}</h2><p className="empty">Chargement des statistiques…</p></section>
  if (!s.count) return <section className="box"><h2>{title}</h2><p className="empty">Pas encore de notes à analyser. Les graphiques apparaîtront dès les premières notes saisies.</p></section>

  const bars = group === 'student' ? s.bySubject : s.byCourse
  const pie = s.distribution.filter((d) => d.value > 0)
  return (
    <>
      <h2 className="section-title">{title}</h2>
      <section className="stats">
        <Kpi label="Moyenne générale" value={`${s.avg.toFixed(2)} / 20`} delta={s.delta.avg} unit="%" />
        <Kpi label="Taux de réussite (≥ 10)" value={`${s.passRate.toFixed(0)} %`} delta={s.delta.pass} unit="pts" />
        <Kpi label="Notes enregistrées" value={s.count} delta={s.delta.count} unit="%" />
      </section>
      <section className="charts">
        <div className="box">
          <h2>Évolution de la moyenne</h2>
          {s.byMonth.length ? (
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={s.byMonth}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e3ebe6" />
                <XAxis dataKey="label" /><YAxis domain={[0, 20]} />
                <Tooltip formatter={(v) => [`${v} / 20`, 'Moyenne']} />
                <Line type="monotone" dataKey="avg" stroke="#0b5d3b" strokeWidth={3} dot={{ r: 5, fill: '#e9b824', stroke: '#0b5d3b' }} />
              </LineChart>
            </ResponsiveContainer>
          ) : <p className="empty">Les dates de notation ne sont pas disponibles.</p>}
        </div>
        <div className="box">
          <h2>{group === 'student' ? 'Moyenne par matière' : 'Moyenne par cours'}</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={bars}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e3ebe6" />
              <XAxis dataKey="name" /><YAxis domain={[0, 20]} />
              <Tooltip formatter={(v) => [`${v} / 20`, 'Moyenne']} />
              <Bar dataKey="avg" fill="#00a651" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="box">
          <h2>Répartition des mentions</h2>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={pie} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={2}>
                {pie.map((d) => <Cell key={d.name} fill={COLORS[d.name]} />)}
              </Pie>
              <Tooltip formatter={(v, n) => [`${v} note(s)`, `Mention ${n}`]} /><Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </section>
    </>
  )
}
