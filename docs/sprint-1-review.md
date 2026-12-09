# Sprint 1 – Sprint Review (09/12/2026)

**Sprint Goal :** le trésorier peut inscrire un adhérent, encaisser sa cotisation et vérifier qu'il est à jour.
**Résultat : atteint.**

## Incrément livré (conforme à la Definition of Done)

| Story | Points | Pull request | Pipeline |
|---|---|---|---|
| #1 US1 – Ajouter un adhérent | 3 | #11 | vert |
| #2 US2 – Lister et rechercher les adhérents | 2 | #12 | vert |
| #3 US3 – Enregistrer le paiement d'une cotisation | 3 | #13 | vert |
| #4 US4 – Consulter le statut de cotisation | 2 | #14 | vert |

**Vélocité du sprint 1 : 10 points** (10 engagés, 10 terminés).

## Démonstration (`npm run demo`)

```
Adhérents (US1, US2) :
  A002  ANDRIA Tiana    0324445566
  A001  RAKOTO Fidy     0341234567
  A003  RAZAFY Hélène   0331112233
Recherche « helene » : RAZAFY Hélène
Refus attendu : Le numéro 0341234567 est déjà enregistré pour un autre adhérent.

Paiements enregistrés (US3) : 2

Statut 2026 (US4) :
  ANDRIA Tiana    À jour
  RAKOTO Fidy     À jour
  RAZAFY Hélène   Non à jour
```

## Retours et mise à jour du Product Backlog

- Pas de partie prenante externe (rattrapage individuel) : la démonstration est consignée ici.
- Sprint 2 : #5 US5 (paiements du mois et total) et #6 US6 (adhérents à relancer), soit 5 points ; sprint plus court que le premier.
- Restent dans le Product Backlog : #7 à #10.
