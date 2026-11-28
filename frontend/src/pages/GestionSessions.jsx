import { useMemo, useState } from 'react'
import { Play, Lock, Plus } from 'lucide-react'
import { SESSIONS_INITIALES, SEMESTRES, UE_S7, NOTES_S7 } from '../data/exemplesSessions'
import { validerUE, ecEligiblesRattrapage, fmt } from '../lib/calculs'
import '../gestion.css'
import '../sessions.css'

const badge = (s) => 'badge ' + (s === 'Ouverte' ? 'ok' : s === 'Planifiée' ? 'warn' : 'off')

export default function GestionSessions() {
  const [sessions, setSessions] = useState(SESSIONS_INITIALES)
  const [form, setForm] = useState({ semestre: 'GSI-S6', type: 'Normale' })
  const [seuilActif, setSeuilActif] = useState(true)
  const SEUIL = 7 // valeur par défaut du cahier des charges (paramétrable)

  // Un rattrapage ne peut s'ouvrir qu'après la clôture de la session normale du même semestre.
  const peutOuvrir = (s) => s.statut === 'Planifiée' &&
    (s.type === 'Normale' || sessions.some((x) => x.semestre === s.semestre && x.type === 'Normale' && x.statut === 'Clôturée'))
  const changer = (id, statut) => setSessions((l) => l.map((s) => (s.id === id ? { ...s, statut } : s)))
  const creer = (e) => {
    e.preventDefault()
    if (sessions.some((s) => s.semestre === form.semestre && s.type === form.type)) return
    setSessions((l) => [...l, { id: Date.now(), ...form, annee: '2026-2027', statut: 'Planifiée', debut: '—', fin: '—' }])
  }
  const doublon = sessions.some((s) => s.semestre === form.semestre && s.type === form.type)

  // Éligibles au rattrapage (§3.4) : EC non validés au sein d'UE non validées.
  const eligibles = useMemo(() => {
    const regles = { seuilValidation: 10, seuilEliminatoire: seuilActif ? SEUIL : null }
    const lignes = []
    for (const et of NOTES_S7) for (const ue of UE_S7) {
      const ecs = ue.ec.map((e, i) => ({ ...e, noteFinale: et[ue.code][i] }))
      const res = validerUE(ecs, regles)
      for (const e of ecEligiblesRattrapage(ecs, regles)) lignes.push({ et, ue, e, res })
    }
    return lignes
  }, [seuilActif])

  return (
    <>
      <header className="page-head"><h1>Sessions d'examen</h1><p>Ouverture et clôture des sessions normale et de rattrapage, par semestre</p></header>

      <section className="box">
        <h2>Nouvelle session</h2>
        <form className="toolbar" onSubmit={creer}>
          <select value={form.semestre} onChange={(e) => setForm({ ...form, semestre: e.target.value })} aria-label="Semestre">
            {SEMESTRES.map((s) => <option key={s}>{s}</option>)}</select>
          <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} aria-label="Type de session">
            <option>Normale</option><option>Rattrapage</option></select>
          <button className="btn small" disabled={doublon}><Plus size={16} />Créer la session</button>
          {doublon && <span className="hint">Cette session existe déjà.</span>}
        </form>
      </section>

      <section className="box">
        <h2>Sessions de l'année 2026-2027</h2>
        <div className="scroll"><table>
          <thead><tr><th>Semestre</th><th>Type</th><th>Période</th><th>Statut</th><th /></tr></thead>
          <tbody>{sessions.map((s) => (
            <tr key={s.id}><td><b>{s.semestre}</b></td><td>{s.type}</td><td>{s.debut} → {s.fin}</td>
              <td><span className={badge(s.statut)}>{s.statut}</span></td>
              <td className="end">
                {s.statut === 'Ouverte'
                  ? <button className="btn small ghost-dark" onClick={() => changer(s.id, 'Clôturée')}><Lock size={16} />Clôturer</button>
                  : s.statut === 'Planifiée'
                    ? <button className="btn small" disabled={!peutOuvrir(s)} onClick={() => changer(s.id, 'Ouverte')}
                        title={peutOuvrir(s) ? '' : 'Clôturez d\'abord la session normale de ce semestre'}><Play size={16} />Ouvrir</button>
                    : <span className="hint">Terminée</span>}
              </td></tr>))}</tbody></table></div>
      </section>

      <section className="box">
        <h2>EC éligibles au rattrapage, semestre GSI-S7</h2>
        <p className="hint">EC non validés (note inférieure à 10) au sein d'une UE non validée après la session normale.</p>
        <label className="check"><input type="checkbox" checked={seuilActif} onChange={(e) => setSeuilActif(e.target.checked)} />
          Seuil éliminatoire actif ({SEUIL}/20) : un EC en dessous bloque la compensation</label>
        {eligibles.length === 0 ? <p className="empty">Aucun EC éligible au rattrapage.</p> : (
          <div className="scroll"><table>
            <thead><tr><th>Étudiant</th><th>UE</th><th>Note UE</th><th>EC</th><th>Note EC</th></tr></thead>
            <tbody>{eligibles.map(({ et, ue, e, res }) => (
              <tr key={et.matricule + e.code}><td><b>{et.matricule}</b><br /><small>{et.nom}</small></td><td>{ue.code}</td>
                <td>{fmt(res.note)}{res.note >= 10 && <small className="warn-txt"> bloquée par le seuil</small>}</td>
                <td>{e.code}<br /><small>{e.nom}</small></td><td>{fmt(e.noteFinale)}</td></tr>))}</tbody></table></div>
        )}
      </section>
    </>
  )
}
