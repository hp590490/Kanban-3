Objectifs :

Automatisation : déclencher les tests et le build à chaque modification du code
Fiabilité : garantir qu'aucun code non testé n'atteint la production
Qualité : détecter les erreurs le plus tôt possible dans le cycle de développement

//////////////////////////////

Déclencheurs du pipeline :

push sur main → CI complète + déploiement en production
push sur toute branche → CI complète (tests + build)
pull request → CI complète + revue obligatoire
release → build de l'image Docker + publication

//////////////////////////////

Étapes principales :

Installation → npm ci pour installer les dépendances
Tests → npm test pour exécuter les tests d'intégration (Vitest + Supertest)
Build → npm run build pour compiler le TypeScript en JavaScript
Build Docker → construction de l'image de production
Déploiement → mise en production uniquement si toutes les étapes précédentes sont validées

//////////////////////////////

Extrait YAML simplifié :

name: CI/CD
on:
push:
branches: ["*"]
pull_request:
branches: [main]
jobs:
ci:
runs-on: ubuntu-latest
steps: - uses: actions/checkout@v4 - uses: actions/setup-node@v4
with:
node-version: 20 - run: npm ci - run: npm test - run: npm run build - name: Build Docker image
run: docker build -t jaydee-kanban .

//////////////////////////////

Gestion des secrets :

Les variables sensibles (JWT_SECRET, MONGODB_URI) sont stockées dans GitHub Secrets et jamais en clair dans le code
Le fichier .env est exclu du dépôt via .gitignore
Un fichier .env.example documente les variables nécessaires sans exposer les valeurs

//////////////////////////////

Validations avant mise en production :

Tous les tests doivent passer (0 échec)
Le build TypeScript doit réussir sans erreur
L'image Docker doit se construire correctement
La branche main est protégée, tout merge passe obligatoirement par une pull request
