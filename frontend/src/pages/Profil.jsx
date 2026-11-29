import { useState } from 'react'
import { Lock, Save, KeyRound, Check } from 'lucide-react'
import { roleGroup } from '../api'
import { PROFILS } from '../data/exemplesProfil'
import '../gestion.css'
import '../profil.css'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
// Contrôles des coordonnées. Le téléphone camerounais compte 9 chiffres.
function verifier(valeurs) {
  const e = {}
  if (!EMAIL.test(valeurs.email || '')) e.email = 'Adresse e-mail invalide.'
  if ('telephone' in valeurs && !/^\d{9}$/.test((valeurs.telephone || '').replace(/\s/g, ''))) e.telephone = 'Le téléphone doit comporter 9 chiffres.'
  return e
}

export default function Profil({ groupe }) {
  const g = groupe || (roleGroup(localStorage.getItem('role')) === 'teacher' ? 'teacher' : 'student')
  const profil = PROFILS[g]
  const [valeurs, setValeurs] = useState(profil.valeurs)
  const [enregistre, setEnregistre] = useState(profil.valeurs)
  const [erreurs, setErreurs] = useState({})
  const [okCoord, setOkCoord] = useState(false)
  const modifie = JSON.stringify(valeurs) !== JSON.stringify(enregistre)

  const [mdp, setMdp] = useState({ ancien: '', nouveau: '', confirmation: '' })
  const [errMdp, setErrMdp] = useState({})
  const [okMdp, setOkMdp] = useState(false)
  const [visible, setVisible] = useState(false)

  const sauver = (ev) => {
    ev.preventDefault(); setOkCoord(false)
    const e = verifier(valeurs); setErreurs(e)
    if (Object.keys(e).length) return
    // TODO API : PUT /profil avec { valeurs }
    setEnregistre(valeurs); setOkCoord(true)
  }
  const changerMdp = (ev) => {
    ev.preventDefault(); setOkMdp(false)
    const e = {}
    if (!mdp.ancien) e.ancien = 'Saisissez votre mot de passe actuel.'
    if (mdp.nouveau.length < 8) e.nouveau = 'Au moins 8 caractères.'
    else if (mdp.nouveau === mdp.ancien) e.nouveau = "Le nouveau mot de passe doit être différent de l'ancien."
    if (mdp.confirmation !== mdp.nouveau) e.confirmation = 'La confirmation ne correspond pas.'
    setErrMdp(e)
    if (Object.keys(e).length) return
    // TODO API : POST /profil/mot-de-passe
    setMdp({ ancien: '', nouveau: '', confirmation: '' }); setOkMdp(true)
  }

  return (
    <>
      <header className="page-head"><h1>{profil.titre}</h1><p>Consultez vos informations et modifiez vos coordonnées.</p></header>
      <div className="profil-grid">
        <section className="box">
          <h2>Identité</h2>
          <p className="hint"><Lock size={14} /> Ces informations ne sont pas modifiables. Pour une correction, contactez l'administration.</p>
          {profil.identite.map(([label, v]) => (
            <div className="fm" key={label}><label>{label}</label><input value={v} readOnly /></div>))}
        </section>

        <section className="box">
          <h2>Mes coordonnées</h2>
          <form onSubmit={sauver} noValidate>
            {profil.modifiables.map(({ cle, label, type }) => (
              <div className="fm" key={cle}>
                <label htmlFor={cle}>{label}</label>
                <input id={cle} type={type} value={valeurs[cle]} aria-invalid={!!erreurs[cle]}
                  onChange={(e) => { setValeurs({ ...valeurs, [cle]: e.target.value }); setOkCoord(false) }} />
                {erreurs[cle] && <span className="msg-err" role="alert">{erreurs[cle]}</span>}
              </div>))}
            {okCoord && <p className="alert ok" role="status"><Check size={16} /> Vos coordonnées ont été enregistrées.</p>}
            <button className="btn small" disabled={!modifie}><Save size={16} />Enregistrer</button>
          </form>
        </section>

        <section className="box profil-large">
          <h2>Changer mon mot de passe</h2>
          <form onSubmit={changerMdp} noValidate className="mdp-form">
            {[['ancien', 'Mot de passe actuel', 'current-password'], ['nouveau', 'Nouveau mot de passe', 'new-password'], ['confirmation', 'Confirmer le nouveau mot de passe', 'new-password']].map(([k, label, ac]) => (
              <div className="fm" key={k}>
                <label htmlFor={'mdp-' + k}>{label}</label>
                <input id={'mdp-' + k} type={visible ? 'text' : 'password'} autoComplete={ac} value={mdp[k]} aria-invalid={!!errMdp[k]}
                  onChange={(e) => { setMdp({ ...mdp, [k]: e.target.value }); setOkMdp(false) }} />
                {errMdp[k] && <span className="msg-err" role="alert">{errMdp[k]}</span>}
              </div>))}
            <label className="check"><input type="checkbox" checked={visible} onChange={(e) => setVisible(e.target.checked)} />Afficher les mots de passe</label>
            {okMdp && <p className="alert ok" role="status"><Check size={16} /> Votre mot de passe a été modifié.</p>}
            <button className="btn small"><KeyRound size={16} />Modifier le mot de passe</button>
          </form>
        </section>
      </div>
    </>
  )
}
