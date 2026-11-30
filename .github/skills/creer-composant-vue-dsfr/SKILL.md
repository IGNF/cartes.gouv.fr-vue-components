---
name: creer-composant-vue-dsfr
description: 'Créer ou enrichir un composant Vue de la bibliothèque cartes.gouv.fr avec TypeScript, les classes DSFR, des stories et des tests. À utiliser pour tout nouveau composant DOM ou toute évolution de composant Vue et de sa documentation Storybook.'
argument-hint: 'Décrire le composant, son API et les interactions attendues'
---

# Créer un composant Vue DSFR

Appliquer ce processus pour créer un composant de la bibliothèque ou faire évoluer un composant existant. Adapter les étapes au besoin sans modifier les composants sans rapport avec la demande.

## 1. Préparer

1. Examiner les composants et stories similaires, les composables, les styles partagés et les scripts disponibles dans le projet. Réutiliser les solutions existantes plutôt que les dupliquer.
2. Identifier le besoin, l'API publique (props, événements, slots et `v-model` si pertinent), les états, les interactions et les contraintes d'accessibilité. Demander une précision uniquement si une ambiguïté bloque l'implémentation.
3. Vérifier les composants de `@gouvminint/vue-dsfr` et les classes disponibles dans `@gouvfr/dsfr` pour la version utilisée par le projet. Privilégier leur réutilisation et leur balisage recommandé plutôt que recréer un composant ou son style.

## 2. Implémenter

1. Créer les nouveaux composants Vue avec `<script setup lang="ts">`. Typer explicitement leur API publique, notamment les props et événements ; définir des valeurs par défaut adaptées. Pour un composant existant en JavaScript, éviter une migration hors sujet et signaler si elle serait utile.
2. Utiliser au maximum les classes DSFR pertinentes pour la structure, les espacements, la typographie, les composants et les états. N'ajouter des styles spécifiques que si nécessaire, sans recopier ou contredire le DSFR ; justifier les écarts dans le bilan.
3. Employer du HTML sémantique et les comportements natifs appropriés. Prévoir noms accessibles, navigation au clavier, focus, états désactivés et attributs ARIA lorsque nécessaires ; tester les interactions pertinentes. Ne pas ajouter d'ARIA redondant ou trompeur.
4. Concevoir une API réutilisable et cohérente avec la bibliothèque : flux de données Vue, événements explicites, slots utiles et absence de mutation des props. Éviter les dépendances et options inutiles, nettoyer écouteurs et ressources au démontage, et tenir compte du responsive et des thèmes DSFR.
5. Repérer la logique générique et les styles généralisables. Suggérer au développeur de placer la logique réutilisable dans `src/composables/` lorsqu'un composable Vue est adapté, et les styles partagés dans `src/assets/` ; pour une fonction pure sans besoin de réactivité, proposer plutôt un utilitaire. Ne pas extraire prématurément une logique ou un style propre au composant.
6. Si le composant fait partie de l'API publique, mettre à jour les exports et l'enregistrement du plugin dans `src/index.js`, ainsi que la documentation pertinente. Préserver la compatibilité des API existantes et signaler toute rupture nécessaire.

## 3. Documenter et vérifier

1. Ajouter ou mettre à jour les stories dans `stories/`, en respectant les conventions existantes. Couvrir le cas nominal et les variantes ou états pertinents : valeurs initiales, désactivation, erreurs, slots et interactions selon le composant.
2. Ajouter ou adapter des tests de story `play` avec `storybook/test` pour les comportements, événements et interactions clavier pertinents. Utiliser des requêtes accessibles et vérifier les résultats observables, pas les détails internes.
3. Exécuter les vérifications adaptées : `npm run lint`, `npm run test-storybook`, `npm run build` et, si les stories ou leur configuration changent, `npm run build-storybook`. Signaler les échecs préexistants, les vérifications impossibles et leurs causes ; ne pas prétendre qu'un contrôle non exécuté a réussi.
4. Dans le bilan, résumer le composant, les stories et tests, les éventuels écarts DSFR, et les suggestions de mutualisation dans les composables ou les assets. Mentionner les points non vérifiés et les limites éventuelles.