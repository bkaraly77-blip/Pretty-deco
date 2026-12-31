# AGENTS.md — Protocole de Gouvernance Pretty Deco

Ce dépôt contient la boutique statique **Pretty Deco** (HTML / CSS / JS Vanilla, zéro dépendance, déployée sur Netlify). Tout agent intervenant sur ce projet doit appliquer strictement les 9 règles permanentes ci-dessous.

## Règles permanentes

1. **Mémoire de session obligatoire** : lire `PROGRESS.md` au début de chaque session avant toute action ou modification.
2. **Périmètre strict** : ne modifier aucun fichier non demandé ; ne supprimer aucun code ni aucun fichier sans accord explicite de l'utilisateur.
3. **Validation avant changement important** : expliquer clairement le plan d'action et attendre la validation de l'utilisateur avant d'implémenter tout changement important.
4. **Modifications chirurgicales** : modifier uniquement la zone ciblée — ne pas réécrire un fichier entier inutilement et ne pas renommer les fonctions, IDs DOM ou variables existantes.
5. **Zéro dépendance non approuvée** : ne pas ajouter de dépendance, bibliothèque ou service externe sans accord ; poser la question à l'utilisateur plutôt que deviner.
6. **Aucun secret dans le code** : ne jamais placer de secret, jeton ou clé privée dans le code ou la documentation (utiliser `.env` / `.env.example` si applicable).
7. **Protection des données de production** : ne jamais toucher aux données de production sans validation préalable de l'utilisateur.
8. **Routine de fin de modification applicative** : après chaque modification applicative, exécuter les vérifications/tests (Chrome headless), mettre à jour `PROGRESS.md`, vérifier `git status` et lister les fichiers modifiés accompagnés de vérifications manuelles courtes.
9. **Règle d'arrêt après 2 échecs** : si un même blocage technique ou test échoue 2 fois de suite, s'arrêter immédiatement et consulter l'utilisateur sans deviner.
