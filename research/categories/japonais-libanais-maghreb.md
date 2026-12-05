# Bilan catégories : japonais, libanais et Moyen-Orient, maghrébins

Date : 5 décembre 2026. Méthode : sondage d'abord (consigne `AGENT_CATEGORIE.md`, variante « catégories classiques
très nombreuses »). Règle d'arrêt : si moins d'un lieu lu sur dix a un plat principal `ok` ou `adapt` (ou un plat à
composer conforme), arrêt après 15 lieux lus ; sinon, recensement.

**Résultat : 12 fiches comptées (10 écrites ici, 2 laissées par le premier agent), toutes validées par `check.mjs`.**

| Catégorie | Lieux lus (nouveaux) | Avec un plat possible | Décision |
|---|---|---|---|
| Libanais et Moyen-Orient | 21 (+ 2 fiches du premier agent) | 6 (+ 2) | au-dessus du seuil : recensement des man'ouchés commencé, non terminé |
| Japonais | 10 | 3 | au-dessus du seuil : recensement des comptoirs d'onigiris, non terminé |
| Maghrébins | 14 (+ Choukran via un article) | 0 | **arrêt** au sondage |

## Fiches

Laissées par le premier agent (coupé), non réécrites, passées à `check.mjs` (✓) :

- `king-libanais-maison-des-galettes-10e` : man'ouché zaatar (ok, 4 €) ; sandwich falafel sans les tomates (adapt).
- `sama-beyrouth-1er` : galette zaatar (ok, 7 €).

Écrites ici :

| id | Plats principaux ok + adapt | Source de la carte |
|---|---|---|
| `man-ouche-3e` | Galette Zaatar, sans les tomates (adapt, 9 €) | Uber Eats |
| `l-as-du-man-ouche-12e` | Man'ouché Zaatar (ok, 7,95 €) | Uber Eats |
| `rannouch-place-9e` | Sandwich Zaatar (ok, 6 €) ; Menu Vert à composer (ok) | Uber Eats |
| `locma-1er` | Galette Zaatar (ok, 8,90 €) | Uber Eats |
| `faurn-par-alan-geaam-3e` | Man'ouché traditionnelle zaatar (ok, 4,80 €) ; galette sâj au zaatar (ok, 7,90 €) | Uber Eats |
| `batroun-chez-louis-9e` | Manouche zaatar (ok, 5,50 €) | Uber Eats |
| `o-kome-6e` | Onigiri trois algues, wakamé, aonori, dulse (ok, 4,50 €) | site officiel (catalogue eatself) |
| `o-kome-moulin-rouge-pigalle-9e` | idem, carte commune aux deux boutiques (`complete: false`) | site officiel |
| `hitonigiri-15e` | Onigiri sésame noir et sel (ok, 2,80 €) | Uber Eats |
| `omusubi-gonbei-1er` | Omusubi au sel et sésame (ok, 1,10 €, petit) | Spinach (carte vérifiée le 21/09/2026) |

Remarques : chez les libanais, le seul plat principal qui passe est presque toujours la **man'ouché (galette) au
zaatar seul** (thym, sésame, sumac, huile d'olive). Chez les japonais, ce sont des **onigiris** (choix de la mission :
onigiri = plat ; verdict « en prendre deux ou trois »). Omusubi Gonbei n'a qu'un onigiri au sel à 1,10 € : fiche
écrite par cohérence, mais c'est un repas très pauvre. Faurn est au 212 rue Saint-Martin, adresse que Google Maps
affiche sous le nom « Sâj, la galette libanaise » (4,3 sur 206 avis) : même lieu probable, note Google non reportée.

## Sources

- Google Maps dans le navigateur intégré (onglet propre, puis fermé) : recherches « man'ouché zaatar Paris »,
  « restaurant libanais végétarien Paris », « restaurant libanais vegan Paris », « sandwich falafel Paris »,
  « restaurant japonais végétarien Paris », « onigiri Paris », « sushi vegan Paris », « couscous végétarien Paris »,
  « restaurant marocain vegan Paris », puis fiches de lieux. **Bloqué à 04h21 UTC** (page « trafic exceptionnel »,
  HTTP 429, non contournée) ; Brave Search aussi en 429 ensuite.
