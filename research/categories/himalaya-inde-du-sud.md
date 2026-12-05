# Bilan catégorie : népalais et tibétains, indiens et sri-lankais végétariens

Date : 5 décembre 2026. Consigne : `research/AGENT_CATEGORIE.md` (règle stricte d'« Adaptable » du brief).
Premier agent coupé par une limite d'usage : **aucune fiche de cette catégorie n'avait été écrite** (vérifié :
aucun fichier népalais, tibétain ou indien daté du 05/12 avant ce passage, ni suivi ni non suivi par git).

**Résultat : 8 fiches écrites, toutes passées à `check.mjs` (✓).** Environ 80 lieux recensés : 53 lus (8 fiches,
45 sans plat principal possible), 17 sans carte exploitable ou de statut incertain, 11 fermés ou hors périmètre.

## Règle appliquée aux momos (pour rester cohérent d'une fiche à l'autre)

- Farce **écrite** et sans exclu (chou, carotte, oignon, pomme de terre, champignons, épinards…) + sauce servie
  avec (achar à la tomate, sauce soja pimentée) : `adapt`, « Sans la sauce… » (condiment servi à côté). Si la
  carte ne parle d'aucune sauce, `adapt` « Sans la sauce servie à côté (non précisée) ». Si la carte dit que la
  sauce n'est servie que sur demande : `ok` (Tashi Delek).
- Farce vague (« légumes », « végétarien », « vegan » sans détail) : `check` (tofu, fromage ou sauce soja
  fréquents dans les farces tibétaines). C'est le cas le plus courant.
- Farce avec fromage, paneer, tofu : `no`. Jhol momo (soupe à la tomate), chilli momo, C momo : `no`.
- Sautés au wok (nouilles, riz, légumes, pommes de terre) sans détail de sauce : `check` (sauce soja quasi
  systématique) ; thukpa et thenthuk végétariens : `check` (bouillon). Dal, tarkari, saag : `check` (tomate,
  ghee, huile de moutarde). Dosas, idlis, vadas : `check` (sambar à la tomate et chutneys aux graines de
  moutarde, deux éléments à retirer donc jamais adaptables).

## Fiches écrites (8)

| id | plats principaux ok + adapt | source de la carte |
|---|---|---|
| `tashi-delek-5e` | 1 ok : momo vegan (épinards frais, champignons sauvages), sauce pimentée sur demande seulement | menufans (reprise de la carte du restaurant, non datée) |
| `bar-a-momos-12e` | 1 adapt : momos aux pommes de terre, sans la sauce au soja pimentée | site officiel baramomos.fr |
| `karma-12e` | 1 adapt : momo végétarien (chou blanc, carottes, oignons, ail), sans la sauce | site officiel restaurant-karma.fr |
| `nirvana-dream-9e` | 2 adapt : momos légumes et momos champignons (base chou, oignons, ciboulette), sans la sauce tomate | carte officielle wiicmenu (r=3457) |
| `fast-and-flavour-6e` | 1 adapt : momos végétariens vapeur (chou, courgettes, carottes), sans la sauce tomate ; kothey en `check` | Deliveroo |
| `momo-house-poissonniere-10e` (chaîne MoMo House) | 2 adapt : momos végétariens vapeur et kothey (champignons, chou, oignon), sans la sauce tomate-sésame | site officiel momo-house.fr |
| `momo-house-montmartre-2e` (chaîne MoMo House) | 2 adapt, même carte ; seconde adresse de l'enseigne selon Le Bonbon (28/07/2024) : à confirmer sur place | site officiel de l'enseigne |
| `lungta-tibet-13e` (food truck de la BnF) | 2 adapt : momos aux pommes de terre vapeur et frits, sans la sauce | site officiel lungta-tibet.com |

Notes Google lues sur les listes Google Maps le 05/12 (Tashi Delek 4,7/777 ; Bar à momos 4,7/656 ; Karma
4,7/719 ; Nirvana Dream 4,7/468 ; Fast & Flavour 4,9/742 ; MoMo House 4,7/1 116 et 4,6/608 ; Lungta 5,0/19).
Aucune indienne ou sri-lankaise n'a de plat principal `ok` ou `adapt`.

## Lieux lus sans plat principal possible (45)

Raisons dominantes : farce des momos végétariens non détaillée ou au fromage, tofu ou paneer ; sautés à la sauce
soja ou à l'œuf ; bouillons non précisés ; dal, currys et thalis à la tomate, au ghee ou à la crème ; dosas
servis avec sambar et chutneys.

Népalais et tibétains :
- Tashi Delek Paris, 14 rue Houdon (18e), Deliveroo https://deliveroo.fr/fr/menu/paris/18eme-abbesses/tashi-delek-paris-14-rue-houdon : momos et thukpa légumes au tofu, chow mein soja, riz sauté œuf-soja.
- Gechoe Momo, 265 rue du Faubourg Saint-Antoine (11e), https://gechoemomo.fr/ : momo épinards-fromage, paneer ; sautés (champignons, chou, pommes de terre, haricots verts au sésame) sans détail.
- La Cuisine de l'Himalaya, 44 rue du Faubourg du Temple (10e), https://cuisinehimalaya.com/la-carte/ : momos légumes sans farce détaillée ; dal à la tomate ; chow mein aux poivrons.
- Tibet Kitchen, 43 rue de Maubeuge (9e), Deliveroo https://deliveroo.fr/fr/menu/paris/9eme-opera/tibet-kitchen-43-rue-de-maubeuge : momo végé fromage et tofu ; sautés au tofu ; shoko sipsip (pommes de terre, ail) et paytsel (bok choy) à vérifier.
- New Sagarmatha, 2 rue François Mouthon (15e), https://restaurant-newsagarmatha.com/menu : tsel momo sans farce ; daal, saag, tarkari à vérifier ; korma, paneer.
- Kokonor, 206 rue Saint-Jacques (5e), https://menufans.com/place/kokonor-restaurant-tib%C3%A9tain-019b5782c0ff732cae38304d89b3ad7a : tse momo sans farce ; pak choï sauce légère, marmite de légumes à vérifier.
- Little Yak, 61 rue Quincampoix (3e), https://menufans.com/place/little-yak-019b62f21c4a75799351d65cde9fb458 : momos (entrée) sans farce ; chow mein soja ; nouilles légumes à vérifier.
- Mofé, 109 rue Quincampoix (3e) et Mofé Montmartre, 51 rue Ramey (18e), https://www.mofe.fr/menu?menu=menu : momo végétarien épinards-mozzarella ; sauces tomate-citron, arachide, coco.
- Un Jour à Lhasa, 312 rue Saint-Martin (3e), https://unjouralhasa.fr/menu/ : momos sans farce ou au fromage ; nouilles sautées (carotte, oignon, chou) à vérifier ; riz et thenthuk à l'omelette.
- Gawa, 21 rue du Roule (1er), TheFork https://www.thefork.fr/restaurant/gawa-r835716/menu : momo légume sans farce ; sautés soja-œuf.
- Potala Cuisine, 60 rue Quincampoix (4e), https://restaurantguru.com/POTALA-CUISINE-Paris/menu : pas de momo végétarien ; nouilles et soupe pak choï à vérifier.
- Joyaux du Tibet, 229 rue du Faubourg Saint-Martin (10e), https://restaurantguru.com/JOYAUX-DU-TIBET-Paris/menu : momo au bœuf seul ; shokho (pommes de terre au poivre du Sichuan) à vérifier.
- Royal Pokhara, même adresse, https://royalpokhara.fr/menu/ et TheFork : momo à la viande seul ; légume curry, daal tarka sans détail.
- Tibet Peace House, 227 rue du Faubourg Saint-Martin (10e), TheFork https://www.thefork.fr/restaurant/tibet-peace-house-r844822/menu : momo végétarien à l'emmental ; pomme de terre sautée (pomme de terre, piment sec), chou sauté, thenthuk végétarien à vérifier.
- Rivières d'Himalaya, 61 rue Claude Bernard (5e), https://rivieresdhimalaya.fr/fr/services : momos jhol et chilli seulement ; dall palak, allu govi à vérifier.
- Restaurant Buddha (Népalais et Indien), 13 rue Saint-Hippolyte (13e), https://restaurant-buddha.fr/fr/services : rubrique « Plats végans » (dahl palungo, chayu massala, kofta) sans détail (tomate, huile de moutarde ?).
- Phayul Tibet, 5 rue de la Grange Batelière (9e), Deliveroo https://deliveroo.fr/fr/menu/paris/9eme-opera/phayul-tibet-5-rue-de-la-grange-bateliere : momos « vegan » sans farce détaillée ; jhol et sauce frite.
- Shangrilla Tibet, 247 rue du Faubourg Saint-Martin (10e), Deliveroo https://deliveroo.fr/fr/menu/paris/paris-10eme-gare-de-lest/shangrilla-tibet-paris-10eme : momos légumes sans farce ; stir-fried vegetables à vérifier.
- Zambalha, 159 rue de la Convention (15e), https://zambalha.fr/ : momos épinards-fromage ; thenthuk végétarien (bouillon) à vérifier.
- Chez Momos Ménilmontant, 31 rue de Ménilmontant (20e), Deliveroo : tsel momo sans farce ; chowmein et riz à l'omelette.
- Himalayan Sherpa, 44 boulevard Voltaire (11e), TheFork https://www.thefork.fr/restaurant/himalayan-sherpa-r827585/menu : momo aux légumes sans farce ; dal tadka, thali à vérifier.
- Banak Cuisine du Tibet, 3 rue Pierre Larousse (14e), TheFork (carte du 27/10/2020) : tsé momos sans description.
- Nouilles Amala, 28 rue de la Cour des Noues (20e), https://www.nouillesamala.com/menu : marmite végétarienne au tofu ; nouilles danthuk végétarien (bouillon) à vérifier.
- Talai Lamo, 18 boulevard Exelmans (16e), https://www.talai-lamo.paris/menu : dechen (ravioles chou-épinard-carotte avec curry de haricots rouges non détaillé) et tsari végétarien à vérifier.
- Gang Seng, 40 rue Lepic (18e), https://menufans.com/place/gang-seng-019b6151a7e47313a2b8114684942187 : tsel momo au fromage frais ; nouilles sautées à vérifier.
- Pays des Neiges, 31 rue Guy Môquet (17e), Uber Eats : carte sino-tibétaine, momos (entrée) sans farce, sautés au soja, tofu.
- Ama, 1 rue de Cheroy (17e), TheFork (carte du 16/10/2023) : momo légume vapeur sans farce.
- Crazy For MoMo Anvers, 91 rue Marguerite de Rochechouart (9e), Deliveroo : même enseigne que la fiche du 17e, momos « veg » sans farce ; versions à la crème, au pesto, au beurre. Pas de seconde fiche.
- Mount Everest, 26 rue Lamartine (9e), TheFork : indien-népalais, dall tadka, légumes mixtes à vérifier.
- Dumplings and Noodles Népalaise, 2 rue du Tunnel (19e), https://dumplingsnoodles.fr/order/ : momos végétariens « garnis de légumes frais » sans détail ; thukpa et chowmin aux poivrons, riz sauté soja et maïs.
- Katmandou Café, 14 rue Bréguet (11e), http://www.katmandou.fr/menu_plats.html : indien, garnitures de légumes sans détail.
- Sangeet, 64 rue de la Glacière (13e), TheFork : indien-népalais, momos sans farce, daal à vérifier, vegetable massala à la tomate.

Indiens et sri-lankais végétariens (ou signalés comme tels) :
- Chennai Dosa, faubourg Saint-Denis (10e), 100 % végétarien, Uber Eats https://www.ubereats.com/fr/store/chennai-dosa/TqA8s5A_Uy-InbmCHsf-Ig : dosas, idlis, vadas avec sambar et chutneys ; ghee, paneer, curd rice aux graines de moutarde.
- Dosamaa, 10 rue Puget (18e), Deliveroo https://deliveroo.fr/fr/menu/paris/18eme-abbesses/dosamaa-10-rue-puget : rava dosa (graines de moutarde fréquentes), dosas au ghee ou au beurre.
- Sharma Ji, 16 rue Frémicourt (15e), TheFork : classé « végétarien » par Google mais sert poulet, poulpe, dorade.
- Vanaja Bhavan, 104 rue Saint-Maur (11e), TheFork : sri-lankais avec poisson, porc, poulet.

Indiens « vegan friendly » de Plantspack (classiques) :
- Dalmania, 16 rue Jouffroy d'Abbans (17e), https://paris.dalmania.fr/menu/ : menu du jour légumes-lentilles annoncé adapté aux végans, composition non publiée (à vérifier sur place) ; reste avec viande, paneer, tomate.
- Le Rajasthan, 61 rue du Couëdic (14e), https://lerajasthan-paris.fr/fr/services : « Légumes » sans description.
- Nirvana Inde, 6 rue de Moscou (8e), https://restaurant-indien-paris-nirvana.fr/fr/menu/la-carte : légumes sans détail, paneer, crème.
- Rajib Mahal, 86 boulevard de Charonne (20e), https://wiicmenu-qrcode.com/app/index.php?r=2189&c=38398 : légumes et dall sans détail.
- Maison Masala (17e), Deliveroo https://deliveroo.fr/fr/menu/paris/pereire-malesherbes/maison-masala : aloo gobi (chou-fleur, pommes de terre, petits pois, coco) et daal saag à vérifier.
- Village de l'Inde, 148 rue de la Pompe (16e), https://villagedelinde.com/menus-restaurant-village-de-linde-paris-16eme/ : dal tadka, aubergines.
- Raja's, 82 boulevard des Batignolles (17e), https://restaurantguru.com/Rajas-Paris/menu : aucun plat principal végétarien.
- Délice de l'Inde, 66 rue Legendre (17e), TheFork : dal tadka au ghee, sabzi sans détail, paneer.
- Les Délices du Kashmir Montparnasse, 19 rue du Départ (14e), TheFork (carte de 2020) : légumes sans détail.

## Lieux non lus ou écartés sans lecture

- Carte introuvable en texte (photos seules sur Restaurant Guru ou Restaurants de France, PDF en image, Wheree
  bloqué par une vérification Cloudflare non contournée) : Khawa Karpo (3 rue des Prêcheurs, 1er), Khawachen
  (3 rue du Plat d'Étain, 1er), Yeti Bar (20 rue des Halles, 1er), Lhassa (13 rue de la Montagne
  Sainte-Geneviève, 5e), Jatra (12 rue de Paradis, 10e ; Time Out le recommande, très végétarien selon des
  avis), Mandala (50 rue de Chabrol, 10e), OYA Nouilles (22 rue de Lancry, 10e ; fermé sur Uber Eats depuis le
  24/03/2025), Maison de l'Étoile (59 avenue de Suffren, 7e ; carte PDF illisible), Chez Céline (37 rue Léon
  Frot, 11e), Aha Momo (45 rue de Tourtille, 20e), Petit Restaurant Chaleureux (12 rue Hector Guimard, 19e),
  Trung trung karmo (1 rue Ballu, 9e ; fiche TheFork « plus disponible »).
