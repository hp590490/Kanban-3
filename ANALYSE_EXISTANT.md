Structure globale du projet :
src / - config/ → databse, env (Zod) et logger (Pino) - controllers / → columns.controller et ofs.controller - middlewares / → auth, error, validate - models / → Column, OF et User - routes/ → auth, columns, ofs et index - app.ts → App Express - main.ts → Point d'entrée - server.ts → démarrage et shutdown
tests / → Vitest + Supertest

///////////////////////////////

Dépendances principales :

express (Framework HTTP)
mongoose (ODM MongoDB)
jsonwebtoken + bcryptjs (authentification JWT + hashage mdp pour sécurité)
zod (validation des données et de l'env)
helmet (sécurité des en-têtes HTTP)
express-rate-limit (limitation des requêtes)
pino (logging structuré)

//////////////////////////////

Vairables d'environnement requises :

MONGODB_URI (URI MongoDB qui est obligatoire)
JWT_SECRET (clé JWT qui est aussi obligatoire)
PORT (port d'écoute du serveur qui est à 3000 par défaut)
NODE_ENV (development/production/test)
CORS_ORIGIN (Origine CORS autorisée qui est pour tout le monde par défaut)

//////////////////////////////

Routes API :

Authentification (login/register) : POST /api/auth/
Colonnes Kanban : GET|POST|PUT|DELETE /api/columns/
Ordres de fabrication : GET|POST|PUT|DELETE /api/ofs/

//////////////////////////////

Modèles principaux :

User (utilisateurs) / Column (colonnes du tableau Kanban) / OF (ordres de fabrication)

//////////////////////////////

Risques identifiés :

- Le CORS_ORIGIN a été mis par défaut à "\*", c'est-à-dire que tout le monde peut communiquer avec notre backend, il faut penser à restreindre avant de passer en prod
- Pas de fichier .env.example, la config n'est donc pas documentée
- helmet et express-rate-limit sont installés dans le package.json mais ne sont pas utilisés dans le projet
