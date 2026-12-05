# Catégorie : lieux Plantspack restants (pas encore sur le site au 5 décembre)

Bilan du 05/12/2026. Source de départ : `research/sources/plantspack-pas-encore-vus.json` (400 lieux : 13 `fully_vegan`,
1 `mostly_vegan`, 94 `vegan_friendly`, 292 `vegan_options`), hors catégories confiées à d'autres agents (pokés, chaînes
healthy, bols et salades à composer, népalais, tibétains, indiens, éthiopiens, Land&Monkeys, Veg'anne, crêperies,
italiens et pizzerias, libanais, japonais, maghrébins). Aucun brouillon d'un agent précédent n'existait (vérifié avec `ls`).

**Résultat : 1 fiche écrite (loumi-s-10e). Aucun autre lieu lu n'a de plat principal `ok` ou `adapt` ni de composition
conforme.**

## Sources

- Plantspack : les 400 fiches https://www.plantspack.com/place/<slug> (adresse, site, description, référence OSM),
  téléchargées le 05/12.
- OpenStreetMap : tags des 391 nœuds référencés par Plantspack (nom actuel, cuisine, adresse, site), via
  https://api.openstreetmap.org/api/0.6/nodes.json?nodes=... (utile pour voir les lieux remplacés).
- Spinach : fiches lues (carte relevée, note) https://spinach.guide/venues/le-cremieux-2846/ , /adn-montmartre-3127/ ,
  /unreve-3282/ , /dakawa-3603/ , /good-news-coffee-shop-3138/ , /juni-armenian-bakery-3391/ , /kini-2892/ ,
  /l-abreuvoir-3080/ , /la-table-de-colette-3337/ , /loui-s-corner-2926/ , /mon-square-restaurant-3123/ ,
  /popotes-assas-3494/ , /cafe-restaurant-suzanne-purple-food-233890/ , /buena-onda-ca-phe-3445/ ,
  /l-alsacien-republique-restaurant-bar-a-flammekueche-3151/ , /hilo-bowls-paris-saint-lazare-3574/ , /nissi-260888/ .
- Uber Eats (navigateur intégré, mode « à emporter », aucune connexion) : Loumi's Écuries, Label Ferme Godot de Mauroy,
  Gallika Sablons (Neuilly), Jovia, Koss, Prego, ADN Montmartre, Patati Patata, Sansé, HUBO Sandwichs,
  La Bonne Tradition, Le Marais Restaurant, Dadou, Sayly Brunch, Le Paradis du Fruit (Cergy, carte de la chaîne),
  The Cure (fermé sur Uber Eats depuis 2022).
- Sites officiels : https://www.ziaparis.com/menu , https://www.cafe-la-haut.fr/menu-1 , https://bigbangparis.fr/fr/services ,
  https://thefatbroccoli.com (CMS et PDF https://cms.thefatbroccoli.com/uploads/A4_MENU_JANV_26_002e381d51.pdf),
  https://www.labelferme.fr/nos-menus et /nos-restaurants , https://www.gallika.fr , https://www.hilofood.com ,
  https://www.atta-paris16.fr , https://wiicmenu-qrcode.com/app/index.php?r=3530&c=67012 (Bloomy),
  https://junibakery.com , https://bistrotjoolsparis.fr/fr/services ,
  https://cdn.website.dish.co/media/66/65/9884159/RESTAURATION-DEBONNAI.pdf (Le Débonnaire),
  https://www.louiscorner.fr/wp-content/uploads/2026/05/Carte-Louis-Corner.pdf ,
  https://latabledecolette.fr/fr/menu/nos-7-propositions , https://www.suzanne-montmartre.fr ,
  https://www.bouillon-chartier.com/la-carte/ , https://lebosquetparcfloral.fr/restauration/ ,
  http://www.come-paris.fr/s/CARTE-VITRINE-come-restaurants.pdf , https://www.canopypariseiffeltower.com/ ,
  https://www.monsquarerestaurant.com , https://www.valma.paris/menus , https://www.dadourestaurant.com ,
  https://www.pavillondescanaux.com/menus , https://cafedutci.wixsite.com/website , https://lamaisonduzerodechet.org/ .
