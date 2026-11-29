# Portail académique ESTLC

Application de gestion de notes pour l'École Supérieure de Transport, de Logistique et de Commerce (UEb – Ambam).
Trois espaces : étudiant, enseignant, administration.

## Structure
- `backend/` : API Spring Boot 4 (Java 17), base MariaDB/MySQL, authentification JWT
- `frontend/` : interface React (Vite) aux couleurs de l'ESTLC

## Lancer le projet
Prérequis : Java 17, Node.js 18+, MariaDB ou MySQL avec une base `student_db`.

Backend (http://localhost:8080) :
    cd backend
    DB_USER=sms DB_PASSWORD=votre_mot_de_passe ./mvnw spring-boot:run

Frontend (http://localhost:5173) :
    cd frontend
    npm install
    npm run dev

## Premier compte
Aucun compte n'est créé automatiquement. Démarrer le backend avec un jeton, puis créer le super admin une seule fois :

    BOOTSTRAP_TOKEN=un-secret-long ./mvnw spring-boot:run
    curl -X POST http://localhost:8080/auth/bootstrap -H "Content-Type: application/json" -H "X-Bootstrap-Token: un-secret-long" -d '{"email":"admin@estlc.cm","password":"mot-de-passe-solide"}'

Sans BOOTSTRAP_TOKEN, cette route est désactivée.

## Crédits
Le backend est basé sur le dépôt https://github.com/TheIbrahim-System/Student-Management-System (aucune licence déclarée par l'auteur). Le frontend a été réalisé pour ce projet.

## Équipe
Projet GSI712 – [noms des membres]
