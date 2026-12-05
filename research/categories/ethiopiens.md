# Catégorie : restaurants éthiopiens et érythréens (Paris, Neuilly, Levallois)

Bilan du 05/12/2026. Consigne suivie : `research/AGENT_CATEGORIE.md`. Une fiche n'est écrite que s'il y a au
moins un plat principal `ok` ou `adapt` (règle stricte du brief) ; les lieux lus « à vérifier » seulement sont
notés ici, sans fiche.

## Règle appliquée aux plats de jeûne

Un plat de légumes ou de légumineuses (gomen, kik alicha, atkilt, tikil gomen) n'est `ok` que si la carte le
dit végétalien ou végan, lui ou l'assortiment qui le contient (cas d'Enat et de Restaurant Ethiopia). Sans cette
mention, la cuisson au beurre épicé (niter kibbeh) reste possible : `check`. Un nom « Ye Tsom » ou « Yetsom »
accompagné du seul mot « végétarien » ne suffit pas (même choix que la fiche Lucy). Misir (lentilles), shiro,
fasolia : `check` partout (tomate fréquente). Salade éthiopienne (tomate) et azifa (citron, souvent moutarde) :
`no`. L'injera au teff n'est jamais un obstacle.

## Sources

- Google Maps, navigateur intégré, sans connexion (affichage limité, 10 résultats au plus par recherche) :
  « restaurant éthiopien » + Paris, 75009, 75010, 75011, 75012, 75013, 75014, 75015, 75016, 75017, 75018,
  75019, 75020, Neuilly-sur-Seine, Levallois-Perret ; « restaurant érythréen Paris » et centré sur le 19e ;
  « injera Paris 10e » ; « Ethiopian restaurant » centré sur le 1er-2e ; « restaurant éthiopien » centré sur
  le 3e-11e ; « habesha restaurant Paris ». Fiches Google lues pour chaque nouveau lieu (note, ouverture).
  Google a fini par renvoyer une page de contrôle anti-robot (erreur 429) : pas de contournement, la suite a
  été faite sans Google Maps.
- TheFork, catégorie éthiopien (18 adresses) : https://www.thefork.fr/restaurants/paris-c415144/ethiopien-t386
- Petit Futé 2026 : https://www.petitfute.com/d3-paris/c1165-restaurants/c1031-cuisines-du-monde/c1032-cuisine-d-afrique/c29-restaurant-ethiopien/
- Articles : Le Bonbon (2022, mis à jour 2023) https://www.lebonbon.fr/paris/les-tops-food-et-drink/restaurant-ethiopien-paris-cuisine-monde-afrique/ ;
  Paris Secret (juin 2024) https://parissecret.com/en/ethiopian-restaurants-paris ;
  Pariseater (mars 2024) https://pariseater.com/?p=1915
- Plateformes : Uber Eats, catégorie éthiopienne (https://www.ubereats.com/fr/category/paris-idf/ethiopian,
  aucune adresse éthiopienne en plus, surtout de la cuisine ouest-africaine) ; HappyCow (La Reine de Saba).
- Plantspack (`research/sources/plantspack-pas-encore-vus.json`) : aucun lieu éthiopien ou érythréen ; le
  fichier complet ne cite qu'Addis Abeba, qui a déjà sa fiche.
- Recherches DuckDuckGo (hors quota WebSearch) pour Mosseb, Ethio Golden, Djetou, Afrique de l'Est,
  Itegue Taitu, Sheger.

## Fiches existantes (non réécrites)

abyssinia-20e, addis-abeba-9e, addis-ethiopia-9e, adulis-18e, godjo-5e, habesha-15e,
les-saveurs-d-abyssinie-5e, lucy-restaurant-ethiopien-8e, massawa-10e, restaurant-enat-20e,
taitu-cuisine-ethiopienne-9e. Toutes retrouvées ouvertes sur Google Maps ce jour.

## Fiche écrite