- Recherche web : 7 WebSearch sur 10 (Le Crémieux, The Fat Broccoli, alliance3, Poppy, Gallika, Label Ferme, Chez Francis).
- **Google Maps : inutilisable.** Le navigateur intégré a reçu la page « trafic exceptionnel » (HTTP 429, vérification
  anti-robot) à deux essais ; rien n'a été contourné. Aucune note Google lue, donc `ratings: []` pour la fiche écrite.
  DuckDuckGo a aussi renvoyé une vérification anti-robot (abandonné).

## Fiche écrite

| id | type | Plats principaux ok + adapt | Source de la carte |
|---|---|---|---|
| loumi-s-10e | classique | 2 ok (formules A et B, salades à composer : quinoa, lentilles corail, concombre, champignons, olives, herbes, huile d'olive nature), 0 adapt | Uber Eats (store « Loumi's - Écuries », 11 rue des Petites-Écuries) |

Remarque : Loumi's est un bar à salades à composer, catégorie voisine de celle de l'agent « bols et salades » ; il figurait
dans ma liste Plantspack, d'où la fiche. Site loumis.fr hors ligne (404).

## Partie 1 : `fully_vegan`, `mostly_vegan`, `vegan_friendly`

### Déjà connus, non relus (DEJA_VUS.md et audits)

- Fermés : Apeti Segur, Café Ginger, Gangnam falafel, SAMAM (78 rue La Fayette), Pois Chic (68 rue de l'Ouest),
  Polichinelle (quai de Grenelle), Happiz (pizzeria, 5e), Sangeetha. Itadakizen (12 rue Pradier) : fermé temporairement.
- Écartés : Bakea (3 rue de Lancry, café sans plat salé), Boneshaker Donuts, La Vie Dirty Vegan Burgers Tolbiac
  (cuisine fantôme absente de Google), Si Si la Paillette (boutique de maquillage), Cedars et Mezaia (libanais),
  Vegan Culinary Tours (visites), laCrèma (glacier).
- Faubourg Diamant (`mostly_vegan`, « Paris, France ») : erreur de géocodage, c'est Faubourg Daimant (fiche
  faubourg-daimant-10e).

### Laissés aux autres agents