- Uber Eats (navigateur, mode à emporter) : recherches « man'ouché », « zaatar », « libanais », « onigiri »,
  « couscous légumes », « sushi végétarien » et par nom ; pages de cartes citées dans les fiches et ci-dessous.
- Guides : Yonder, meilleurs couscous (02/11/2026) https://www.yonder.fr/les-tops/restaurants/meilleurs-couscous-paris ;
  Sortiraparis couscous (mis à jour le 10/04/2026)
  https://www.sortiraparis.com/en/where-to-eat-in-paris/restaurant/guides/285971-where-to-find-a-good-couscous-in-paris-our-best-addresses ;
  Time Out couscous https://www.timeout.fr/paris/restaurants/ou-manger-un-bon-couscous-a-paris ;
  Sortiraparis onigiri (21/03/2026) https://www.sortiraparis.com/en/where-to-eat-in-paris/restaurant/guides/263398-onigiri-paris ;
  Sortiraparis Man'ouché https://www.sortiraparis.com/hotel-restaurant/restaurant/articles/194726-man-ouche-le-restaurant-libanais-de-street-food-a-deux-pas-du-centre-pompidou .
- HappyCow : https://www.happycow.net/reviews/omusubi-gonbei-paris-181874 ,
  https://www.happycow.net/reviews/berberhygge-paris-275000 , https://happycow.net/reviews/mabrouk-paris-313510 ,
  https://www.happycow.net/reviews/yemma-paris-461180 . Spinach : https://spinach.guide/venues/omusubi-gonbei-2854/ ,
  https://spinach.guide/venues/berberhygge-3023/ .
- Plantspack (`research/sources/plantspack-pas-encore-vus.json`) : libanais « vegan friendly » (Al Boustan, Au Vieux
  Cèdre, Cedars, Jeita, Kaslik, L'Artisan Libanais, La Cantine Libanaise, La Pause Libanaise, Liban Bienvenue, Mazmez,
  Mezaia, Mezzé de Beyrouth, Noura, Tilal, Zaytoon, L'Orient des Champs) ; japonais « vegan options » (Edo Sushi, Hoki
  Sushi, Kodawari Ramen, Kyoto, Muto Donburi, Oko Sushi, Osaki Sushi, Ramen Wang, Sushi Shop, Toto Sushi, Omusubi
  Gonbei…) ; maghrébins (Au Couscous des Batignolles, Le Paradis du Couscous, Le Touareg, Villa Mimouna). Imports
  OpenStreetMap sans plat cité.
- 6 WebSearch utilisées sur 10.

## Libanais et Moyen-Orient : lieux lus sans plat possible

| Lieu | Adresse | Carte lue | Raison |
|---|---|---|---|
| Zaatar libanais | 49 bd Voltaire, 11e | Uber Eats | Galettes falafel : tomates et sauce tahina ; le reste fromage, aubergine, houmous |
| Rannouch | 19 rue Jouffroy d'Abbans, 17e | Uber Eats | Pas de man'ouché au zaatar ; sandwich falafel crudités et tahini ; assiettes au houmous |
| Jeita | 49 rue de Douai, 9e | Uber Eats | Liste des sandwichs absente ; assiette végétarienne imposée (hommos, moutabal, taboulé) |
| La Cantine Libanaise (My Cardinet) | 1 place Françoise Dorin, 17e | Uber Eats | Assiette à composer : 3 bouchées imposées, toutes exclues (citron, fromage, aubergine) |
| L'Atelier Libanais | 270 rue du Fbg Saint-Honoré, 8e | Uber Eats | Sandwich falafel : tomates et sauce tahini |
| Noura Opéra | 29 bd des Italiens, 2e | menu-touch (iframe du site) | Manakiche zaatar « et légumes » (13 €) : légumes non précisés, `check` |
| Pita Li Beirut | 12 bd des Batignolles, 17e | Uber Eats | Assiettes au houmous, tomate, aubergine |
| Habib Beirut | 62 rue de Rome, 8e | Uber Eats | Falafel nappé de sauce tahini, salade à la vinaigrette citron |
| Levain du Levant | 8 place Adolphe Max, 9e | Uber Eats | Sandwich falafel : sauce tarator citronnée |
| Le Grand Phénicien | 4 rue Caulaincourt, 18e | Uber Eats (partiel) | Assiettes au houmous ; « Dwich Falafel » sans description lue |
| Aux saveurs de Beyrouth | 20 rue Biot, 17e | Uber Eats | Sandwich falafel : hommos, taboulé, tomates |
| Zaytoon | 2 rue Duchefdelaville, 13e | Uber Eats | Pita falafel et burger vegan : tomates et sauce tahina |
| Kaslik | 155 rue d'Alésia, 14e | Uber Eats | Sandwich falafel : tomate et sauce sésame ; bowl au houmous |
| Saidoune | 35 rue Legendre, 17e | Uber Eats | Menus végétariens au houmous, moutabal, labné |
| Mazmez | rue René-Boulanger, 10e | PDF midi (zenchef, non daté) | Fatteh de potimarron à la sauce tahini crémeuse, risotto au parmesan |