- `restaurant-ethiopia-11e` (Restaurant Ethiopia, 89 rue du Chemin Vert, 75011) : écrite par le premier agent,
  non réécrite, `check.mjs` ✓. 2 plats principaux `ok` : pois cassés en sauce (14 €) et choux aux épices (9 €),
  l'assortiment de légumes qui les contient étant annoncé végétalien. À ajouter plus tard si on reprend la
  fiche : Google 4,4 (1 493 avis, lu le 05/12) et TheFork 9,2 (868 avis), vus pendant cette recherche.

Aucune autre fiche : aucun des nouveaux lieux n'a de plat principal `ok` ou `adapt`.

## Lieux lus sans plat possible (pas de fiche)

| Lieu | Adresse | Note lue | Carte lue | Raison |
|---|---|---|---|---|
| Ase Theodros | 7 rue de la Collégiale, 75005 | Google 4,5 (199) ; TheFork 9,6 (359) | https://ase-theodros.fr/menu | Menu végétarien ou végan : pois cassés, lentilles, blettes, **tomates**, azifa (citron), et la carte y mentionne du poisson ; chouro servi avec salade et tomates |
| La Reine de Saba | 78 rue Jean-Pierre Timbaud, 75011 | Google 4,6 (588) ; TheFork 9,3 (87) | https://www.thefork.fr/restaurant/la-reine-de-saba-r863588/menu (mise à jour 29/05/2026) | Aucun plat annoncé végan : gomän, atär kek, messer, shero et l'assortiment sans salade restent à vérifier (beurre épicé, tomate) ; atkelt wät et assiette salata avec salade éthiopienne (tomates) |
| Lenegus (Le Négus) | 51 rue de Montreuil, 75011 | Google 4,7 (742) ; TheFork 9,9 (6) | https://lenegus.fr et https://www.thefork.fr/restaurant/le-negus-r869214/menu | Ye Tsom dit « végétarien » avec misir et shero (tomate ?) ; 4 plats végétariens non annoncés végans alors que la maison cuisine au beurre clarifié ; azifa au citron et à la moutarde |
| Mosseb | 52 rue de Montreuil, 75011 | Google 4,9 (141) ; TheFork 9,4 (74) | https://www.thefork.fr/restaurant/mosseb-r863130/menu (mise à jour 26/05/2026 ; site mosseb-paris.eatbu.com sans carte) | Ye tsom dit « végétarien » avec lentilles ; 6 plats végétariens (lentilles, pois cassés, épinards, haricots-carottes, pois chiches, pommes de terre) non annoncés végans ; zifa à la moutarde |
| Sheger Taste | 80 avenue Jean Jaurès, 75019 | Google 4,8 (109) ; TheFork 8,1 (29) | https://www.shegertaste.com/ | Ye Tsom et shiro marqués « végétal », mais Ye Tsom non détaillé et shiro souvent à la tomate ; azifa au citron et à la moutarde |
| Selam Ethiopian & Eritrean | 78 boulevard de la Villette, 75019 | Google 4,8 (175) | https://selamparis.fr/fr/services | Aucun plat annoncé végan : misir wet, key misir, alicha kik à vérifier (beurre, tomate) ; shiro servi avec salade et tomates |
| Walabu Ethiopian Restaurant | 20 rue Rouvet, 75019 | Google 5,0 (61) ; TheFork 9,4 | https://walabu-ethiopian-restaurant.com/our-menu/ | 4 « saveurs végétariennes » non annoncées véganes (misir au berbéré, beyaynetu avec lentilles, pois jaunes, atkelt alecha) ; azifa citron vert et moutarde |
| Adama cuisine ethiopian | 42 rue Claude Rodier, 75009 | Google 5,0 (140) | https://adamacuisineethiopian.fr/fr/services | Yetsom beyaynetu annoncé végétalien mais avec ragoût de lentilles épicées (tomate fréquente) ; misir wot et shiro seuls (tomate fréquente) |
| Ménélik | 4 rue Sauffroy, 75017 | Google 4,4 (948) ; TheFork 9,2 (872) | https://menelikrestaurant.com/plats-ethiopiens/ | Assortiment végétarien avec salade de tomates et azifa (citron vert) ; chouro avec salade et tomates |
| Ethio Golden (ex-Lac Tana) | 38 rue Fondary, 75015 | Google 4,9 (192) | Photos de carte : https://restaurant.restaurants-de-france.fr/f/ethio-golden-restaurant-cafe-25026749/menu/ | Seul plat sans viande : beyaynnatou végétarien (15 €) non détaillé ; sandwich vegan avec tomate (photo peu lisible) |
| Restaurant Afrique Du L'est (carte « Ethio Fast Food ») | 54 rue d'Aubervilliers, 75019 | Google 4,9 (37) | Photos de carte : https://restaurant.restaurants-de-france.fr/f/restaurant-afrique-du-l-est-6431222/menu/ | Beyaynetu annoncé végétalien mais avec lentilles épicées ; shiro ; ful aux tomates, poivrons et beurre ; seul le felafil (5 €, frit à l'huile, sans sauce citée) paraît sûr, mais c'est un en-cas |
| Fidel | 5 place de la Bataille de Stalingrad, 75010 | aucune (TheFork « Nouveau ») | https://www.thefork.fr/restaurant/fidel-r872860/menu (mise à jour 19/11/2026) | Gomen, atkil wot, misir, shiro non annoncés végans (beurre possible, tomate fréquente pour misir et shiro). Ouverture non vérifiée sur Google (blocage 429) |