- Libanais : Al Boustan, Au Vieux Cèdre, Jeita, Kaslik, L'Artisan Libanais, L'Orient des Champs, La Cantine Libanaise,
  La Pause Libanaise, Liban Bienvenue, Man'Ouché, Mazmez, Mezzé de Beyrouth, Noura, Qasti Sharwarma, Rannouch,
  Saïdoune, Tilal, Zaytoon, et (d'après OSM) Thym-Thym, Topoly, Tasska (195 rue de Crimée).
- Indiens : atta (24 rue de la Tour, 16e, street food indienne), Chez Ami (13e, indien selon OSM), Chennai Dosa, Dalmania,
  Délice de l'Inde, L'Étoile du Kashmir, Le Jardin du Kashmir, Le Rajasthan, Les Délices du Kashmir, Maison Massala,
  New Balal, Nirvana, Raja's, Rajib Mahal, Sangeet, Village de l'Inde. Tibétain : Tashi-Delek.
- Pokés : Havana Poke & Sushi ; Hilo (4 rue de Laborde et 24 rue La Boétie : « poke bar », bols au tofu, falafels).
- Chaînes healthy : Cojean (6), EXKi (7), Le Pain Quotidien. Bols et salades : Bowl & Co, Twenty Peas.
- Italiens : Mozza & Co, Prima Verde (déjà dans le bilan crêperies-italiens).

### Lus, sans plat principal possible

- **Zia** (22 avenue de Tourville, 7e) : brunch ; avocado toast (avocat, citron vert, œuf), burritos (œufs, cheddar,
  guacamole), Dutch baby (pâte à l'œuf). Rien de vegan.
- **BigBang** (4 rue Gay-Lussac, 5e, coréen) : seuls l'assortiment de 3 champignons grillés et l'assortiment de légumes
  grillés sont sans viande (assaisonnement et 6 accompagnements non détaillés, `check`) ; ragoûts au tofu ou au soja.
- **Gallika** (37 rue de Châteaudun, 9e ; aussi 94 avenue Charles de Gaulle, Neuilly) : bol et pita à composer avec
  condiment obligatoire (tzatziki, houmous, caviar d'aubergines et poivrons, crème de feta) et recette obligatoire
  (échine de porc, poulet citron, ratatouille) : aucune composition conforme.
- **Label Ferme** (9 adresses, 2e, 8e, 9e, 10e, lun-ven midi) : salade à composer avec 2 « terroirs » obligatoires
  (fromages, charcuteries, poulet ou tomates séchées), version végétarienne avec 1 terroir obligatoire (fromage ou tomates
  séchées) ; soupes à la crème fraîche ; sandwichs avec fromage ou charcuterie. Rien de conforme.
- **Jovia** (5 rue Bourdaloue, 9e) : brunch avec poulet halal ; salade sur mesure avec protéine animale et « crémeux »
  (houmous, guacamole, feta, burrata) obligatoires. Seul vegan : chia pudding mangue (dessert).
- **Le Crémieux** (21 rue de Lyon, 12e ; écarté au premier passage) : carte relevée par Spinach (photo du 19/10) :
  protéine vegan au soja (bao, bowl, assiette, bagel), curry de haricots rouges (`check`, tomate possible). Rien de sûr.
- **Là-haut** (69 bd Vincent Auriol, 13e ; écarté à l'audit D) : menu de la semaine : bol vegan chawarma de chou-fleur
  (`check`, marinade et sauce non détaillées), bol aubergine au miso ; carte qui change chaque semaine.
- **Bloomy** (4 rue Jaucourt, 12e) : bentos japonais tous à l'edamame (soja), sauce au choix non détaillée.
- **ADN Montmartre** (14 rue Muller, 18e) : curry thaï (pâte de curry thaï : combava et souvent crevette), velouté du
  jour non détaillé ; le reste houmous, avocat, soja, cacahuète, tomate, œuf.
- **Prego** (108 rue de Miromesnil, 8e) : sandwichs « bijoux », tous tomate, mozzarella, thon ou charcuterie.
- **Le Paradis du Fruit** (chaîne, dont 2 place Saint-Michel) : carte de la chaîne (Uber Eats) : assiettes à composer avec
  3 « saveurs » presque toutes animales ou avocat, veggie burger au cheddar, avocat et tomate.
- **The Fat Broccoli** (22 rue Washington, 8e, végétarien) : lu (PDF de janvier 2026), mais une fiche
  the-fat-broccoli-8e a été écrite entre-temps par un autre agent : non touchée.

### Introuvables ou remplacés

- **alliance3** (112 avenue Jean Jaurès, 19e) : café « végétarien » sur OSM, aucune trace ailleurs (recherche web vide).
- **Poppy Paris** (2 rue Milton, 9e) : carte non publiée (Instagram seulement), absent d'Uber Eats.
- **Koss** (19 rue Godot de Mauroy, 9e) : sur Uber Eats, salade et plat du jour à composer sans liste d'options publiée,
  soupe du jour variable ; site koss-restaurant-bio.com mort. Carte incomplète, pas de fiche.
- **Babel** (3 rue Lemon, 20e) : hôtel Babel Belleville ; OSM nomme son restaurant « Ernest & Souad ». Aucune carte en ligne.
- **Le China / Chante!** (50 rue de Charenton, 12e, bar) : site lechina.eu en erreur 500, absent d'Uber Eats.
- **Chez Francis** (7 place de l'Alma, 8e) : brasserie classique (moules, black cod, nems au poulet), « plats végétariens »
  annoncés sans détail ; carte non trouvée.
- **La Gaufrerie** (5 rue Marie Stuart, 2e) : remplacée par le restaurant Rocambole (OSM).
- **La Maison du Dim Sum** (4 rue des Fossés Saint-Jacques, 5e) : remplacée par Hanami Ramen (OSM, japonais).
- **Ankka Boétie** (24 rue La Boétie, 8e) : remplacé par Hilo Bowls (OSM).
- Non lus : Komy Tofu et Snack de Chine (chinois, soja), Pause Bobun (3 rue Buffon, bo bun, déjà jugé trop faible à
  l'audit A), Noir (coffee shop), Doriimu, The Alley et Xing Fu Tang (bubble tea).

## Partie 2 : `vegan_options`

### Lus, sans plat principal possible

- @unrêve (28 av. Parmentier, 11e) : bao vegan à la sauce au maïs, soja.
- Good News (27 bis rue Mademoiselle, 15e) : chia bowl (petit-déjeuner) seulement.
- Juni (79 rue Daguerre, 50 rue Mouffetard, 5 rue d'Odessa) : JUNi vegan = lahmajun aux légumes (pâte tomate et poivron),
  servi avec houmous et citron ; sandwichs houmous, muhamara (noix, poivron).
- Kini (22 rue Cambacérès, 8e) et Dakawa (128 rue de Charenton, 12e) : coréens, bols et bibimbap au tofu.
- L'Alsacien République (9 rue René Boulanger, 10e) : flammekueche vegan aux lardons végétaux La Vie (soja) ou aux tomates.
- Loui's Corner (49 rue Bichat, 10e) : veggie burger (lentille corail, fromage végétal non précisé) servi avec salade à la
  vinaigrette œuf et moutarde.
- Suzanne (64 rue Lamarck, 18e) : assiette vegan du jour (`check`, change chaque jour) ; quinoa bowl aux poivrons,
  amandes et cacahuètes.
- Mon Square (31 rue Saint-Dominique, 7e) : curry de légumes vegan selon Spinach (`check`) ; carte PDF illisible.
- JOOLS (2 rue Pernety, 14e) : bowl de saison veggie au bouillon thaï (`check`) ; le reste viande ou fromage.
- Le Débonnaire (107 rue du Chevaleret, 13e) : veggie burger au cheddar et à l'avocat ; menu du jour « veggie ou vegan »
  non détaillé.
- La Table de Colette (17 rue Laplace, 5e) : menus dégustation « principalement végétal » sans détail de cuisson ;
  propositions en ligne de printemps (asperge blanche, rhubarbe, brocoli à la moutarde). `check` au mieux.
- Bouillon Chartier (Gare de l'Est) : spaghetti aux légumes, sauce non précisée ; reste viande et poisson.
- Le Bosquet (Parc floral, 12e, ouvert mer, sam, dim en hiver) : salades à la tomate et à l'œuf, plats carnés.
- Patati Patata (51 rue de Lappe, 11e) : toutes les pommes de terre au beurre et fromage râpé.
- Sansé (22 rue Moncey, 9e) : tapas ; tortilla aux œufs, poivrons, aïoli.
- HUBO (41 rue de Londres, 8e) : sandwich houmous au beurre de cacahuète.
- La Bonne Tradition (32 rue de Lyon, 12e) : sandwich houmous ; soupe et salade du jour non détaillées.
- Le Marais Restaurant (47 rue de Turbigo, 3e) : pizzas, burrata, viandes.
- Dadou (3 rue Saint-Bernard, 11e) : shakshuka (tomate, œuf), pitas à l'houmous et à l'œuf.
- Sayly (50 rue du Rocher, 8e) : brunch aux œufs et à l'avocat (déjà écarté à l'audit B).
- Côme Bourse (chaîne Côme, 6 adresses) : bowls « végétal » tous non (houmous, aubergine, edamame, tofu, avocat) ;
  la liste « composez votre recette » n'est pas sur la carte PDF. À l'agent des chaînes healthy.
- The Cure (34 rue Notre-Dame-de-Lorette, 9e) : seule carte trouvée de 2022 (amandes, noix, soja, dahl du jour). Statut
  actuel inconnu.
- Buena Onda Cà Phê (36 rue Keller, 11e) : recettes changeant chaque semaine, sandwich vegan au tofu (Spinach).
- Popotes (25 rue d'Assas) : bols à composer au tofu (Spinach) ; à l'agent des bols.
- L'Esprit Nouveau (hôtel Canopy, 16e) : « temporairement fermé » sur le site.

### Non lus faute de carte en ligne (Google bloqué, pas de site ou site sans carte, absent d'Uber Eats)

Au Rocher de Cancale, Bistro des Lettres (site sans carte), Brasserie Wepler (site 503), Brouillon (404), Café Contresort
(403), Café de la Maison du Zéro Déchet (pas de carte), Café des Petits Frères, Café du théâtre de la Cité (surtout
végétarien, carte non publiée), Champion (linktree sans carte), Charivari Café, doma cuisine maison, Fraîcheur & Tradition,
Fruity Café, Habile, Ici Librairie (Apapacho Café, 403), L'Abreuvoir (Spinach : « bun » vegan récurrent, plats non listés),
L'insomniac, La Grille Montorgueil, La Royale, Laouz, Le Bistro d'Avron, Le Bistrot de la Tour, Le BM café d'Émile et Rosa,
Le Boétie, Le Canon des Gobelins, Les Deux Savoie, Macéo (page carte vide), Méditerranée, Mokoloco, Monsieur Bleu (domaine
introuvable), O'Chodron, Pavillon des Canaux (assiette végétarienne au brunch et plat du jour sans détail), Sofiane,
Ten Belles et Yellow Tucan (cafés, carte salée non publiée), Valma (menu de la semaine en image), Wanted Café, Ayahuma
(argentin), Barapates, Bagel and Cream, Sammy & Joe, Sando Club (site en erreur), Restaurant universitaire de la Barge
(CROUS, menu du jour). Déjà vus : La Recyclerie, Le Café d'Ithaque, Soeurs (fermé), Trombone, Au Dé 12.

### `vegan_options` écartés au tri (non lus), par raison

- Glaciers, desserts, pâtisseries : Amorino (4), California Bliss, Gérard Taurin, Tomo.
- Bubble tea, thé, matcha : Crea tea, Gong Cha, KOI Thé Montorgueil, Sweetea's, TeaYammi, Yi Fang Tea, Shodai Matcha,
  Factory (Poketea Factory).
- Bars et pubs : Armand, Le Dernier Bar avant la Fin du Monde, Les Cuivres, Sushi Bar, Yum Sake Bar, Frog XVI,
  The Frog & Rosbif, Sogoosto (bar italien), Café Odilon (pub pizza).
- Pokés : Pokawa, Poke House, Poke Sayori, Poke Star, WePok, O31.
- Chaînes healthy et sandwicheries de chaîne : Cojean, Jour Batignolles, Pret A Manger (3), Chipotle, Pomme de Pain
  (sandwich « Champêtre Andalou », poivron probable), Sushi Shop (2).
- Bols et salades à composer : Compose, Smart Bowls.
- Burgers, kebabs, turcs : Bioburger (2), HD Diner, PNY Burger, Tasty Burger, Clint, Chicken Spot, Chawarma (burgers selon
  OSM), Mangez et cassez-vous!, Berliner les Halles, Enzo Dürüm, Impact Berliner Kebap, Munich Kebab, Istanbul, Basis,
  Black Pide, Royal, Chez les deux amis (kurde, express).
- Pizzerias et italiens : Auberge de Venise, Bianco, Brutti & Cattivi, Caffe Vito, Cafe Campana, Fabbrezza, Il Barone,
  La Mia pizza, Le Papagallo, Marcus Pizze Amore, Maria (César), Martha Pizze Amore, Mast', Piacere, Pizza Julia,
  Soho Trattoria, Allegria, Mon Loup, Restaurant 17 (la plupart déjà lus par l'agent crêperies-italiens).
- Crêperies : Au P'tit Crêpe, Au Phare de Saint-Lazare, Bisous Crêperie, Breizh Café, Cantina, Chez Nicos,
  Crêperie Les Cormorans, Crêperie Montorgueil, La Crème de Paris, La Crêperie de Josselin, Le P'tit Breton,
  Le Petit Josselin.
- Libanais, israélien, proche-orient : Al Assil, Chez Elie, Chez Hanna, Libshop, Sama Beyrouth (fiche existante), Nissi.
- Indiens : India Gate, Koh-E-Noor, Mathura, Singh, SHERA.
- Japonais : Don Yoku, Edo Sushi, Hoki Sushi, Ichiban, Juji Ya, Kodawari Ramen, Kyoto, Miyako, Muto Donburi, Okayama,
  Oko Sushi, Omusubi Gonbei, Osaki sushi, Otakuni, Petit Naka, Sakura, Toto Sushi, Tsubame, Le Petit Harajuku, Koko,
  Koto-Koto (bento), L'atelier Sando, Ramen Wang.
- Maghrébins : Au Couscous des Batignolles, Eddar (tunisien), Le Paradis du Couscous, Le Touareg, Villa Mimouna, Le Tais
  (couscous), Mama Nissa (algérien).
- Pho et vietnamiens (soja, citron vert) : Au Vietnam (déjà écarté), Banemi, Banh-Mi Angela, Bò-bún gourmand, Bo'Bon,
  Bol, Bolkiri, Bún Caphê, Bon Do, Delices viet, Hanoi Ca Phe Bercy, Pho 144, Pho 168, Pho 520, Pho Saigon,
  Pho Saint-Martin, Thuy, Maison My, Mithé, Monts & Rizières, Mister Loc Lac, We Cantine, Thai Viet Gourmet.
- Thaï, cambodgien, laotien (citron vert, cacahuète, soja) : Jinchelin Thai, Ma Cantine Thai, Paya Thai Aligre,
  Suan Thai, Thaï de l'Isly, Up Thaï, Mimi, Mme Shawn, Kunchapai, Panangkai, Kheak & Véro, Le Cambodge 17, Luangpra.
- Chinois (soja) : 890 (sichuanais), Asia Story, Chez Nanchang, Chongqing Noodle, Délices de Qingdao, Fondue Dragon,
  Jixiao's Buns, La Taverne de Zhao, Le Céleste Gourmand, Le Comptoir de Wuhan, Les Stars du Ravioli, Maison nouilles 12,
  Miam-Miam Cool, Shifu, Tang Frères Gourmet, Temple Céleste, Trois Fois Plus de Piment, ZG Biangbiang, Quatre Amis,
  Pâtes dansantes (nouilles chinoises), Yamiyami, Lim sept, Shin Ye, Pathya.
- Coréens (soja, gochujang) : Baby Gam, Dochilak (2), Haengbok, Hwaro, Jjin, K-chimaek, K-Town, La Bibimerie,
  Little Korea, Kiwa.
- Indonésiens (cacahuète, soja) : Djawa, Rempah Indonesia.
- Africains et afro-asiatiques (arachide, plantain, tomate) : BMK Paris-Bamako, Bomaye, Mam'Ayoka Pajol,
  Ose African Cuisine, Savane & Mousson.
- Latino et péruviens (maïs, avocat, citron vert) : Bocamexa, Soberano, Yora (2).

## Confiance sur l'exhaustivité

Bonne pour la liste Plantspack elle-même : les 108 lieux `fully_vegan`, `mostly_vegan` et `vegan_friendly` sont tous
classés (déjà connus, laissés aux autres agents, lus, remplacés ou introuvables), et les 292 `vegan_options` sont soit
lus, soit écartés au tri avec une raison. Moyenne sur la lecture des cartes : sans Google Maps (bloqué) ni recherche
libre, une quarantaine de bistrots et cafés `vegan_options` n'ont pas de carte lisible en ligne ; vu le résultat des
bistrots lus (aucun plat sûr sur une vingtaine), le risque d'avoir manqué un plat conforme y est faible mais non nul.
Les notes Google n'ont pu être lues pour aucun lieu.
