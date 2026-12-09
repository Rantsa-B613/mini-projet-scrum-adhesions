# Sprint 2 – Sprint Review et rétrospective (09/12/2026)

**Sprint Goal :** le trésorier suit la caisse du mois et sait quels adhérents relancer.
**Résultat : atteint.**

| Élément | Points | Pull request | Fusionnée par |
|---|---|---|---|
| #16 Action de rétro du sprint 1 : modèle de PR avec la checklist de la DoD | – | #17 | Rantsa-B613 |
| #5 US5 – Paiements du mois et total encaissé | 3 | #18 | Rantsa-B613 (après revue) |
| #6 US6 – Adhérents à relancer | 2 | #19 | Rantsa-B613 (après mise à jour de la branche) |

**Vélocité du sprint 2 : 5 points** (sprint volontairement court). 14 tests automatisés, tous verts.

## Rétrospective

- **Action du sprint 1 appliquée :** les PR #18 et #19 contiennent la checklist de la Definition of Done, cochée 6/6.
- **Blocage rencontré :** après la fusion de #18, la branche de #19 n'était plus à jour avec `main` (protection « strict ») : fusion impossible. Résolu avec **Update branch** (commit « Merge branch 'main' into feature/US6-adherents-a-relancer »), pipeline relancé et vert, puis fusion.
- **Écart à la DoD :** la PR #19 a été fusionnée **sans commentaire de revue**, alors que la case « relue » était cochée. Une checklist cochée ne prouve pas la revue.
- **Action pour le sprint 3 :** ne cocher « relue » qu'avec un lien vers le commentaire de revue ; faire relire par une autre personne dès que possible.
