import { useState } from 'react'
import { Check } from 'lucide-react'
import { SEMESTRE_EN_COURS, UE_SEMESTRE, DETTES } from '../data/exemplesProfil'
import '../gestion.css'
import '../profil.css'

const tousLesEC = UE_SEMESTRE.flatMap((u) => u.ec)

export default function InscriptionCours() {
  // Par défaut, tous les EC du semestre et les EC en dette sont sélectionnés.
  const [choix, setChoix] = useState(new Set([...tousLesEC.map((e) => e.code), ...DETTES.map((d) => d.code)]))
  const [valide, setValide] = useState(false)
  const bascule = (code) => setChoix((s) => { const n = new Set(s)
    if (n.has(code)) n.delete(code)
    else n.add(code)
    return n })
  const creditsSem = tousLesEC.filter((e) => choix.has(e.code)).reduce((s, e) => s + e.credits, 0)
  const creditsDette = DETTES.filter((d) => choix.has(d.code)).reduce((s, d) => s + d.credits, 0)
  const manque = SEMESTRE_EN_COURS.creditsRequis - creditsSem

  const ligne = (e, badge) => (
    <tr key={e.code}>
      <td><input type="checkbox" checked={choix.has(e.code)} disabled={valide} onChange={() => bascule(e.code)} aria-label={`Inscription à ${e.code}`} /></td>
      <td><b>{e.code}</b></td><td>{e.nom}</td><td>{e.credits}</td><td>{badge}</td>
    </tr>)

  return (
    <>
      <header className="page-head"><h1>Inscription aux cours</h1><p>{SEMESTRE_EN_COURS.libelle} : choisissez les EC auxquels vous vous inscrivez.</p></header>

      <section className="box resume-insc">
        <div><span>EC du semestre</span><b className={manque > 0 ? 'bad' : ''}>{creditsSem} / {SEMESTRE_EN_COURS.creditsRequis} crédits</b></div>
        <div><span>EC en dette</span><b>{creditsDette} crédit(s)</b></div>
        <div><span>Total</span><b>{creditsSem + creditsDette} crédits</b></div>
      </section>
      {manque > 0 && !valide && <p className="alert warn" role="status">Il manque {manque} crédit(s) pour valider le semestre : tous les EC du semestre sont normalement obligatoires.</p>}
      {valide && <p className="alert ok" role="status"><Check size={16} /> Inscription validée : {choix.size} EC, {creditsSem + creditsDette} crédits.</p>}

      <section className="box">
        <div className="scroll"><table>
          <thead><tr><th /><th>Code</th><th>Intitulé</th><th>Crédits</th><th>Type</th></tr></thead>
          <tbody>
            {UE_SEMESTRE.map((u) => [
              <tr className="ue-row" key={u.code}><td colSpan={5}>UE {u.code} : {u.nom}</td></tr>,
              ...u.ec.map((e) => ligne(e, <span className="badge ok">Cursus normal</span>)),
            ])}
            <tr className="ue-row"><td colSpan={5}>EC en dette à repasser</td></tr>
            {DETTES.map((d) => ligne(d, <span className="badge warn">Dette ({d.origine})</span>))}
          </tbody></table></div>
        <div className="actions">
          {valide
            ? <button className="btn small ghost-dark" onClick={() => setValide(false)}>Modifier mon inscription</button>
            : <button className="btn small" onClick={() => setValide(true)} disabled={choix.size === 0}>Valider mon inscription</button>}
          <span className="hint">Mode d'inscription (automatique ou validée par l'administration) à confirmer avec l'établissement.</span>
        </div>
      </section>
    </>
  )
}