- Cartes TheFork inexploitables (plats sans nom) : Jardin du Kashmir (60 rue Legendre, 17e), L'Étoile du
  Kashmir (1 rue des Batignolles, 17e). India Gate (Plantspack « vegan options ») non lu.
- Statut incertain : Khatag (68 rue Quincampoix, 3e) cité par le Petit Futé, absent des résultats Google, site
  ancien ; « Restaurant Traditionnel Tibétain » (boulevard Exelmans, 16e), fiche Google sans avis.
- Fermés : Lithang et Pemathang (5e) définitivement fermés sur Google ; Restaurant Franco-tibétain (318 rue
  Saint-Jacques) fermé temporairement ; Sangeetha (10e) fermé (déjà noté) ; MOMO KITCHEN (8 rue d'Alleray, 15e)
  fermé temporairement et italien.
- Hors périmètre : Juni (9 boulevard Richard Wallace, Puteaux), Taste of Tibet (Malakoff), Délices de
  l'Himalaya (Vanves), Namaste Himalaya (Les Lilas), Chez le Tibet (Pantin), Le Chemin d'Himalaya (Évry).
- Déjà vus ou écartés avant (non refaits) : Le Cuistot tibétain, Sonam, Momola, Joon, Crazy For MoMo 17e,
  Saravanaa Bhavan, Arya Bhavan, Krishna Bhavan, Le Petit Veg, Haweli House, Nagerkovil Arya Bhavan (×2), Apna
  Punjab, Station Krishna, Kaathal, Bowly Wood ; Hello Momo, Le Gange Durbar, Curry Leaves, Momo Tibet, Le Petit
  Tibet, Madras Bhavan.

## Sources

- Google Maps dans le navigateur intégré (onglet propre, sans connexion) : recherches « restaurant tibétain » et
  « restaurant népalais » par paires d'arrondissements (1er-4e, 5e-6e, 7e-8e-16e, 9e-10e, 11e-12e, 13e-14e,
  15e-16e, 17e-18e, 19e-20e), Neuilly-sur-Seine, Levallois-Perret, « momos » par secteur, « rue Mouffetard »,
  « restaurant indien végétarien » (Paris, La Chapelle, 11e-12e-20e, 13e-14e-15e), « dosa », « restaurant sri
  lankais ». Affichage limité (10 résultats par recherche). Après une vingtaine de recherches, Google a renvoyé
  une page « sorry » (erreur 429, vérification anti-robot) : non contournée, notes des fiches lues sur les
  listes obtenues avant.
