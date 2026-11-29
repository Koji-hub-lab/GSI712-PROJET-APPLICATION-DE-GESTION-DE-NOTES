# Charte de Contribution et Organisation de l'Équipe - GSI 712

## 1. Cadre Méthodologique (Scrum)
- **Projet :** Application de Gestion des Notes - ESTLC Ambam
- **Modèle de gestion :** Méthodologie Agile / Scrum
- **Rôles :**
  - Product Owner (PO) : Définition des besoins et priorisation du Backlog.
  - Scrum Master (SM) : Facilitateur, gestion des blocages et respect du cadre.
  - Équipe de développement : Conception, développement full-stack et tests.

## 2. Stratégie de Branches (GitFlow)
- `main` : Branche de production stable. Aucun commit direct n'est autorisé.
- `develop` : Branche d'intégration collective des fonctionnalités testées.
- `feature/<nom>` : Branche dédiée à une fonctionnalité spécifique.
- `dev/<prenom>` : Branche de travail individuel avant intégration.

## 3. Définition de Terminé (Definition of Done - DoD)
Une tâche est considérée comme "Done" uniquement si :
- Le code compile sans erreur (Backend Java Spring Boot & Frontend React).
- La fonctionnalité a été testée localement.
- Une Pull Request a été créée et validée vers `develop`.
- Aucun secret ni mot de passe n'est commité en clair.
