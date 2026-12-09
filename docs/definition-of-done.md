# Definition of Done

Une user story est **terminée** seulement si tous les critères sont vrais :

1. Le code est développé sur une branche `feature/USn-…` et intégré à `main` par une **pull request** qui contient `Closes #n`.
2. Le **pipeline CI est vert** sur la pull request (vérification de la syntaxe + tests automatisés).
3. Chaque **critère d'acceptation** de l'issue est couvert par au moins un **test automatisé**.
4. La pull request a été **relue** avant la fusion (commentaire de revue sur GitHub).
5. L'issue est **fermée**, rattachée au **milestone** du sprint, et sa carte est en **Done** sur le board.
6. Aucune **donnée personnelle réelle** dans le dépôt (données de test fictives).