Raisons dominantes : aucun plat annoncé végan (cuisson au beurre épicé possible) pour 7 lieux ; lentilles,
shiro ou assortiment à la tomate (ou à la salade de tomates) pour presque tous ; azifa au citron et à la
moutarde en entrée partout où elle existe.

## Lieux non lus ou écartés

- Djetou Restaurant spécialités éthiopiennes, 7 rue de Tanger, 75019 (Google 5,0, 5 avis) : aucune carte
  en ligne (ni site, ni TheFork, ni photos de carte). Pas de fiche.
- Itegue Taitu, 66 rue Armand Carrel, 75019 : cité par le Petit Futé et Yelp, absent des résultats Google
  Maps du 19e ; statut non confirmé (Google bloqué), probablement fermé. Non lu.
- Sheger, 2 passage du Jeu de Boules, 75011 : cité par le Petit Futé, dernier avis daté de 2018 (Sluurpy),
  absent des résultats Google Maps du 11e : probablement fermé. Non lu.
- Bar Habesha, 4 rue Burnouf, 75019 : bar à chicha (Pages Jaunes), pas un restaurant.
- « Restaurant Ethiopien », 19 rue Copreaux, 75015 (Google 5,0, 4 avis) : seconde fiche Google à l'adresse
  d'Habesha, doublon.
- Fermés définitivement (Google Maps) : Habeshana, 3 rue Dancourt, 75018 ; Entoto, 143-145 rue
  Léon-Maurice Nordmann, 75013 (encore présent sur Uber Eats).
- Café d'Éthiopie (TheFork, carte vegan) : à Genève, hors périmètre.
- Neuilly-sur-Seine et Levallois-Perret : aucun restaurant éthiopien ou érythréen.

## Exhaustivité

Assez bonne pour Paris : 25 adresses ouvertes recensées (12 avec fiche, 12 lues sans plat possible, 1 sans carte en ligne), les
18 adresses TheFork sont toutes couvertes et les guides n'apportent que des lieux fermés ou incertains. Limites :
affichage limité de Google Maps (10 résultats par recherche) puis blocage anti-robot, donc Fidel, Djetou et
Itegue Taitu n'ont pas été vérifiés sur Google ; une petite cantine sans présence en ligne a pu échapper.
Pistes si l'on veut des fiches de plus : demander à Adama, Sheger Taste ou Ethio Fast Food (Afrique de l'Est)
si leurs lentilles et leur shiro sont sans tomate, et à Lenegus, Mosseb ou La Reine de Saba si leurs plats
végétariens sont cuits à l'huile.
