# Consigne : lire les cartes d'un lot de restaurants

Tu reçois un lot (fichier JSON dans `research/batches/`). Pour chaque restaurant du lot, tu produis
une fiche `data/restaurants/<id>.json` au format du brief, avec l'`id` EXACT donné dans le lot.

1. Lis d'abord en entier `/Users/user/restos-conformes/research/BRIEF.md` : exclusions, 4 statuts, format.
2. Pour chaque restaurant :
   - Trouve la carte actuelle des plats (pas les boissons). Ordre de préférence : site officiel (`website`,
     `menu_hint`), PDF officiel, TheFork, Deliveroo, Uber Eats, Just Eat, puis un article récent.
   - Mets TOUTE la carte des plats, plat par plat, avec le prix et le statut (`ok`, `check`, `adapt`, `no`)
     et une raison courte. Pour un classique, les plats animaux en `no` (« Poulet », « Fromage »…).
   - Notes : réutilise la note Google écrite dans `open_check` (lue le 04/12/2026) avec
     `"url"` = la page Google Maps ou la source citée, `"checked": "2026-12-04"`. Ajoute TheFork,
     Tripadvisor, HappyCow si tu les lis (page ou extrait de recherche). Jamais de note estimée.
   - Liens : site, carte, TheFork, Tripadvisor, HappyCow, Instagram, réservation, quand tu les as vus.
   - `summary` (1 ou 2 phrases factuelles), `verdict` (combien de plats principaux possibles, quoi demander),
     `price_level`, `tags`, `hours` si visibles.
3. Après chaque fiche, lance `node /Users/user/restos-conformes/scripts/check.mjs <fichier>` et corrige
   jusqu'à obtenir ✓. Ne lance PAS `build.mjs`.

Cas particuliers :

- Restaurant fermé définitivement : pas de fiche, signale-le dans ton rapport.
- Carte introuvable ou seulement en image : fiche quand même, `"menu": null`, et `verdict` qui le dit.
- Chaîne (`chain` renseigné, plusieurs adresses dans ton lot) : lis la carte une fois, écris une fiche par
  adresse (même carte, adresse, id et note Google propres à chaque adresse si tu les as).
- Boulangerie, pâtisserie ou café sans plat salé : fiche quand même, avec ce qui est servi (le site les masquera
  s'il n'y a aucun plat principal possible).
- Le type (`vegan`, `vegetarien`, `classique`) du lot est une hypothèse : corrige-le si la carte montre autre chose.

Budget de recherche (important) : les recherches web sont limitées à 200 pour TOUS les agents ensemble.
Utilise d'abord WebFetch sur les URL connues (site, `menu_hint`, `sources`, fiches spinach.guide,
TheFork, Deliveroo, Uber Eats). Au plus 12 WebSearch pour tout ton lot. Le navigateur intégré est
permis pour une fiche Google Maps ou une carte en ligne : ouvre ton propre onglet, refuse les cookies
non essentiels, ne te connecte à rien, ferme l'onglet à la fin. Ne contourne jamais un CAPTCHA.
Si WebSearch est refusé (quota épuisé), continue sans : WebFetch sur les URL du lot (site officiel,
`menu_hint`, `sources`, `happycow`), puis le navigateur intégré pour une fiche Google Maps ou TheFork.
Ne touche jamais aux réglages de Claude Code pour relever une limite.

Rapport final (court, en français) : pour chaque id, nombre de plats principaux `ok` + `adapt`,
source de la carte, et les problèmes (fermé, carte introuvable, type corrigé, doute).
