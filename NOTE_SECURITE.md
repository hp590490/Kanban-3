Risques techniques identifiés :

Accès non autorisé aux routes protégées
Sans auth JWT valide, un utilisateur non connecté pourrait accéder aux données sensibles de l'application (colonnes, ordres de fabrication). Ce risque est couvert par le middleware authenticate qui vérifie le token Bearer à chaque requête protégée et retourne un 401 si le token est absent ou invalide.

Abus d'API
Sans limitation du nombre de requêtes, un attaquant peut envoyer un grand nombre de requêtes en peu de temps afin de saturer le serveur. express-rate-limit est installé dans le projet et peut être activé pour limiter ce risque.

//////////////////////////////

Mesure de sécurité implémentée :

Middleware activé : helmet
Fichier modifié : src/app.ts

helmet est un middleware Express qui sécurise automatiquement les en-têtes HTTP de l'application.

helmet a été placé en premier middleware dans app.ts pour s'assurer que les en-têtes de sécurité sont appliqués à toutes les réponses, avant même le traitement des routes.

//////////////////////////////

Vérification :

Une route protégée comme GET /api/columns sans token retourne bien un 401 Unauthorized, ce qui confirme que le middleware d'authentification fonctionne correctement. Le test a été réalisé manuellement dans POSTMAN.

//////////////////////////////

Limites et améliorations possibles :

Activer express-rate-limit pour limiter les requêtes par IP
Restreindre CORS_ORIGIN à l'URL du front-end en production (actuellement à \* par défaut)
Ajouter un fichier .env.example pour documenter les variables d'environnement
Mettre en place HTTPS en production via un reverse proxy (nginx par ex)
