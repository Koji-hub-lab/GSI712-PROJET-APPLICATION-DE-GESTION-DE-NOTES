# Guide de contribution

## Branches
- `main` : version stable, mise à jour en fin de sprint.
- `develop` : intégration continue du travail.
- `feature/<sujet>`, `fix/<sujet>`, `docs/<sujet>`, `chore/<sujet>`, `test/<sujet>` : une branche par sujet, créée depuis `develop`.

## Messages de commit
Format `type(portée): description`, au présent, en français.
Types : `feat` (fonctionnalité), `fix` (correction), `docs`, `test`, `chore` (outillage), `ci`.
Exemple : `fix(auth): refuser la connexion d'un e-mail inconnu`.

## Déroulement d'un travail
1. Créer ou choisir une issue (user story) dans le product backlog.
2. Créer la branche depuis `develop` à jour.
3. Faire des commits courts, un par idée.
4. Vérifier : le backend compile (`cd backend && ./mvnw -DskipTests compile`) et les tests du frontend passent (`cd frontend && npm test`).
5. Ouvrir une pull request vers `develop` avec le modèle fourni, et mentionner l'issue (`Closes #n`).
6. Faire relire par un autre membre, puis fusionner.

## Definition of Done
- Le code est relu et approuvé par au moins un autre membre.
- Le scénario de test correspondant est exécuté et réussi.
- Le commit ne contient ni secret (mot de passe, clé, jeton) ni fichier généré (`target/`, `node_modules/`, journaux).
- Le README est mis à jour si l’installation change.
- Le travail est fusionné dans `develop`.

## Secrets
Les mots de passe et clés se passent par variables d’environnement, jamais dans le dépôt.
