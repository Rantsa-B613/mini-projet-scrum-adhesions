# Sprint 1 – Rétrospective (09/12/2026)

## Ce qui a bien marché

- Une branche et une pull request par story, avec `Closes #n` : chaque issue s'est fermée toute seule à la fusion.
- Un test automatisé par critère d'acceptation : 10 tests, tous verts.
- La protection de `main` a fonctionné : la première tentative de fusion de la PR #13 a été **refusée** parce que le pipeline n'était pas encore terminé ; la fusion n'a été faite qu'une fois le pipeline vert.

## Ce qui n'a pas bien marché

- La **Definition of Done n'apparaît pas dans les pull requests** : pour vérifier une PR, il faut rouvrir `docs/definition-of-done.md` et cocher de tête. Rien ne montre dans la PR que les 6 critères ont été vérifiés.
- **Relecture** (critère 4 de la DoD) : en travail individuel, l'auteur et le relecteur sont la même personne. Le critère n'est respecté qu'en partie.
- La tentative de fusion de la PR #13 avant la fin du pipeline : fusionner trop vite, sans regarder l'état du pipeline.

## Action d'amélioration pour le sprint 2

**Ajouter un modèle de pull request (`.github/pull_request_template.md`) contenant la checklist de la Definition of Done**, à cocher dans chaque PR avant la fusion.

Preuve attendue au sprint 2 : les PR de #5 et #6 contiennent la checklist cochée.
