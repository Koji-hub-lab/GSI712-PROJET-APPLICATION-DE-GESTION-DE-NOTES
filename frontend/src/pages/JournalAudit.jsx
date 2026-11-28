import { useMemo, useState } from 'react'
import Pagination from '../components/Pagination'
import { JOURNAL } from '../data/exemplesSessions'
import '../gestion.css'
import '../sessions.css'

const PAGE_SIZE = 5
const unique = (k) => [...new Set(JOURNAL.map((j) => j[k]))]
const quand = (d) => new Date(d).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })
const badge = (a) => 'badge ' + (a === 'Création' ? 'ok' : a === 'Modification' ? 'warn' : 'off')

export default function JournalAudit() {
  const [user, setUser] = useState('')
  const [action, setAction] = useState('')
  const [du, setDu] = useState('')
  const [au, setAu] = useState('')
  const [page, setPage] = useState(1)

  const filtres = useMemo(() => JOURNAL.filter((j) =>
    (!user || j.utilisateur === user) && (!action || j.action === action) &&
    (!du || j.date.slice(0, 10) >= du) && (!au || j.date.slice(0, 10) <= au)), [user, action, du, au])
  const lignes = filtres.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  const set = (fn) => (e) => { fn(e.target.value); setPage(1) }
  const reset = () => { setUser(''); setAction(''); setDu(''); setAu(''); setPage(1) }

  return (
    <>
      <header className="page-head"><h1>Journal d'audit</h1><p>{filtres.length} action(s) : qui a fait quoi, et quand</p></header>
      <section className="box">
        <div className="toolbar">
          <select value={user} onChange={set(setUser)} aria-label="Utilisateur"><option value="">Tous les utilisateurs</option>{unique('utilisateur').map((v) => <option key={v}>{v}</option>)}</select>
          <select value={action} onChange={set(setAction)} aria-label="Type d'action"><option value="">Toutes les actions</option>{unique('action').map((v) => <option key={v}>{v}</option>)}</select>
          <label className="date">Du <input type="date" value={du} onChange={set(setDu)} /></label>
          <label className="date">Au <input type="date" value={au} onChange={set(setAu)} /></label>
          <button className="btn small ghost-dark" onClick={reset}>Réinitialiser</button>
        </div>
        {lignes.length === 0 ? <p className="empty">Aucune action ne correspond à ces filtres.</p> : (
          <div className="scroll"><table>
            <thead><tr><th>Date</th><th>Utilisateur</th><th>Action</th><th>Objet</th><th>Détail</th></tr></thead>
            <tbody>{lignes.map((j) => (
              <tr key={j.id}><td>{quand(j.date)}</td><td><b>{j.utilisateur}</b><br /><small>{j.role}</small></td>
                <td><span className={badge(j.action)}>{j.action}</span></td><td>{j.objet}</td><td>{j.detail}</td></tr>))}</tbody></table></div>
        )}
        <Pagination page={page} pageSize={PAGE_SIZE} total={filtres.length} onChange={setPage} />
      </section>
    </>
  )
}