Déjà vus avant ce travail (fiches ou écartés) : Chez Le Libanais (manakiche zaatar sans tomates, adapt), Assanabel,
Karamna, Samah, Loomi, Levantine, Daily Syrien Veggie (aucun plat), Liza, Le Café d'Ithaque, Cedars, Mezaia, L'Artisan
Libanais (citron partout). Fermé : Mama Nissa (14 rue Mandar, « définitivement fermé » sur Google).

## Japonais : lieux lus sans plat possible

| Lieu | Adresse | Carte lue | Raison |
|---|---|---|---|
| Onigami | 84 rue d'Hauteville, 10e | Uber Eats | Oni végé spicy : mayonnaise ; onigiri au fromage et sauce soja |
| Donburi House | 62 rue Didot, 14e | Uber Eats | Sushis et plats chauds, rien de végétal repéré |
| Mama No Bento | 32 rue Poissonnière, 2e | Uber Eats | Onigiri nozawana (`check`, marinade souvent à la sauce soja) ; curry végé aux aubergines et poivrons ; bento au tofu |
| ONNO Onigiri | 48 passage Choiseul, 2e | Uber Eats | Onigiri veggie umami : « pickles » non précisés (`check`) ; tofu shiitaké |
| Samourice | 203 rue du Fbg Saint-Antoine, 11e | Uber Eats | Aucun onigiri végétal à la carte ; poké végé au cream cheese et avocat |
| Sushi King | 21 rue Boursault, 17e | Uber Eats | Makis concombre au fromage, avocat partout |
| Sushi Box | 21 rue Boursault, 17e | Uber Eats (partiel) | Rolls végétariens sans détail ; cuisine de livraison au même endroit que Sushi King |

O-Komé : le curry végétarien a des edamame, la soba du tofu frit. Déjà vus : Sakae (Neuilly), Guinga, Bloom Sushi,
Ryukishin (aucun plat principal). Hors zone vus par erreur : Oni Club (Pontoise), Onigiri Konbini (Noisy-le-Grand).

## Maghrébins : arrêt au sondage, aucun plat possible