- Plantspack : `research/sources/plantspack-pas-encore-vus.json` (Tashi-Delek, Chennai Dosa, Dalmania, Le
  Rajasthan, Kashmir, Nirvana Inde, Rajib Mahal, Sangeet, Maison Massala, Raja's, Village de l'Inde, Délice de
  l'Inde, India Gate).
- Guides : Sortir à Paris, restaurants tibétains (mis à jour le 20/10/2025)
  https://www.sortiraparis.com/en/where-to-eat-in-paris/restaurant/guides/227826-tibetan-restaurants-in-paris ;
  Le Bonbon, adresses de momos (28/07/2024)
  https://www.lebonbon.fr/paris/les-tops-food-et-drink/adresses-restaurants-momos-paris/ ; Time Out, Jatra
  https://www.timeout.fr/paris/restaurants/jatra ; Petit Futé (liste tibétain-népalais, page bloquée en 403).
- Plateformes et cartes : Deliveroo, Uber Eats et TheFork (lus dans le navigateur), sites officiels, menufans,
  Restaurant Guru, wiicmenu ; URL exactes dans chaque ligne ci-dessus et dans les fiches.
- Recherche de liens : DuckDuckGo (version HTML) dans le navigateur ; 2 WebSearch sur 10.

## Confiance sur l'exhaustivité

- Tibétains et népalais de Paris : bonne (environ 50 adresses recensées, croisées entre Google Maps par secteur,
  guides et plateformes). Limite : Google classe beaucoup de restaurants indo-népalais en « restaurant indien »
  (Everest, Himalaya…) ; ceux-là ne sont couverts que s'ils sortaient sur les recherches « népalais ».
- Indiens 100 % végétariens : bonne (la plupart étaient déjà en fiche) ; aucun nouveau n'a de plat possible.
- Neuilly et Levallois : aucun népalais ni tibétain trouvé (Juni est à Puteaux).
- 17 lieux restent sans carte lisible : une visite ou un appel pourrait révéler des momos à farce simple.
