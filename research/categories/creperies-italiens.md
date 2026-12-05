# Bilan catégories : crêperies, italiens et pizzerias

Date : 5 décembre 2026. Méthode : sondage d'abord (consigne `AGENT_CATEGORIE.md`, variante « catégories classiques très
nombreuses »). Règle d'arrêt : si moins d'un lieu lu sur dix a un plat principal `ok` ou `adapt` (ou un plat à
composer conforme), arrêt après 15 lieux lus. Travail fait en deux passages : un premier agent (coupé par une limite
d'usage, sans Google Maps) puis un second qui a repris son bilan, fait les recherches Google Maps et lu les nouveaux
lieux trouvés.

**Résultat : aucune fiche écrite. Les deux catégories sont arrêtées au sondage.**

- Crêperies : 17 lieux lus (dont 8 qui affichent une offre vegan ou ressortent sur « crêpe vegan »), 0 plat principal
  `ok` ou `adapt`. Meilleurs plats : `check` (Chez Maxence, GALETTE, Culture Crêpes).
- Italiens et pizzerias : 19 lieux lus (presque tous signalés avec une offre vegan), plus 4 déjà vus avant (East Mamma,
  Big Love, Papa Mia, Golosino), 0 plat principal `ok` ou `adapt`.

## Pourquoi ces catégories ne rendent presque rien

Crêperies : la galette classique est cuite et finie au beurre, et les rares galettes marquées vegan reposent sur un
exclu : crème de soja (Chez Germain), avocat (Gigi), houmous au citron (Goéland d'Aligre, La Crêperie Soufflot),
tofu (Breizh Café). Les galettes « veggie » ou « végé » des crêperies classiques ont toutes de l'œuf, du fromage ou
de la crème, souvent avec tomate ou poivron (La Veggé de La Charrette à Crêpes : tomates). Les deux seules galettes
sans produit animal écrit (Poti dans l'sas ! chez GALETTE, galette composée chez Chez Maxence) ne sont pas marquées
vegan et restent `check` : beurre de cuisson, garnitures confites ou poêlées probablement au beurre. Aucune carte lue
ne propose une galette écrite vegan aux champignons, oignons, épinards ou poireaux.

Italiens et pizzerias : presque toutes les pizzas vegan sont à la sauce tomate (marinara, margherita vegan) et
chargées d'aubergine, de poivron ou de tomates cerises ; les rares bases blanches ont un fromage végétal ou un
parmesan végétal jamais détaillé (`check`), ou du jambon végétal et du pesto de pistache. Les pâtes sont souvent
fraîches (œufs) ; les spaghetti aglio e olio, quand ils existent, ne sont pas marqués vegan (`check`, parmesan ou
beurre possibles) ou ne sont qu'un accompagnement (PEZZO). Aucun risotto vegan écrit sur une carte lue.

## Sources

- **Google Maps** (navigateur intégré, second passage, 7 recherches, liste « affichage limité » de 10 à 16 résultats
  chacune) : « crêpe vegan paris », « galette vegan paris », « crêperie vegan paris », « pizza vegan paris »,
  « pâtes vegan paris », « restaurant italien vegan paris », « pizzeria végétalienne paris ». Les recherches « pâtes
  vegan » et « pizzeria végétalienne » ne renvoient que des restaurants vegan déjà sur le site. La huitième recherche
  (« pizza vegan Neuilly-sur-Seine ») a déclenché la page de contrôle de Google (HTTP 429) : arrêt de Google Maps, onglet
  fermé. Fiches Google lues : Culture Crêpes, Crêperie La Belle Bio, GALETTE, Chez Maxence, La Charrette à Crêpes,
  PEZZO, Naturale, Ottobre.
- Recherche web : 7 par le premier passage (« crêperie galette vegan Paris », « pizzeria vegan Paris 2026 »,
  HappyCow crêperies et pizzerias de Paris, Culture Crêpes), 5 par le second (Culture Crêpes sur les plateformes,
  Chez Maxence, Neuilly et Levallois, Livio, pizzeria 100 % vegan).
- HappyCow (fiches) :
  https://www.happycow.net/reviews/chez-germain-paris-152127 ,
  https://www.happycow.net/reviews/culture-crepes-paris-403761 (et ?page=2),
  https://www.happycow.net/reviews/creperie-gigi-paris-469248 ,
  https://www.happycow.net/reviews/les-embruns-paris-485777 ,
  https://www.happycow.net/reviews/breizh-cafe-paris-207439 ,
  https://www.happycow.net/reviews/creperie-le-goeland-daligre-paris-219866 ,
  https://www.happycow.net/reviews/la-creperie-paris-241111 ,
  https://www.happycow.net/reviews/coffee-crepes-paris-139088 ,
  https://happycow.net/reviews/crepe-de-la-joie-paris-59591 ,
  https://www.happycow.net/reviews/marcus-pizze-amore-paris-229169 ,
  https://www.happycow.net/reviews/martha-pizze-amore-paris-369374 ,
  https://www.happycow.net/reviews/la-mia-pizza-paris-213887 ,
  https://www.happycow.net/reviews/simonetta-paris-392491 ,
  https://www.happycow.net/reviews/pizza-wawa-paris-445804 ,
  https://www.happycow.net/reviews/masa-madre-paris-424860 ,
  https://www.happycow.net/reviews/u-fraulino-paris-102230 ,
  https://www.happycow.net/reviews/the-village-terrazza-paris-327407 ,
  https://www.happycow.net/reviews/happiz-paris-149572 , https://www.happycow.net/reviews/happiz-paris-100374 ,
  https://www.happycow.net/europe/france/neuilly-sur-seine/print
- Spinach : https://spinach.guide/cities/paris/venues/ (crêperies et pizzerias du classement vegan),
  https://spinach.guide/venues/culture-crepes-3350/ , https://spinach.guide/venues/pizzeria-little-babel-3324/ ,
  https://spinach.guide/venues/oliver-pizza-by-ay-simo-3181/ , https://spinach.guide/venues/pizzeria-cordial-3205/ ,
  https://spinach.guide/venues/rebalto-pinseria-266915/ , https://spinach.guide/venues/salve-regina-trattoria-268402/
- Plateformes de livraison (second passage) : Uber Eats
  https://www.ubereats.com/fr/store/culture-crepes/z7IqA5mfRJW9_lmO0I7Acw et Deliveroo
  https://deliveroo.fr/fr/menu/paris/paris-6eme-quartier-odeon/culture-crepes/ (aucune galette vegan dans les deux).
- Guides 2026 : Le Bonbon, « crêperies à Paris » (mis à jour le 16/10/2026)
  https://www.lebonbon.fr/paris/pepites/creperie-a-paris/ ; Sortir à Paris, « galette bretonne » (mis à jour le
  03/02/2026) https://www.sortiraparis.com/en/where-to-eat-in-paris/restaurant/guides/207886-breton-galette-paris .
  Aucun des deux ne signale de galette vegan.
- Plantspack (`research/sources/plantspack-pas-encore-vus.json`) : 7 crêperies et une vingtaine d'italiens marqués
  « vegan options » ou « vegan friendly ». Ce sont des imports OpenStreetMap non vérifiés, sans plat cité ; les
  sites officiels trouvés ont été lus (Bianco, Pizza Julia, Brutti & Cattivi, Fabbrezza, Auberge de Venise, Zia,
  Mozza & Co, Soho Trattoria, Breizh Café, Le P'tit Breton, Marcus, Martha, La Mia Pizza).

## Crêperies lues (17), aucune avec un plat possible

| Lieu | Adresse | Carte lue | Meilleur plat et raison |
|---|---|---|---|
| Chez Germain | 33 rue Saint-André des Arts, 75006 | https://www.chezgermain.fr/fr/menu | Galettes vegan Chiara (pomme de terre, champignons, crème soja miso) et Diane (champignons, poireaux braisés, crème soja) : soja, `no` |
| Crêperie Gigi | 4 rue de la Corderie, 75003 | PDF « hiver 2026 », http://www.gigi-restaurant.fr/menu.php | Galette « Vegan » 14 € : fauxmage de cajou, légumes sautés, avocat, oignon rouge, graines de sarrasin, coriandre. Avocat (élément principal), légumes non précisés : `no` |
| Le Goéland d'Aligre | 10 place d'Aligre, 75012 | HappyCow seulement (site business.site disparu) | Galette vegan « La Libanaise » au houmous : citron, `no` |
| La Crêperie (Soufflot) | 12 rue Soufflot, 75005 | HappyCow seulement (avis jusqu'à août 2026) | Une seule galette vegan, légumes et houmous : citron, `no` |
| Breizh Café (chaîne, 9 adresses à Paris, plus Neuilly) | 14 rue des Petits Carreaux, 75002, etc. | https://medias.breizhcafe.com/Menus_FR/Menu_Food_Paris_Nov_FR.pdf | Aucune galette vegan ; seule la salade Breizh Café (galette, tofu, sauce sésame) est sans produit animal : soja, `no` |
| Les Embruns | 8 rue de Lyon, 75012 | https://lesembrunsparis.fr/assets/docs/carte-les-embruns.pdf | Plus de galette vegan (La Veggie : œuf, emmental) ; HappyCow note qu'elle n'est plus végétarienne depuis nov. 2025 |
| Le P'tit Breton (2e, 9e, 14e) | 12 rue de Port-Mahon, 5 rue Notre-Dame-de-Lorette, 6 rue Brézin | https://www.leptitbreton-creperie.com/menu | 16 galettes, toutes avec œuf, fromage, viande ou crème |
| Brutus (17e, 14e, Marais, Château d'Eau, Levallois) | 99 rue des Dames, 28 rue de la Gaîté, etc. | https://www.brutus-creperies.com/menu | 9 galettes, toutes animales |
| Tanguy | 15 rue de l'Échiquier, 75010 | http://www.tanguy-crepes.fr/menus-carte/ | Toutes les crêpes de blé noir finies au beurre cru demi-sel ; aucune vegan |
| La Belle Ronde | 19 rue Daguerre, 75014 | https://www.labelleronde.com/fr/le-menu-crepes/ | 18 galettes, toutes animales (Forestière : emmental ; Castaneda : guacamole, asperges, gouda) |
| Crêperie Paris-Montparnasse (de Pontivy) | adresse non lue | https://www.creperie-paris-montparnasse.fr/menu/galettes/ | Breizh Veggie (épinards, tomates, champignons, poireaux, pomme de terre) : tomate, non marquée vegan, `no` |
| Galette Café (1er et 7e) | 54 rue de l'Arbre-Sec ; 2 rue de l'Université | https://galettecafe.fr/saint-germain/carte | 4 galettes « VÉGÉ », toutes au fromage ; poêlée de légumes : poivrons et emmental |
| Coffee Crêpes | 24 quai du Louvre, 75001 | HappyCow ; site coffeecrepes.fr mort | Galettes vegan à la saucisse végétale, à la mozzarella vegan et tomate : `no` ou `check`. Fermeture signalée en avril 2026, avis de sept. et oct. 2026 : statut incertain. Déjà écartée par l'audit zone A |
| Culture Crêpes | 26 rue Saint-André des Arts, 75006 | Uber Eats et Deliveroo (cartes complètes, aucune galette vegan) ; site culturecrepes.fr mort (« virtual host not found ») ; HappyCow et Spinach | La carte vegan existe seulement sur place, « à demander » (avis HappyCow) ; galette Billie Eilish « seulement des légumes » (avis d'août 2025), composition non écrite. Au mieux `check`, carte vegan non lue. Google : 4,3 (1 083 avis), 38 avis citent « vegan » |
| GALETTE, crêperie gourmande (nouveau, Google Maps) | 18 rue Biot, 75017 | PDF du 27/10/2026, https://www.creperiegalette.com/_files/ugd/6447c4_e146a2ae9f584ed89cdbf889b8c26e43.pdf | Poti dans l'sas ! 13,50 € : potimarrons rôtis, fondue d'oignons, pickles d'oignons rouges, sauce à l'ail confit. Rien d'animal écrit, mais non marquée vegan : beurre de cuisson et sauce à l'ail à vérifier, `check`. Les 5 autres galettes sont animales |
| Chez Maxence (nouveau lu) | 52 rue Legendre, 75017 | PDF de 12 pages, https://v2cdn0.centralappstatic.com/file/3b2f64d42d644beb986f55a316eb60a0.pdf (page https://chezmaxence.fr/fr/menu/notre-carte) | Rien de marqué vegan. « Spéciale composée » (galette de sarrasin 6,50 € + garnitures au choix : pomme de terre, oignon confit, champignons persillade, poireau, épinard, endive caramélisée, courgette) : plat à composer, mais galette et garnitures confites ou poêlées probablement au beurre, `check`. Spéciale végétarienne : emmental, aubergine |
| La Charrette à Crêpes (4e, 6e, nouveau, Google Maps) | 19 rue Ferdinand Duval, 75004 ; 1 rue du Four, 75006 | https://www.lacharretteacrepes.fr/ | Galettes « sans gluten, sans lactose » ; La Veggé (tomates, pommes de terre, champignons, olives) : tomate, `no` ; les 4 autres animales |

Fermée : Crêpe de la Joie (4 rue du Fer-à-Moulin, 5e, fermée en 2020 selon HappyCow).

## Italiens et pizzerias lus (19), aucun avec un plat possible

| Lieu | Adresse | Carte lue | Meilleur plat et raison |
|---|---|---|---|
| Marcus Pizze Amore | 4 rue Bichat, 75010 | https://marcusparis.com/home/carte-des-plats | 8 pizzas véganes, 7 à la sauce tomate ; Tartufo (crème de truffe, mozzarella végétale, roquette, champignons, gondino) : fromages végétaux non précisés, `check`. Pas de pâtes |
| Martha Pizze Amore | 48 rue Richard Lenoir, 75011 | https://marthapizzeamore.com/carte/ | Pâtes véganes Ai Funghi (crème de champignons, olives, parmesan végétal) et Al Tartufo (tagliatelles à la truffe, champignons sautés, parmesan végétal) : `check` (sauce et parmesan végétal non précisés) ; pizzas véganes à la tomate ou à l'aubergine, Bianca au jambon végétal et pesto de pistache |
| Pizza Julia | 43 rue de Charenton, 75012 | https://pizzajulia.fr/menu | 5 pizzas véganes, toutes avec aubergines, poivrons et tomates cerises |
| Brutti & Cattivi | 6 rue du Surmelin, 75020 | https://bruttiecattivi.com | Las Vegan : sauce tomate, poivrons, tomates confites |
| Bianco | 60 rue Montorgueil, 75002 | PDF « Carte des plats », biancoparis.com | Rien de marqué vegan ; pâtes fraîches ; seule la pizza Bianca (ail, origan, huile d'olive, 8 €) est végétale, conseillée par le chef en accompagnement |
| Auberge de Venise | 2 rue de la Bastille, 75004 | https://www.aubergedevenisebastille.fr/menus-carte/ | Vegan Marinara : sauce tomate. Spaghetti aglio e olio (11,90 €) non marqués vegan alors que la marinara l'est : `check` |
| Fabbrezza | 45 rue des Cinq Diamants, 75013 | PDF « menu mai 2025 », fabbrezza.fr/menu | Rien de marqué vegan ; marinara à la tomate |
| u Fraulino | 25 rue Montgallet, 75012 | HappyCow (carte du site en JavaScript, illisible) | Pizza Vegana : tomate, aubergine, courgette, poivron |
| Simonetta | 32 quai de la Marne, 75019 | HappyCow | Pizza vegan retirée (avis 2024 et mars 2026) ; une salade vegan seulement |
| La Mia Pizza | 19 rue Mouton Duvernet, 75014 | HappyCow (oct. 2026), Spinach | Margherita vegan (tomate) ou pizza à composer sur base tomate, mozzarella Violife |
| Pizza Wawa | 35 rue Saint-Honoré, 75001 | HappyCow (nov. 2026) ; site pizzawawaparis.com mort | 2 pizzas vegan au fromage végétal non précisé (épinards) : `check` au mieux, carte non lue |
| Pizzeria Little Babel | 10 rue Saint-Paul, 75004 | Spinach | Menu non marqué ; rigatoni alla Norma « à adapter » (aubergine, tomate) |
| Oliver Pizza by Ay-simo | 86 rue Jean-Pierre Timbaud, 75011 | Spinach ; carte en ligne vide | Une pizza vegan, composition non publiée |
| Pizzeria Cordial | 151 rue de Crimée, 75019 | Spinach | Vegan 8,90 € : sauce tomate, poivrons, maïs, tomates cerises |
| Rebalto Pinseria | 49 rue Mouffetard, 75005 | Spinach | Pinsa vegan courgette et aubergine |
| PEZZO (nouveau, Google Maps « pizza vegan » et « italien vegan ») | 49 rue Montorgueil, 75002 | https://pezzoparis.fr/fr/services | Rien de marqué vegan ; pâtes et pizzas toutes avec fromage, viande ou tomate ; linguine ail, huile, piment seulement en accompagnement d'un plat de viande |
| Naturale (nouveau, Google Maps) | 40 bis rue du Faubourg Poissonnière, 75010 | https://naturale-paris.fr/menu | Rien de marqué vegan ; pucce, pizzas, lasagnes et gnocchi tous au fromage ou à la viande ; potiron et pommes de terre rôtis vendus au poids en antipasti seulement |
| Ottobre Pizzeria (nouveau, Google Maps) | 2 rue Marie et Louise, 75010 | https://www.ottobre-pizzeria.com/menu/ | Rien de marqué vegan ; pâtes à la tomate, alla Norma (aubergine) ; seule la pizza Vegetariana est dite végétarienne, composition non détaillée sur la page lue |
| Livio (Neuilly) | 6 rue de Longchamp, 92200 | HappyCow seulement (carte introuvable : livio.fr n'existe pas) | Seul plat vegan cité : pâtes sans œufs aux tomates séchées et à l'ail : tomate, `no` |

Déjà vus avant ce travail : East Mamma et Big Love (groupe Big Mamma, aucun plat principal), Papa Mia (Levallois,
tagliatelles aglio e peperoncino en `check`), Golosino (Levallois, seule la focaccia).
Fermés : Masa Madre (11e, octobre 2026), The Village Terrazza (14e).

Hors catégorie mais à signaler : Happiz (9 rue Monge, 5e, pizzeria végétarienne déjà classée « Incertain » par
l'audit zone A) ressort en tête de « pizza vegan paris » avec des horaires (« ouvre à 18:30 »), mais un avis HappyCow
du 9 octobre 2026 annonce la fermeture fin octobre 2026. Statut toujours incertain, rien de changé.

## Lieux non lus et pourquoi

- Google Maps coupé par la page de contrôle (HTTP 429) après 7 recherches : pas de recherche par arrondissement, ni
  pour Neuilly et Levallois (pour ces deux villes : HappyCow, Plantspack et l'audit Levallois).
- Crêperies trouvées sur Google Maps (« crêpe vegan paris ») sans offre vegan connue, non lues une fois la règle
  d'arrêt atteinte : La Crème de Paris Notre-Dame (1 quai Saint-Michel, 5e), Crêperie Arty Caffé (176 rue de Rivoli,
  1er), Armelle (7 rue Saint-Marc, 2e, et 11e), Crêperie Little Breizh (11 rue Grégoire de Tours, 6e), La Crêperie
  Française (37 rue Dauphine, 6e), La Petite Bouclerie (33 rue de la Harpe, 5e), Creperie Parisienne (18 quai du
  Louvre, 1er). Crêperie La Belle Bio (49 rue de Paradis, 10e) : carte seulement sur Facebook, non lue.
- Autres crêperies non lues (aucune offre vegan connue) : Cœur de Breizh (4e, 9e, 14e, carte en images), Crêperie
  Suzette, Rond, Patakrep, Crêperie Brocéliande, Galetezen, BléNoir Auguste, Lulu la Nantaise, Chez Yannick, Josselin
  et Petit Josselin, Les Cormorans, Crêperie Montorgueil, Au P'tit Crêpe, Bisous Crêperie.
- Italiens trouvés sur Google Maps, non lus : PEPPE Pizzeria (11 rue Étienne Marcel), Made in Italy (3 rue du
  Commandant Rivière, 8e), Pratolina (11 bd de Bonne Nouvelle), Su Misura by Ciro (22 av. Rapp, 7e, sans gluten),
  Gruppomimo (chaîne, déjà écartée à Paris et à Levallois).
- Salve Regina Trattoria (103 rue des Haies, 20e) : Spinach cite raviolis, risotto et lasagnes « aux légumes » vegan,
  mais le site est vide.
- Restaurants Big Mamma non encore vus (Pizzeria Popolare, Mamma Primi, Pink Mamma, Ober Mamma, La Felicità,
  Libertino, Circus) : la carte en ligne n'a pas répondu ; les deux déjà vues n'ont aucun plat principal.
- Plantspack, italiens sans site trouvé ou hors sujet : Il Barone (site mort), Soho Trattoria (site mort), Sogoosto,
  Piacere, Le Papagallo, Allegria, Prima Verde, Caffe Vito, Café Campana, Pâtes dansantes, Barapâtes, Maria,
  Polichinelle, Mon Loup ; Zia (brunch, pas italien) ; Mozza & Co (bar à mozzarella).
- Chaînes Pizza Cosy, Del Arte, Domino's : cartes non lues (pages introuvables ou sans plats).

## Pistes pour un passage ultérieur

1. **Culture Crêpes** (6e) : la carte vegan n'existe que sur place. Si la galette vegan aux légumes (Billie Eilish)
   n'a ni crème ni fromage végétal et que la pâte vegan est cuite sans beurre, ce serait `ok`.
2. **Chez Maxence** (17e) et **GALETTE** (17e) : demander si la galette peut être cuite à l'huile et si les
   garnitures (oignon confit, champignons persillade, potimarron, sauce à l'ail confit) sont sans beurre ni crème.
3. **Ora!Pasta** (49 rue Camille Pelletan, Levallois) : ouverture annoncée le 17 décembre 2026 (audit Levallois).
4. Les pâtes aglio e olio des italiens classiques (Auberge de Venise, Papa Mia) : à confirmer par téléphone
   (pâtes sèches, sans parmesan ni beurre) ; en l'état, `check`.

Confiance sur l'exhaustivité : faible pour un recensement complet (Google Maps limité à 7 recherches avant le
blocage, pas de passage par arrondissement), mais bonne sur la conclusion du sondage : 36 lieux lus (plus 4 déjà
vus), aucun plat principal conforme ou adaptable, pour des raisons de recette qui se répètent (beurre et crème des
galettes, tomate et fromage végétal non précisé des pizzas, pâtes fraîches aux œufs).