| Lieu | Adresse | Carte lue | Meilleur plat et raison |
|---|---|---|---|
| L'Atelier du Kouskous | 7 rue Washington, 8e | https://www.latelierdukouskous.fr/menu/ | Couscous légumes 11,90 € (carottes, chou, courgettes, navets, pois chiches) : bouillon non décrit, `check` |
| Aux Mille Saveurs | 58 rue de l'Ourcq, 19e | https://auxmillesaveurs19.com | Couscous et tajine végétariens 15,50 € sans description, `check` |
| Dar VM | 6 bd Saint-Martin, 10e | https://vm-cafe-paris.fr/fr/services | Couscous végétarien sans description (`check`) ; tajine végétarien aux oeufs et sauce tomate |
| Sonia | 115 av. de Villiers, 17e | PDF carte hiver 2026 (zenchef) | Couscous végétarien 23 € (légumes, pois chiches, raisins) : bouillon non décrit, `check` ; tajine de légumes : tomates, poivrons |
| Petit Zerda | 17 rue René-Boulanger, 10e | https://zerdacafe.fr | Tajine végétarien sans description ; couscous berbère sans bouillon mais avec viande |
| Majouja | 43 rue Laffitte, 9e | PDF février 2026 | Amekfoul 10,50 € (couscous de légumes vapeur, sans bouillon, demi-oeuf dur) : sans l'oeuf, mais beurre ou huile non précisé, `check`. Couscous de saison : viande obligatoire. **Meilleure piste** |
| Darkoum | 17 rue Daguerre, 14e | https://darkoum-cantine-marocaine.fr/fr/services | Couscous veggie 14 € et tagine veggie sans description, `check` |
| L'Homme Bleu | 55 bis rue J.-P. Timbaud, 11e | https://restaurant-lhomme-bleu-paris.fr/fr/services | Seksu S'ixudra **marqué « Végan »** 17,50 € (« couscous légumes sans viande ») : bouillon non décrit, `check`. **Piste sérieuse** |
| Le Tagine | 13 rue de Crussol, 11e | https://www.letagine-restaurant.com/menus-carte/ | Couscous légumes 22 € sans description, `check` |
| BerbèrHygge | rue de Wattignies, 12e | menufans (non daté), HappyCow, Spinach | Couscous « Erdhen » aux lentilles marqué vegan, couscous classique en version vegan : sauces non décrites, `check` |
| Mabrouk (tunisien) | 64 rue Réaumur, 3e | HappyCow | Couscous végétarien « aussi vegan » selon un avis : bouillon tunisien habituellement à la tomate |
| Yemma | 2 rue Saint-Sauveur, 2e | HappyCow | Couscous vegan cité, sans détail |
| La Caverne du Couscous | 56 bd de Clichy, 18e | Uber Eats | « Plat végétarienne » sans description |
| Torkia (tunisien) | 79 rue Blanche, 9e | Uber Eats | Aucun couscous ni plat végétarien à la carte |

Choukran (2e et 9e) : carte en image ; Time Out parle d'un « bouillon végé » sans plus. Fermé : Mama Nissa.

Pourquoi la catégorie ne rend rien : aucune carte lue n'écrit la composition du bouillon d'un couscous de légumes ;
le bouillon marocain et algérien contient le plus souvent de la tomate (concentré ou fraîche) et la semoule est
souvent beurrée (smen) ; le bouillon tunisien est toujours rouge (tomate, harissa). Les tajines de légumes ont de la
tomate, du poivron, du citron confit ou un oeuf. Les rares couscous sans bouillon (amekfoul, makfoul) ont oeuf,
viande ou matière grasse non précisée. Meilleur résultat possible partout : `check`. Pistes à confirmer par
téléphone : **L'Homme Bleu** (couscous marqué végan : bouillon sans tomate ?), **Majouja** (amekfoul sans oeuf, à
l'huile d'olive ?), **BerbèrHygge** (couscous vegan : sauce sans tomate ?).

## Lieux non lus et pourquoi

- Google Maps et Brave Search bloqués (429) pendant la majeure partie du travail ; recherche ensuite limitée aux
  enseignes présentes sur Uber Eats (zone de retrait centrée sur le 17e et le 9e) et aux sites officiels.
- Libanais à lire en priorité (man'ouché au zaatar probable) : Sâj, la galette libanaise (50 bis rue de Montmorency,
  3e ; site de bons cadeaux seulement), Rannouch City (44 rue de Turbigo, 3e), Libshop, Man'Ouché de Plantspack,
  Eats Thyme, Thym Sauvage (9e), SITTI (6e), Al Bacha (14e), MiraGarden (5e), Julia (5e), La Mézéterie (2e),
  L'Olivier Beyrouth (15e), Qasti (10e), Shawar'Mama (5e), Al Boustan, Au Vieux Cèdre, Tilal, La Pause Libanaise,
  Liban Bienvenue, Mezzé de Beyrouth, L'Orient des Champs, Al Assil, Elysées Liban, Le Mont Liban, Liban Bowls,
  Chawarma de Mamie, Shop Falafel, Halal Libanais, Tasca. Noura Marceau et Printemps : même manakiche « zaatar et
  légumes » probable (`check`).
