# Brief de recherche : restaurants conformes, Paris, Neuilly-sur-Seine et Levallois-Perret

Date de référence : 4 décembre 2026. Projet : `/Users/user/restos-conformes`.

Le site liste des restaurants de Paris (75001 à 75020) de Neuilly-sur-Seine (92200) et de Levallois-Perret (92300)
où une personne, JT, peut manger. Son régime : **végétalien strict** (aucun produit animal)
**plus** une liste d'exclusions personnelles (fichier `data/rules.json`, résumé ci-dessous).
Traces ignorées. Aucune exception liée à la préparation (un aliment exclu reste exclu, cuit ou cru).

Règles de travail, sans exception :

- **Ne jamais inventer.** Une note, un prix, un plat, une adresse n'entre dans le fichier que si tu l'as lu
  dans une source pendant cette recherche. Sinon : `null`. Mieux vaut un champ vide qu'un chiffre plausible.
- Toujours garder l'URL de la source.
- Vérifier que le restaurant est encore ouvert (pas « définitivement fermé » sur Google, site mort, annonce de fermeture).
- Textes en français, courts, factuels. Jamais de tiret cadratin (« — ») : virgule, deux-points ou parenthèses.
- Outils : WebSearch et WebFetch. Les cartes en image (photos Instagram, Google) ne sont pas lisibles :
  chercher plutôt le site officiel, un PDF, TheFork, Deliveroo, Uber Eats, Just Eat, HappyCow, un article récent.

## Aliments exclus (en plus de tout produit animal)

| Exclu | Où il se cache souvent |
|---|---|
| Produits animaux : viande, poisson, fruits de mer, lait, beurre, crème, fromage, yaourt, ghee, œufs, miel, gélatine, bouillon animal | mayonnaise classique, pâtes fraîches aux œufs, brioche, pâte à choux, meringue, aïoli, panure à l'œuf |
| Soja | tofu, tempeh, edamame, sauce soja, tamari, shoyu, miso, yuba, lait de soja, PST, « haché végétal », marinade de seitan, teriyaki, sauce hoisin |
| Arachide | cacahuète, satay, beurre de cacahuète, huile d'arachide, cuisine thaï et africaine (mafé) |
| Amande, noisette, pistache, noix du noyer | lait d'amande, frangipane, financier, praliné, gianduja, pesto aux noix, romesco, muhammara, granola, crumble, fromages végétaux à l'amande |
| Avoine | lait d'avoine (très courant dans les cafés vegan), flocons, granola, porridge, crumble |
| Maïs | polenta, tortilla et tacos de maïs, nachos, popcorn, semoule de maïs, épi, fécule de maïs (maïzena) dans les sauces |
| Moutarde | vinaigrette, mayonnaise, sauces burger, graines de moutarde (cuisine indienne, sri-lankaise) |
| Acide citrique / E330 | produits industriels (ne le signaler que s'il est écrit) |
| Agrumes : citron, citron vert, orange, pamplemousse, mandarine, clémentine, pomelo, yuzu, bergamote | houmous, sauce tahini, tabboulé, falafel servi avec sauce citron, vinaigrettes, ponzu, cuisine thaï et vietnamienne (citron vert), ceviche, desserts et sorbets |
| Banane (banane plantain comprise : aloko, alloco), ananas, kiwi, prune, pruneau, mirabelle, reine-claude, quetsche, pêche, nectarine, cerise | bowls, smoothies, desserts, brunch, cuisine africaine et antillaise |
| Avocat | guacamole, bowls, toasts |
| Tomate | sauce tomate, concassée, ketchup, pizza rossa, ratatouille, gaspacho, shakshuka, chili, bolognaise, curry et dal souvent à la tomate, harissa parfois |
| Aubergine | baba ganoush, caponata, moussaka, ratatouille |
| Poivron (toutes couleurs, extraits compris) | ratatouille, piperade, romesco, muhammara, fajitas |
| Asperge | |

**Autorisés** (ne pas les signaler) : pois et protéines de pois, pois chiche, lentilles, haricots, fèves, lupin,
haricot mungo et pousses de soja (ce sont des germes de mungo, pas du soja), noix de pécan,
blé et gluten (seitan compris, mais sa marinade contient souvent du soja), noix de cajou (fromages de cajou OK),
noix de coco, châtaigne, sésame et tahini (mais la sauce tahini contient souvent du citron), paprika, piments,
abricot, pomme, poire, fraise, framboise, myrtille, raisin, mangue, melon, pastèque, et tous les légumes non cités.

## Les 4 statuts d'un plat

- `ok` **Conforme** : rien d'exclu sur la carte ET la recette habituelle n'en contient pas. Risque caché faible.
- `check` **À vérifier** : rien d'exclu sur la carte, mais un élément en contient souvent (vinaigrette,
  sauce, dessert, lait végétal non précisé, fromage végétal non précisé, marinade). Dire lequel.
