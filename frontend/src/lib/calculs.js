// Formules de calcul du cahier des charges (§3), sous forme de fonctions pures.
// Sert de référence pour vérifier le moteur de calcul du backend.

export const ROUND = (x) => Math.round(x * 100) / 100 // arrondi à 2 décimales (règle à valider avec l'école)
const EVALUATIONS = ['cc1', 'cc2', 'cc3', 'tp', 'examen']

// §3.1 Note finale de l'EC = Σ (note de l'évaluation × pondération). Pondérations en fractions (0,10 = 10 %).
// Renvoie null tant qu'une note pondérée est manquante.
export function noteEC(notes, poids) {
  let total = 0
  for (const k of EVALUATIONS) {
    const p = poids[k] ?? 0
    if (p === 0) continue
    if (notes[k] == null) return null
    total += notes[k] * p
  }
  return ROUND(total)
}

// §3.1 La somme des pondérations d'un EC doit valoir 100 %.
export const poidsValides = (poids) => Math.abs(EVALUATIONS.reduce((s, k) => s + (poids[k] ?? 0), 0) - 1) < 1e-9

// §3.2 Note finale de l'UE = moyenne des notes finales des EC, pondérée par leur coefficient.
// ecs : [{ noteFinale, coefficient }]
export function noteUE(ecs) {
  if (ecs.length === 0 || ecs.some((e) => e.noteFinale == null)) return null
  const somme = ecs.reduce((s, e) => s + e.noteFinale * e.coefficient, 0)
  return ROUND(somme / ecs.reduce((s, e) => s + e.coefficient, 0))
}

// §3.2 UE validée si note >= 10 (compensation intra-UE). Si un seuil éliminatoire est actif, un EC en dessous
// de ce seuil empêche la compensation. seuilEliminatoire = null désactive la règle.
export function validerUE(ecs, { seuilValidation = 10, seuilEliminatoire = null } = {}) {
  const note = noteUE(ecs)
  if (note == null) return { note: null, statut: 'INCOMPLETE', bloquants: [] }
  const bloquants = seuilEliminatoire == null ? [] : ecs.filter((e) => e.noteFinale < seuilEliminatoire)
  return { note, statut: note >= seuilValidation && bloquants.length === 0 ? 'VALIDEE' : 'NON_VALIDEE', bloquants }
}

// §3.3 Un semestre est validé lorsque toutes ses UE sont validées.
export const semestreValide = (resultatsUE) => resultatsUE.length > 0 && resultatsUE.every((r) => r.statut === 'VALIDEE')

// §3.4 Éligibles au rattrapage : les EC non validés (< 10) au sein d'une UE non validée.
export function ecEligiblesRattrapage(ecs, regles = {}) {
  const seuil = regles.seuilValidation ?? 10
  return validerUE(ecs, regles).statut === 'NON_VALIDEE' ? ecs.filter((e) => e.noteFinale < seuil) : []
}

export const fmt = (n) => (n == null ? '—' : n.toFixed(2).replace('.', ','))
