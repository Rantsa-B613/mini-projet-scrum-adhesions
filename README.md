# Mini-projet Scrum : gestion des adhésions d'une association

Mini-projet du module **FNGDP_813 – Forges et ingénierie logicielle** (M1 MSI).

## Vision

Une association enregistre aujourd'hui ses adhérents et ses cotisations sur papier : le trésorier ne sait pas rapidement qui est à jour.
Cette application lui permet d'inscrire les adhérents, d'encaisser les cotisations et de savoir à tout moment qui est à jour et qui relancer.

## Contexte du projet

- Travail **individuel**, réalisé en **rattrapage le 09/12/2026** (je n'avais pas suivi les séances de TP).
- Les sprints sont donc très courts (quelques heures) : le cadre Scrum est respecté, la durée est réduite.
- Données **fictives** uniquement : aucun vrai nom ni numéro de téléphone.

## Scrum dans la forge (GitHub)

| Scrum | Dans ce dépôt |
|---|---|
| Product Backlog | les **issues** étiquetées `user-story` (points et priorité en étiquettes) |
| Sprint + Sprint Goal | un **milestone** par sprint, le Sprint Goal dans sa description |
| Tableau Kanban | le **board** GitHub Projects (Todo → In Progress → In Review → Done) |
| Contrôle avant intégration | une **branche** `feature/USn-…` et une **pull request** par story (`Closes #n`) |
| Definition of Done | [docs/definition-of-done.md](docs/definition-of-done.md), vérifiée en partie par le **pipeline CI** |
| Review et rétrospective | comptes rendus dans [docs/](docs/) |

## Lancer le projet

Node.js 20 ou plus, aucune dépendance à installer.

```bash
npm test        # tests automatisés
npm run demo    # démonstration du parcours trésorier
```
