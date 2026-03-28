Prérequis techniques :

Node.js version 20 (LTS)
npm
MongoDB (local ou conteneur Docker)
Docker Desktop (pour la conteneurisation)
Git

//////////////////////////////

Variables d'environnement requises :

Créer un fichier .env à la racine du projet avec les variables suivantes :

NODE_ENV=development
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/jaydee_kanban
JWT_SECRET=une_cle_secrete_tres_longue_32_caracteres_minimum
JWT_EXPIRES_IN=7d
CORS_ORIGIN=\*

//////////////////////////////

Installation et exécution en local :

Cloner le dépôt
git clone "url-du-repo"
cd visiplus

Installer les dépendances
npm install

Créer le fichier .env (voir section variables d'environnement)

Démarrer MongoDB localement
net start MongoDB (Windows)
brew services start mongodb-community (macOS)

Lancer l'application en mode développement
npm run dev

L'application est accessible sur http://localhost:3000
Le endpoint de santé est disponible sur http://localhost:3000/health

//////////////////////////////

Installation et exécution avec Docker :

S'assurer que Docker Desktop est lancé

Lancer l'application et MongoDB avec docker-compose
docker-compose up --build

L'application est accessible sur http://localhost:3000

Pour arrêter les conteneurs
docker-compose down

//////////////////////////////

Commandes de test :

Lancer les tests : npm test
Lancer les tests avec couverture de code : npm run test:coverage

//////////////////////////////

Procédure de mise à jour :

Récupérer les dernières modifications
git pull origin main

Installer les nouvelles dépendances si besoin
npm install

Rebuilder l'image Docker si nécessaire
docker-compose up --build

Vérifier que les tests passent toujours
npm test
