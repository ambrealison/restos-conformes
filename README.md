# La Carte

Restaurants de Paris, de Neuilly-sur-Seine et de Levallois-Perret où JT peut manger : végétalien strict, plus une liste
d'exclusions personnelles (soja, arachide, avoine, maïs, amande, noisette, pistache, noix, moutarde,
E330, agrumes, banane, ananas, kiwi, prunes, pêche, cerise, avocat, tomate, aubergine, poivron, asperge).
Liste complète : [`data/rules.json`](data/rules.json).

Chaque carte de restaurant est lue plat par plat et chaque plat reçoit un statut :

| Statut | Sens |
|---|---|
| Conforme | Rien d'exclu sur la carte, et la recette habituelle n'en contient pas. |
| À vérifier | Rien d'exclu affiché, mais un élément en cache souvent (vinaigrette, sauce, dessert, lait végétal). |
| Adaptable | Conforme en retirant un seul petit élément accessoire (garniture ou décoration posée dessus, condiment servi à part). Jamais la base, la sauce, la protéine ni un ingrédient du nom. |
| Non conforme | Un aliment exclu fait partie du plat, ou il faudrait retirer plus d'un élément ou un élément important. |

Un restaurant entre dans la liste dès qu'il a un plat principal conforme ou adaptable.
Périmètre : tous les restaurants vegan et végétariens recensés, les restaurants de poké, plus une sélection
de restaurants classiques bien notés qui ont plusieurs plats possibles. Un bowl à composer compte comme
conforme si l'on peut le composer uniquement avec des éléments conformes.

JT et ER peuvent noter chaque restaurant (étoiles, statut, indications). Les avis sont publics ;
l'écriture demande le code personnel de chacun.

## Organisation

```
data/rules.json             règles alimentaires
data/restaurants/*.json     une fiche par restaurant (format : research/BRIEF.md)
research/                   brief des recherches, candidats recensés
scripts/build.mjs           assemble docs/data.json, géocode les adresses (api-adresse.data.gouv.fr)
docs/                       le site statique (GitHub Pages)
supabase/schema.sql         base des avis de JT et ER
```

## Mettre à jour les données

```bash
node scripts/build.mjs
```

Le script vérifie les fiches, géocode les nouvelles adresses, calcule les prix moyens et
le nombre de plats possibles, puis écrit `docs/data.json`.

## Brancher la base des avis (Supabase, gratuit)

1. Créer un projet sur supabase.com (offre gratuite).
2. Ouvrir SQL Editor, coller `supabase/schema.sql`, remplacer les deux codes en bas, exécuter.
3. Dans Project Settings > API, copier l'URL du projet et la clé « publishable » (ou « anon »).
4. Les coller dans `docs/config.js`. Cette clé est publique par conception : l'écriture reste
   protégée par les codes de JT et ER.

Sans configuration, le site marche en mode local (avis gardés sur l'appareil).

## Sources et limites

Fiches établies à partir des cartes publiées en ligne (site du restaurant, TheFork, plateformes de
livraison), des notes Google, TheFork, Tripadvisor et HappyCow visibles à la date indiquée sur chaque
fiche. Une carte ne dit pas tout : en cas de doute, demander au restaurant.

Fond de carte : © OpenStreetMap, OpenMapTiles, OpenFreeMap.
