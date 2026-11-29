# Référentiel et Schéma de Base de Données - Portail ESTLC

## 1. Tables Principales du Système

### Table `utilisateurs`
- `id` (PK, Long, Auto-increment)
- `matricule` (String, Unique) - Identifiant officiel ESTLC
- `nom` (String) & `prenom` (String)
- `email` (String, Unique)
- `mot_de_passe_hash` (String, BCrypt)
- `role` (Enum : ETUDIANT, ENSEIGNANT, GESTIONNAIRE, ADMIN)

### Table `ue` (Unités d'Enseignement)
- `code_ue` (PK, String, ex: GSI712, GSI734)
- `intitule` (String)
- `credits` (Integer)
- `semestre` (Integer, ex: 7)

### Table `notes`
- `id` (PK, Long)
- `etudiant_id` (FK -> utilisateurs)
- `ue_code` (FK -> ue)
- `note_cc` (Double, 0-20)
- `note_examen` (Double, 0-20)
- `session` (Enum : NORMALE, RATTRAPAGE)
- `date_saisie` (Timestamp)