- Falafels israéliens et du Marais (L'As du Fallafel, Falafel du Liban, Mr.Falafel, Falafel Abou Fouad, Le petit
  falafel, Kaza Maza, Falafel O'Poke) : non lus ; le sandwich falafel classique (tahini citronnée et tomate) est `no`
  partout où il a été lu, sauf garniture au choix.
- Japonais : Onigiri Mamma (2e, site sans carte), UMEUME (6e), aoba (11e), 11h11 Artisan Onigiri (1er, carte en
  images), KONBI (3e), Gili-Gili, Maison V, Espace Gohan, Cococo, Kanpai, Sushi Plus, Neko Ramen Green, Kunitoraya,
  Muto Donburi, Kodawari Ramen, Sushi Shop (carte non chargée) : non lus. Les ramens et udons reposent sur des
  bouillons à la sauce soja ou au miso ; les sushis de livraison mettent fromage et avocat partout.
- Maghrébins : sondage arrêté à 14 lieux lus ; Au Couscous des Batignolles, Le Paradis du Couscous, Le Touareg,
  Villa Mimouna, Eddar, Chez Hamadi, Le Palmier, Loov, À Mi-Chemin, Mabrouk (site), Wally le Saharien non lus.

## Confiance sur l'exhaustivité

Faible pour un recensement complet : libanais et japonais dépassent le seuil, mais le recensement n'a couvert qu'une
partie des man'ouchés et des comptoirs d'onigiris (une trentaine de pistes nommées ci-dessus restent à lire). Bonne
sur la règle qui se dégage : chez les libanais, la man'ouché au zaatar seul ; chez les japonais, l'onigiri aux algues
ou au sésame ; chez les maghrébins, rien d'écrit qui permette mieux que `check`.

## Suite du 5 décembre

Agent de relance (le premier agent de relance, coupé par la limite d'usage, n'avait rien écrit : aucun fichier de
`data/restaurants/` ni de `research/` modifié après 05h00). Mission : finir le recensement des boulangeries et comptoirs
libanais (man'ouché) et des comptoirs d'onigiris. Aucune fiche existante réécrite.

**Résultat : 7 fiches écrites, toutes validées par `check.mjs`.**

### Sources

- Google Maps dans le navigateur intégré (onglet propre, fermé à la fin ; **pas de blocage 429 cette fois**,
  affichage limité à une dizaine de résultats par recherche) : « man'ouché zaatar Paris », « boulangerie libanaise
  Paris », « galette libanaise Paris », « manakish Paris », « manakiche » centré sur trois secteurs (sud-ouest,
  nord-ouest, est), « onigiri Paris », « onigiri » centré sur trois secteurs, « onigiri épicerie japonaise Paris »,
  « omusubi Paris », « onigiri Levallois-Perret Neuilly-sur-Seine », « man'ouché Levallois-Perret Neuilly-sur-Seine »,
  puis fiches de lieux (notes, adresses, sites).
- Uber Eats (navigateur, mode à emporter) : recherches « onigiri », « libanais », « man'ouché », « Zaatar », et par nom
  pour chaque piste ; pages de cartes citées ci-dessous.
- Deliveroo (navigateur) : https://deliveroo.fr/fr/menu/paris/Passy/minato-maki-trocadero
- Sites officiels : https://www.onigirimamma.fr/ , https://11h11.shop/ (carte en image
  https://11h11.shop/wp-content/uploads/2025/10/11h11-menu-onigiri-site-1-1.jpg , lue à l'écran) , https://gili-gili.fr/
  (PDF https://files.cargocollective.com/c1124313/GiliGili-20260717-MENU-2627-Salle.pdf ), https://onigiri-bar.com/ ,
  https://mami.paris/ , https://zama.eatbu.com/ , https://maisondulibanrestaurant.fr/fr/services ,
  https://lamezeterie.fr/fr/menu/notre-menu , https://albacha.fr/menu/ , https://lapauselibanaise.com/menu-comptoir/ ,
  https://lolivierbeyrouth.fr/ , https://mezzencore.fr/ , https://thymsauvage.com/ .
- Guides : Le Bonbon, onigiris (mis à jour le 13/10/2026) https://www.lebonbon.fr/paris/les-tops-food-et-drink/onigiri-paris-meilleurs-tokyo/ ;
  Paris Secret (20/09/2024) https://parissecret.com/en/best-onigiris-paris/ ; Sortiraparis onigiris (21/03/2026,
  rien de neuf).
- Plantspack (`research/sources/plantspack-pas-encore-vus.json`) : pistes libanaises et japonaises recoupées (Topoly,
  Al Boustan, Liban Bienvenue, Mezzé de Beyrouth, Qasti, Thym-Thym, Tilal, Au Vieux Cèdre, Chawarma, Libshop…).
- 5 WebSearch utilisées sur 10.

### Fiches écrites

| id | Plats principaux ok + adapt | Source de la carte |
|---|---|---|
| `le-street-four-libanais-6e` | Man'ouché Zaatar (ok, 6 €) | Uber Eats |
| `thyme-on-time-8e` | Man'ouché Thyme Maison, zaatar seul (ok, 8 €) | Uber Eats |
| `zama-14e` | Manakich zaatar au feu de bois (ok, 7 €) | Uber Eats (horaires : site officiel) |
| `topoly-6e` | Manouché Zaatar, sans les tomates (adapt, 8 €) ; Menu Street Foodist et Menu Topoly avec cette galette (adapt) | Uber Eats |
| `maison-du-liban-5e` | Sandwich saj Zaatar, sans les tomates (adapt, 6 €) | site officiel |
| `mami-deli-11e` | Pain zaatar (ok, 4 €, petite galette) | Uber Eats (`complete: false`, sandwichs du comptoir absents) |
| `omusubi-gonbei-republique-3e` | Omusubi Sel, riz, sel et sésame (ok, 1,50 €) ; `chain` « Omusubi Gonbei » | Uber Eats, carte de la boutique Palais Royal (`complete: false`) |

Remarque : la carte Uber Eats d'Omusubi Gonbei affiche aujourd'hui l'omusubi Sel à 1,50 € ; la fiche
`omusubi-gonbei-1er` (non réécrite) indique 1,10 € d'après Spinach (septembre 2026).

### Lieux lus sans plat possible

Libanais et Moyen-Orient :

| Lieu | Adresse | Carte lue | Raison |
|---|---|---|---|
| Rannouch City | 44 rue de Turbigo, 3e | Uber Eats | Pas de man'ouché ; pitas falafel, frites, batata harra sans garniture précisée (`check`) ; reste houmous, aubergine, fromage |
| L'instant libanais | 45 rue Descartes, 5e | Uber Eats | Sandwich falafel : tomate et tarator ; assiette végétarienne non détaillée |
| Mezze de Beyrouth | 38 rue de l'Ouest, 14e | Uber Eats | Galette zaatar vendue comme petit beignet (mezzé), pas en plat ; plats à la viande |
| Liban Bienvenue | 63 av. du Maine, 14e | Uber Eats | Sandwich falafel : crudités et crème de sésame (`check` au mieux) |
| Cham Cuisine Libanaise | 38 bd du Montparnasse, 15e | Uber Eats | Sandwich falafel : tomates et crème de sésame |
| De Damas à Beyrouth | 96 bd du Montparnasse, 14e | Uber Eats | Sandwich falafel : tomates et crème de sésame ; beignet zaatar au fromage |
| Al Fadi | 98 bd du Montparnasse, 14e | Uber Eats | Formule végétarienne : 4 entrées froides au choix, une seule conforme (lentilles) |
| Libshop | 8 rue de la Victoire, 9e | Uber Eats | Bowl à composer : riz aux vermicelles (souvent revenu au beurre) + 3 falafels + patates douces au zaatar, `check` ; wraps à la crème de sésame |
| Qasti Shawarma & Grill (Alan Geaam) | 214 rue Saint-Martin, 3e | Uber Eats | Shawarmas ; mezzés au citron ou à la tomate ; patates douces au zaatar en accompagnement seulement |
| Kifak | 87 rue Ordener, 18e | Uber Eats | Sandwich falafel : tomate et sauce tahine ; pas de man'ouché |
| Shawar'Mama | 30 bd Saint-Michel, 6e | Uber Eats | Pita falafel : tomates et tahini ; Végé Bowl : 4 mezzés froids imposés, un seul possible |
| Al Boustan | 37 rue Saint-Didier, 16e | Uber Eats | Sandwich falafel : « crudités et sauce » non précisées (`check`) |
| Al Boustan Montorgueil | 21 rue Montorgueil, 1er | Uber Eats | Sandwich falafel : sauce sésame et crudités ; falafels et kebbé végétarien seulement en beignets |
| Noura Traiteur | 29 av. Marceau, 16e | Uber Eats | Pizzeta au thym « et son bouquet de légumes » non précisé (`check`), comme Noura Opéra |
| Zaroub | 36 rue du Colisée, 8e | Uber Eats | Sandwich falafel à la sauce à l'ail (toum souvent au citron, `check`) |
| Le Mont Liban | 42 bd des Batignolles, 17e | Uber Eats | Sandwich falafel : tomates et crème de sésame |
| Liban Bowls | 56 bd de Clichy, 18e | Uber Eats | Bowls au houmous, taboulé, moussaka, aubergine |
| Thym Sauvage | 14 rue de Maubeuge, 9e | Uber Eats | Pas de man'ouché ; sandwich falafel crudités et sauce sésame ; bowls au houmous |
| La Pause Libanaise | 10 rue de l'Isly, 8e | site (carte comptoir) | Sandwich falafel : tomate et tahini ; pizza zaatar seulement en bouchée à 2 € ; bowl à composer sans liste des choix |
| La Mézéterie | 2 rue des Petits Carreaux, 2e | site officiel | Pas de man'ouché ; brioche au zaatar (brioche) ; mezzés au citron, à l'aubergine |
| Al Bacha | 78 rue du Château, 14e | site officiel | Pas de man'ouché ; assiette végétarienne au taboulé, hommos, labné |

Japonais (comptoirs d'onigiris) :

| Lieu | Adresse | Carte lue | Raison |
|---|---|---|---|
| Komé Komé | 43 rue de Caumartin, 9e | Uber Eats | Onigiris au poisson ou à la viande ; végétaux : aubergine, umeboshi (prune) |
| WANOKA | 54 bis rue de Clichy, 9e | Uber Eats | Onigiri végétarien au kombu salé (souvent cuit à la sauce soja, `check`) ; bento végétarien avec omelette |
| Bentouya | 12 rue des Prêcheurs, 1er | Uber Eats | Onigiris viande, poisson, oeuf ; végétaux : aubergine, tofu frit |
| Nari Nari | 7 rue Saint-Augustin, 2e | Uber Eats | Onigiris viande, poisson, oeuf ; inari au tofu |
| Bonmi | 73 rue Pernety, 14e | Uber Eats | Restaurant de sushis ; onigiris au poulet ou au saumon |
| Okomusu | 11 rue Charlot, 3e | Uber Eats | Okonomiyaki ; yaki onigiri en entrée (souvent badigeonné de sauce soja) |
| MINATO Onigiri (Trocadéro 16e, Bourgogne 7e) | Passy et Invalides | Deliveroo (Trocadéro) | Onigiri kombu aux « algues marinées » (`check`) ; reste thon, prune, saumon, poulet, boeuf |
| 11h11 Artisan Onigiri | 5 rue de Turbigo, 1er (aussi 100 av. de Flandre, 19e) | carte en image, site officiel | Végé : oeuf mariné, champignons pleurotes (assaisonnement non précisé, `check`), kombu en salade goma wakame (souvent à la sauce soja), edamame (soja) |
| Gili-Gili | 3 bis rue de Budapest, 9e | PDF officiel juillet 2026 | Kombu et shiitake (mijotés, sauce soja habituelle), miso aux noix ; onigiri du jour à l'ardoise |

Déjà couverts : Sâj, la galette libanaise (212 rue Saint-Martin) est « situé dans Faurn » selon Google Maps, donc
`faurn-par-alan-geaam-3e` ; Qasti pâtisserie libanaise (même adresse) est une pâtisserie. Hors zone : Halal Libanais
(Pierrefitte-sur-Seine). Fermé : Eats Thyme (44 rue Coquillière, « définitivement fermé » sur Google).
Levallois et Neuilly : aucun comptoir de man'ouché ni d'onigiri trouvé (seulement des restaurants de sushis).

### Non lus et pourquoi

- Carte introuvable en ligne : Onigiri Mamma (58 bis rue Sainte-Anne, 2e ; site sans carte, onigiri à composer avec
  deux garnitures d'après les avis), UMEUME (11 rue Bréa, 6e ; pas de site), aoba (23 rue Daval, 11e ; Instagram
  seulement), KONBI Onigiri & Mart (139 rue Saint-Martin, 4e ; pas de site), Onigiri Bar Kunitoraya (101 bis quai
  Jacques Chirac, 15e ; site sans carte), Zaatar (123 rue Oberkampf, 11e ; pas de site, absent d'Uber Eats), Les
  galettes de Beyrouth (44 rue d'Artois, 8e ; pas de site, absent d'Uber Eats), L'Olivier Beyrouth (25 rue Francisque
  Gay, 6e ; carte en PDF image), Mezzencore (88 rue Pierre Demours, 17e ; PDF trop lourd pour être lu).
- Pas lus faute de temps (pistes restantes) : libanais SITTI (173 rue de Vaugirard, 15e), MiraGarden (17 rue Guy de la
  Brosse, 5e), Julia, Tilal, Au Vieux Cèdre, Thym-Thym, Chawarma (Plantspack), L'Orient des Champs, Al Assil, Elysées
  Liban, Chawarma de Mamie, Shop Falafel, Tasca, Karimaa (81 rue Lecourbe), Chez Marc Libanais (12 rue des
  Volontaires), Zamane 16, Beit Zena, Madito, Hallab 1881, Maw'Ade (366 rue de Vaugirard), Noura Printemps (même
  pizzeta « et légumes » probable, `check`) ; japonais Musubi / Onigiriya (marché des Batignolles, 17e), MiniYama
  (58 rue de Babylone, 7e), Koedo Dozo (7 rue Rouget de Lisle, 1er), TORA TORA (1 rue Villédo, 1er), Aki Café et Aki
  Boulanger (rue Sainte-Anne), Onigiriz (6 place d'Estienne d'Orves, 9e), Kurashi Cafe & Mart (133 rue Saint-Denis),
  Maison V, Espace Gohan, Yamiyami (3e), Inari-Onigiri (9e), Le Renard Café, Bacabon Izakaya.
- Falafels israéliens du Marais : hors de cette mission (sandwich falafel à la tahini citronnée et à la tomate, `no`
  partout où il a été lu).

### Confiance sur l'exhaustivité

Moyenne pour les comptoirs de man'ouché : les recherches Google Maps « man'ouché », « manakish », « galette
libanaise » et Uber Eats ressortent toujours les mêmes lieux, presque tous lus maintenant ; restent surtout des
restaurants libanais assis dont la carte peut cacher une manakiche. Moyenne à faible pour les onigiris : la liste est
connue (une vingtaine de comptoirs), mais quatre comptoirs spécialisés n'ont aucune carte en ligne (Onigiri Mamma,
UMEUME, aoba, KONBI) et seule la garniture sel et sésame passe ; les onigiris « végétariens » sont presque toujours au
kombu ou aux shiitakés mijotés à la sauce soja.