- `adapt` **Adaptable** (règle stricte du 5 décembre 2026) : le plat devient conforme en retirant **un seul
  petit élément accessoire**, sans importance pour le plat. Seuls cas admis : une garniture ou une décoration
  posée dessus (quartier ou zeste de citron, rondelle de tomate dans un burger ou un sandwich, cacahuètes,
  amandes ou pistaches parsemées, graines ou éclats en topping, quelques chips de maïs), ou un condiment servi
  à part (ketchup, sauce en ramequin). Une fois l'élément retiré, le reste doit être conforme.
  Raison : « Sans X » (ex. « Sans le quartier de citron »).
  **Jamais adaptable** :
  - la base (riz, pâtes, pain, pâte à pizza, galette, tortilla, bouillon, purée), la protéine, la sauce du plat
    (cuisinée, qui nappe ou qui assaisonne, vinaigrette d'une salade), un ingrédient cité dans le nom du plat,
    un des légumes principaux, un accompagnement qui est une vraie portion (salade, frites, taboulé, houmous) ;
  - deux éléments ou plus à retirer ;
  - un remplacement (fromage vegan à la place du fromage, sans œuf, version vegan qui n'est pas écrite sur la carte) ;
  Dans ces cas : `no`. Si le retrait est petit mais qu'il reste un élément incertain : `check`,
  raison « Sans X ; Y à vérifier ».
  **Plat à composer** (le client choisit ses éléments dans une liste écrite : bowl à composer, mezzés au choix,
  garnitures au choix) : ce n'est pas un retrait. Évalue la meilleure composition possible avec les choix
  écrits : `ok` si chaque élément choisi est conforme, `check` si l'un d'eux est incertain, `no` sinon.
  Raison (même pour `ok`) : « À composer : riz, mangue, concombre, sésame ».
- `no` **Non conforme** : un aliment exclu fait partie du plat (base, sauce, protéine, légume principal,
  ingrédient du nom), ou il faudrait retirer plus d'un élément ou un élément important, ou le plat contient
  un produit animal.

`reason` : obligatoire sauf pour `ok` (permise pour un plat à composer), 80 caractères maximum (100 pour « À composer : … »), en français. Exemples :
« Tofu (soja) », « Sauce tomate », « Houmous : citron dans la recette », « Vinaigrette souvent citron ou moutarde »,
« Sans le quartier de citron », « Lait végétal non précisé (soja, avoine ou amande ?) », « Poulet ».

Une recette classique compte même si la carte ne détaille pas : un houmous contient du citron (`no`),
un guacamole de l'avocat (`no`), une ratatouille de la tomate (`no`), une bolognaise de la tomate (`no`).

## Format d'un fichier restaurant

Un fichier par restaurant : `data/restaurants/<id>.json`, `id` en minuscules, sans accent, tirets
(ex. `le-potager-de-charlotte-9e`). Ajouter l'arrondissement à la fin de l'id pour éviter les doublons de chaînes.

```json
{
  "id": "le-potager-de-charlotte-9e",
  "name": "Le Potager de Charlotte",
  "type": "vegan",
  "cuisine": ["Bistronomie"],
  "address": "12 rue de la Tour d'Auvergne, 75009 Paris",
  "postcode": "75009",
  "city": "Paris",
  "lat": null,
  "lng": null,
  "summary": "Bistrot vegan de quartier, cuisine du marché. Une partie des plats évite tous les exclus.",
  "tags": ["réservation", "terrasse"],
  "price_level": "€€",
  "ratings": [
    { "platform": "Google", "score": 4.7, "scale": 5, "count": 1520, "url": "https://...", "checked": "2026-12-04" },
    { "platform": "TheFork", "score": 9.3, "scale": 10, "count": 410, "url": "https://www.thefork.fr/...", "checked": "2026-12-04" }
  ],
  "links": {
    "website": "https://...",
    "menu": "https://... (URL exacte de la carte lue)",
    "google_maps": null,
    "thefork": null,
    "tripadvisor": null,
    "happycow": null,
    "instagram": null,
    "reservation": null
  },
  "hours": "Mar-sam, 12h-14h30 et 19h-22h30",
  "menu": {
    "source": "https://...",
    "source_kind": "site officiel",
    "as_of": "2026-12-04",
    "complete": true,
    "sections": [
      {
        "name": "Plats",
        "course": "plat",
        "items": [
          { "name": "Risotto de petit épeautre aux champignons", "description": "crème de cajou, persil", "price": 19, "status": "ok", "reason": null },
          { "name": "Burger maison", "description": "steak de pois chiches maison, oignons, rondelle de tomate", "price": 17, "status": "adapt", "reason": "Sans la rondelle de tomate" }
        ]
      }
    ]
  },
  "verdict": "3 plats principaux conformes ou adaptables. Burger : sans la rondelle de tomate.",
  "researched": "2026-12-04"
}
```

Champs :

- `type` : `vegan` (100 % végétal), `vegetarien` (végétarien avec plats vegan), `classique` (non végétarien).
- `cuisine` : 1 à 3 libellés parmi : Française, Bistronomie, Italienne, Libanaise, Moyen-Orient, Israélienne,
  Grecque, Indienne, Sri-lankaise, Népalaise, Éthiopienne, Africaine, Marocaine, Japonaise, Coréenne, Chinoise,
  Vietnamienne, Thaïlandaise, Asiatique, Poké, Mexicaine, Latino, Américaine, Burgers, Pizza, Crêperie, Brunch,
  Cantine healthy, Street food, Gastronomique, Fusion, Autre.
- `tags` : parmi réservation, terrasse, brunch, midi seulement, à emporter, livraison, sans gluten possible,
  ouvert le dimanche, ouvert le lundi, gastronomique, bon rapport qualité-prix, adapté aux groupes, cadre soigné.
  Ne mettre que ce que tu as vu.
- `price_level` : € (plat < 13 €), €€ (13-20 €), €€€ (20-30 €), €€€€ (> 30 €), d'après les prix des plats.
- `ratings` : Google (/5), TheFork (/10), TripAdvisor (/5), HappyCow (/5), et toute autre plateforme sérieuse.
  Seulement les notes lues (page ou extrait de recherche), avec `count` si visible, sinon `null`.
- `menu.sections[].course` : `entrée`, `plat`, `accompagnement`, `dessert`, `brunch`, `formule`, `autre`.
  Pas de boissons. `price` en euros (nombre) ou `null`. Garder le nom du plat tel qu'écrit.
  Pour un restaurant classique, mettre toute la carte des plats (les plats animaux en `no`, raison courte).
- `menu.source_kind` : site officiel, PDF officiel, TheFork, Deliveroo, Uber Eats, Just Eat, HappyCow, article, autre.
- `menu.complete` : `false` si seule une partie de la carte était lisible.
- Carte introuvable : `"menu": null` et l'expliquer dans `verdict`.
- `lat` / `lng` : laisser `null` (géocodage automatique ensuite), sauf si tu les lis directement.
