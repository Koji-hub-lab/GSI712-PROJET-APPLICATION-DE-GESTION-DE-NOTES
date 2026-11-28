// Données d'exemple (fictives) pour les écrans Sessions et Journal d'audit. À remplacer par l'API.

export const SESSIONS_INITIALES = [
  { id: 1, semestre: 'GSI-S5', type: 'Normale', annee: '2026-2027', statut: 'Clôturée', debut: '2026-10-05', fin: '2026-11-06' },
  { id: 2, semestre: 'GSI-S7', type: 'Normale', annee: '2026-2027', statut: 'Ouverte', debut: '2026-11-16', fin: '2026-12-18' },
  { id: 3, semestre: 'GSI-S5', type: 'Rattrapage', annee: '2026-2027', statut: 'Planifiée', debut: '2026-11-23', fin: '2026-12-04' },
  { id: 4, semestre: 'GSI-S7', type: 'Rattrapage', annee: '2026-2027', statut: 'Planifiée', debut: '2027-01-11', fin: '2027-01-22' },
]
export const SEMESTRES = ['GSI-S5', 'GSI-S6', 'GSI-S7', 'GSI-S8']

// Semestre 7 : UE, EC (coefficient = crédits) et notes finales d'EC de quelques étudiants.
export const UE_S7 = [
  { code: 'GSI71', nom: "Initiation à l'Entreprenariat 2", ec: [
    { code: 'GSI711', nom: 'Business plan', coefficient: 2 }, { code: 'GSI712', nom: "Constitution d'une équipe projet", coefficient: 2 },
    { code: 'GSI713', nom: "Validation technique d'un projet", coefficient: 2 }, { code: 'GSI714', nom: 'Prototypage du produit ou service', coefficient: 2 }] },
  { code: 'GSI72', nom: 'Calculabilité, complexité algorithmique avancée et génie logiciel', ec: [
    { code: 'GSI721', nom: 'Complexité et structure de données avancée', coefficient: 2 }, { code: 'GSI722', nom: 'Calculabilité', coefficient: 2 },
    { code: 'GSI723', nom: 'Vérification et validation des logiciels', coefficient: 3 }, { code: 'GSI724', nom: 'UML Design Patterns, web sémantique', coefficient: 3 }] },
]
export const NOTES_S7 = [
  { matricule: '23TLC101C', nom: 'Abena Marie', GSI71: [12, 14, 11, 13], GSI72: [11, 12, 9, 10] },
  { matricule: '23TLC108L', nom: 'Biyong Samuel', GSI71: [6, 12, 9, 8], GSI72: [8, 7, 9, 10] },
  { matricule: '23TLC115S', nom: 'Chindjang Aïcha', GSI71: [14, 9, 6, 12], GSI72: [13, 12, 11, 10] },
  { matricule: '23TLC122Z', nom: 'Dongmo Patrick', GSI71: [10, 10, 10, 10], GSI72: [5, 9, 12, 12] },
]

export const JOURNAL = [
  { id: 1, date: '2026-11-22T16:42', utilisateur: 'Nkomo Paul', role: 'Enseignant', action: 'Modification', objet: 'Note', detail: 'GSI721 – 23TLC108L : examen 8 → 10' },
  { id: 2, date: '2026-11-22T16:30', utilisateur: 'Nkomo Paul', role: 'Enseignant', action: 'Création', objet: 'Note', detail: 'GSI721 – 23TLC108L : CC1 = 9' },
  { id: 3, date: '2026-11-22T11:05', utilisateur: 'Mballa Claire', role: 'Enseignant', action: 'Modification', objet: 'Note', detail: 'GSI732 – 23TLC122Z : TP 12 → 14' },
  { id: 4, date: '2026-11-21T09:18', utilisateur: 'Administrateur Test', role: 'Administrateur', action: 'Création', objet: 'Compte', detail: 'Étudiant 24TLC143U créé' },
  { id: 5, date: '2026-11-21T09:12', utilisateur: 'Administrateur Test', role: 'Administrateur', action: 'Modification', objet: 'Session', detail: 'GSI-S7 Normale : statut Planifiée → Ouverte' },
  { id: 6, date: '2026-11-20T15:47', utilisateur: 'Essomba Jean', role: 'Enseignant', action: 'Création', objet: 'Note', detail: 'GSI712 – 23TLC101C : examen = 14' },
  { id: 7, date: '2026-11-20T14:03', utilisateur: 'Administrateur Test', role: 'Administrateur', action: 'Suppression', objet: 'Compte', detail: 'Compte enseignant ENS009 supprimé' },
  { id: 8, date: '2026-11-19T10:21', utilisateur: 'Mballa Claire', role: 'Enseignant', action: 'Modification', objet: 'Note', detail: 'GSI731 – 23TLC115S : CC2 11 → 12' },
  { id: 9, date: '2026-11-18T17:00', utilisateur: 'Administrateur Test', role: 'Administrateur', action: 'Modification', objet: 'Paramètre', detail: 'Seuil éliminatoire : désactivé → 7/20' },
  { id: 10, date: '2026-11-17T08:40', utilisateur: 'Nkomo Paul', role: 'Enseignant', action: 'Création', objet: 'Note', detail: 'GSI722 – 23TLC122Z : CC1 = 9' },
  { id: 11, date: '2026-11-16T09:00', utilisateur: 'Administrateur Test', role: 'Administrateur', action: 'Création', objet: 'Session', detail: 'GSI-S7 Normale ouverte' },
  { id: 12, date: '2026-11-13T12:25', utilisateur: 'Essomba Jean', role: 'Enseignant', action: 'Modification', objet: 'Note', detail: 'GSI714 – 23TLC108L : TP 7 → 8' },
]
