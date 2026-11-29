# Journal des Versions (Changelog) - Portail ESTLC

Toutes les modifications notables apportées à ce projet sont documentées dans ce fichier.

## [v1.0.0-RC] - Version Candidat de Fin de Semestre 7

### Ajouts (Added)
- **Authentification :** Gestion de la connexion sécurisée avec tokens JWT (`AuthController.java`).
- **Gestion des Notes :** Module de saisie, consultation et calcul automatique des moyennes pondérées.
- **Frontend :** Interface moderne développée avec React et Vite (Pages Gestion, Profil, Audit).
- **Référentiel :** Intégration des données JSON de test pour l'ESTLC Ambam.

### Organisation & Qualité
- Mise en place du modèle de collaboration GitFlow.
- Création de la charte de contribution Scrum (`CONTRIBUTING.md`).
- Sécurisation des environnements avec templates `.env.example`.
