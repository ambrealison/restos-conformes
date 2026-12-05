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
