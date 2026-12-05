# Audit zone A : Paris 1er à 7e (75001 à 75007)

Audit du 4 décembre 2026 (fin le 5 au matin). Objectif : vérifier que tous les restaurants, cantines et cafés salés vegan ou végétariens ouverts de la zone ont une fiche, et traiter les pistes « jamais lues » de DEJA_VUS.md. 19 WebSearch utilisées sur 25.

## Sources consultées

1. **Google Maps** (navigateur intégré, aucun compte, pas de bannière cookies affichée, « affichage limité » d'environ 16 à 20 résultats par recherche) : pour chaque code postal 75001 à 75007, les trois recherches « restaurant végétarien 750XX », « restaurant végétalien 750XX » et « vegan 750XX » (ex. https://www.google.com/maps/search/vegan+75001), liste défilée jusqu'au bout ; puis fiche Google de chaque nouveau candidat et des pistes.
2. **Plantspack** : page ville https://www.plantspack.com/vegan-places/france/paris et sa source de données https://www.plantspack.com/api/places/light?country=france&city=paris (538 lieux, coordonnées et niveau vegan). Chaque lieu a été rattaché à son arrondissement par point dans polygone (contours https://opendata.paris.fr/api/explore/v2.1/catalog/datasets/arrondissements/exports/geojson). Fiches lues : /place/veg-anne-by-anne-dorcay-paris, /place/love-juice-bar-france, /place/le-cafe-d-ithaque-paris, /place/land-and-monkeys-paris, /place/faubourg-diamant-paris, /place/wild-the-moon-paris-5 et les « vegan friendly » de la zone.
3. **Spinach** : https://spinach.guide/cities/paris/venues/ (400 lieux les mieux notés, avec étiquette 100 % vegan / végétarien / options), https://spinach.guide/cities/paris/fully-vegan/, les 106 fiches vegan ou végétariennes (adresse lue sur chacune), la recherche https://spinach.guide/search?q=..., et les fiches des pistes et candidats (Le Scone Café, Guenmaï, Le Café de Mars, New Jawad, Les Saveurs d'Abyssinie, Love Juice Bar, Coffee Crepes, Happiz Monge, VGT Bowl, Sunflower Café, Green Deli, Le Macareux, Bouillon de l'Île, Hello You, Popotes, Aletinetine, Deli Viêt, Kapunka Vegan, The Moose, Cook'n Saj).
4. **HappyCow** : site bloqué aux robots (Incapsula), donc extraits de recherche seulement (4 recherches : 75001-75002, 75003-75004, 75005 et 75007, 75006).
5. **Guides récents** : Time Out « Les meilleurs restos végétariens et végan de Paris » (mis à jour le 31/08/2026) https://www.timeout.fr/paris/restaurant/restos-vegetariens ; Sortiraparis vegan (mis à jour le 16/03/2026) https://www.sortiraparis.com/hotels-and-restaurants/restaurant/guides/149812-vegan-restaurants-in-paris/lang/en ; Sortiraparis végétarien (mis à jour le 20/05/2026) https://www.sortiraparis.com/en/where-to-eat-in-paris/restaurant/guides/272185-vegetarian-restaurants-paris ; Le Bonbon (mis à jour le 29/04/2025) https://lebonbon.fr/paris/les-tops-food-et-drink/restaurants-vegans-paris/ ; Paris Secret (30/07/2024) https://parissecret.com/le-top-des-10-meilleurs-restaurants-vegetariens-de-paris/.
6. **Sites officiels et divers** : https://www.land-and-monkeys.com/adresses/ et /nos-produits/ (+ fiche allergènes https://www.land-and-monkeys.com/app/uploads/2026/12/Fiche-allergenes-PF-AH-2026.pdf), https://menu.bigmammagroup.com/biglove?service=all, https://www.mure.family (+ https://yam.mure.family/public/menu/saint-marc?embedded=true), https://www.ledailysyrien.com, https://www.sonatparis.com et https://sonat.byclickeat.fr/, https://www.restaurant-liza.com (cartes PDF 2026), https://www.le-cafe-d-ithaque.com, https://saigona.fr, Deliveroo et TheFork (Les Saveurs d'Abyssinie, dans le navigateur), mapstr (Apégo, Numéro 220), sluurpy (Sense Eat, Les Saveurs d'Abyssinie), OpenStreetMap (nœuds 9675439456 et 10106542141).

## Comptes par arrondissement et par source

Lieux vegan ou végétariens (salés) trouvés dans la zone, par source. Plantspack : « 100 % vegan » (fully + mostly) / « vegan friendly ». Spinach : « 100 % vegan » / « végétarien » parmi les 400 premiers. Google Maps : lieux réellement vegan ou végétariens vus dans les trois recherches de l'arrondissement (les classiques remontés par Google sont exclus du compte).

| Arr. | Google Maps | Plantspack vegan / friendly | Spinach vegan / végé | HappyCow (extraits) | Guides 2025-2026 |
|---|---|---|---|---|---|
| 1er | 9 : Adam et Eve, Daimant, Végét'Halles, Maslow, Wild & The Moon, Mannie, Land&Monkeys Les Halles, Maisie, NK Arya Bhavan (+ Thali Végétarien, inactif) | 5 / 10 | 2 / 3 | Nagerkovil Arya Bhavan, Cloud Cakes (2e) ; classiques Molly, Coffee Crepes, Bollynan | Time Out : Daimant ; Sortiraparis : Mannie, Maslow ; Le Bonbon : Végét'Halles, Wild & The Moon |
| 2e | 9 : Cantine de Lotus, Tekés, Conscience, Kha Vegan (= Kapunka Vegan ?), Furahaa, Cloud Cakes, Le Goûter Parisien, Qasti Green, Mûre | 6 / 5 | 5 / 2 | Cloud Cakes, Bollynan | Time Out : Qasti Green ; Le Bonbon : Furahaa, Cloud Cakes, Daily Syrien 2e (fermé) |
| 3e | 10 : Bonnard, Chez Eating, Ground to Grow, Maslow Temple, Riz Riz, Kitchen, Wild & The Moon Charlot, Wild & The Moon Gravilliers, Big Love, Land&Monkeys Beaubourg | 5 / 5 | 2 / 4 | Riz Riz, Castro | Time Out : Maslow Temple ; Sortiraparis : Ground to Grow, Bonnard ; Paris Secret : Kitchen, Wild & The Moon Charlot |
| 4e | 6 : Bloom Sushi Marais, B.Better, Veggie Lovers, Le Potager du Marais, Ginsburger, Land&Monkeys Turenne | 3 / 3 | 5 / 1 | Le Potager du Marais, Bloom Sushi | Sortiraparis : Naya, B.Better, Ginsburger ; Le Bonbon : Land&Monkeys Turenne |
| 5e | 7 : Veganil, Le Grenier de Notre-Dame, La Cantine de Sam, Garden Café Paris, Graines du Jour, Maoz Vegetarian, Happiz (fermé selon Spinach) | 4 / 11 | 4 / 1 | Le Grenier de Notre-Dame, Maoz, Godjo, Garden Café Paris | aucun nouveau |
| 6e | 1 : Fellows Saint-Germain (Maoz, Café L'îlebrairie, Assanabel non remontés par Google) | 0 / 4 | 1 / 2 | Maison Fleuret, Chez Le Libanais, Guen Mai | Sortiraparis : Wani (déjà écarté) |
| 7e | 1 : Love Juice Bar (Arpège, Maison Fleuret non remontés) | 3 / 1 (dont 2 erreurs de géocodage) | 1 / 0 | Apéti Ségur (fermé), Zia et Bleu Olive (classiques) | Sortiraparis : Restaurant Cléo (gastronomique, non végétarien) |

## Ajouts (9 nouvelles fiches, toutes ✓ avec check.mjs)

| id | type | Plats principaux ok + adapt | Source de la carte |
|---|---|---|---|
| land-et-monkeys-les-halles-1er | vegan | 2 ok (soupes butternut et brocoli), 0 adapt ; sandwichs, quiches, salades presque tous au soja ou à la moutarde | carte et fiche allergènes de la chaîne (même lecture que les autres Land&Monkeys) |
| land-et-monkeys-beaubourg-3e | vegan | idem | idem |
| land-et-monkeys-turenne-4e | vegan | idem | idem |
| wild-et-the-moon-charlot-3e | vegan | 0 ok, 4 adapt (selon l'ancienne règle, carte reprise de la fiche Gravilliers) | carte commune du site, image mise à jour le 30/11/2026 |
| big-love-3e | vegetarien | 0 ok, 1 adapt (La Trevigiana sans gorgonzola) | site officiel Big Mamma + PDF brunch |
| mure-saint-marc-2e | vegetarien | 0 confirmé (menu du jour non publié le samedi, 3 lignes « check ») | site officiel (menu du jour) |
| garden-cafe-paris-5e | vegetarien | carte introuvable (menu null) | aucune |
| love-juice-bar-7e | vegan | 0 ok, 0 adapt ; 2 plats salés à vérifier (Vegan Tuna Toast, sandwich) | Spinach (photo de carte relevée le 27/09) |
| les-saveurs-d-abyssinie-5e | classique | 0 ok, 0 adapt ; 5 plats végétariens à vérifier (beurre épicé, tomate) | Deliveroo (TheFork : extrait de 2020) |

Remarque : la règle stricte « adapt » du 5 décembre est arrivée après l'écriture de big-love-3e et wild-et-the-moon-charlot-3e. Selon cette règle, les deux « adapt » de Big Love (artichauts sans sauce au yaourt, Trevigiana sans gorgonzola) deviendraient « no », comme ceux repris de la fiche Wild & The Moon Gravilliers. Fiches non reprises, à relire avec les autres.

## Écartés

Pistes « jamais lues » :
- **So Nat Sentier** (18 rue Saint-Fiacre, 2e) : « Définitivement fermé » sur Google Maps ; absent du site officiel, fiche ClickEat sans horaires ni téléphone.
- **Daily Syrien Veggie 2e** (6 rue des Petits Carreaux) : absent du site officiel (3 adresses, toutes dans le 10e) et de Google Maps ; seul Le Bonbon (2025) le cite.
- **Sense Eat** (39 rue Mazarine, 6e) : « Définitivement fermé » sur Google Maps.
- **Le Scone Café** (14 quai de la Mégisserie, 1er) : ouvert (Google 4,8, 114 avis) mais classique (salades, poke) avec un seul plat vegan par semaine selon Spinach.
- **Liza** (14 rue de la Banque, 2e) : ouvert, classique libanais ; carte 2026 lue (PDF) : houmous au citron, baba ghannouj (aubergine), fattouche (tomate), tout le reste carné ou laitier. Aucun plat principal possible.
- **Apégo** (22 rue des Saints-Pères, 7e) : ouvert (Google 4,7, 2 355 avis), brunch à volonté bio surtout végétarien mais avec saumon et truite fumés, œufs, fromages ; site officiel hors ligne, carte non publiée. Classique sans plat vegan identifiable.
- **Le Café d'Ithaque** (37 rue Barbet de Jouy, 7e) : brasserie classique, carte lue sur le site : aucun plat principal vegan (houmous au citron, falafels à la crème de zaatar).
- **Le Café de Mars** (11 rue Augereau, 7e) : bistrot classique, « Poor vegan options » (2 ou 3 plats) sur Spinach, frites parfois à la graisse de canard.
- **New Jawad** (12 avenue Rapp, 7e) : indien classique, « Poor vegan options » sur Spinach (currys à vérifier, samoussas aux œufs selon un avis).

Autres candidats vus :
- **Veg'anne by Anne Dorcay** (10 rue des Bernardins, 5e, Plantspack) : absent de Google Maps, domaine annedorcay.fr inexistant, nœud OSM non modifié depuis 2023. Considéré comme fermé.
- **Happiz** (9 rue Monge, 5e, pizzeria végétarienne) : Spinach le marque « Permanently closed » (avis d'octobre 2026 annonçant la fermeture fin octobre), alors que Google affiche encore des horaires. Écarté, voir Incertain.
- **Thali Végétarien** (3 rue de la Ferronnerie, 1er), **The Vegan Paradise** (117 rue d'Aboukir, 2e), **You hungry? Sugar Café** (11 rue Mandar, 2e) : fiches Google sans horaires, derniers avis de 2022 à 2024 ; inactifs.
- **Land and Monkeys 7e** et **Faubourg Diamant 7e** (Plantspack) : adresses « Paris, France » géocodées au hasard ; absents de la liste officielle Land&Monkeys.
- **Numéro 220** (220 rue Saint-Jacques) : définitivement fermé (mapstr) ; Garden Café Paris occupe l'adresse.
- **AMA'VIDA Casa Montorgueil** (43 rue des Petits Carreaux, 2e) : chaîne classique (bowl au poulet), comme Eiffel et Daguerre déjà écartés ; le propriétaire annonce un changement d'adresse (4/11/2026).
- **La Maison du Mochi** (39 rue du Cherche-Midi, 6e), **LaCrèma** (19 rue Soufflot, 5e) : vegan mais sans plat salé (mochis, glaces).
- Classiques vus et jugés trop faibles ou non végétariens : Lemoni Café (viande, poisson), Nest (banh mi au poulet), Kuisinistan (turc, kebab), Hawa Beirut Bonne-Nouvelle (libanais, shawarma), MANAL (libanais, poulet), Leven (durum au poulet), Yoummah (Moyen-Orient, couscous), saigona (vietnamien, bœuf), Mister Garden Louvre (salad bar), Bouillon de l'Île (surtout végétarien mais poisson et œufs), Le Macareux, Hello You Marais, Cucina Eat, VALENTINA (bar à jus, bowls sucrés), Immersion (Vendôme, Sentier, Tour Eiffel) et Kozy (brunchs), Bioburger, Coffee Crepes (statut incertain, 2 ou 3 crêpes vegan), La Table des Copains (cuisine française), Kodawari, The Moose (poutines vegan à la sauce probablement soja), Cook'n Saj, Popotes, Aletinetine, Deli Viêt (menu vegan étiqueté mais tofu et citron vert), Pause Bobun, Guenmaï (macrobiotique avec poisson, carte introuvable), Al Boustan, Tilal, Noura, Au Vieux Cèdre (libanais, citron).

## Incertain

- **Kha Vegan cantine thaï** (4 rue de Damiette, 2e, Google 4,5, 812 avis) : même adresse que la fiche existante kapunka-vegan-2e (Spinach : Kapunka Vegan, 801 avis). Probablement un changement de nom ; non vérifié si la carte a changé.
- **Wild & The Moon** : deux adresses actives dans le 3e sur Google (55 rue Charlot, 1 725 avis, avis de novembre 2026 ; 25 rue des Gravilliers, 2 045 avis). Le site de la marque ne publie plus la liste des adresses parisiennes.
- **Happiz** (5e) : fermé selon Spinach (rafraîchi le 04/12/2026), horaires toujours affichés sur Google ; à revérifier dans quelques semaines.
- **VGT Bowl** (22 rue de Beaune, 7e), **Sunflower Café** (41 avenue de Suffren, 7e), **Green Deli** (45 rue Censier, 5e), **Sathees** (marché Saint-Germain, 6e) : cafés healthy « options vegan » sur Spinach ; aucune preuve qu'ils soient végétariens, cartes non trouvées en ligne. Laissés de côté.
- **Garden Café Paris** et **Mûre Saint-Marc** : fiches écrites sans plat lisible (carte du jour non publiée) ; à relire un jour de semaine.
- Les recherches Google Maps sont en « affichage limité » (environ 18 résultats) : plusieurs lieux connus ne remontaient pas (Naya Studio, Nagerkovil Notre-Dame, Maoz Saint-André, Café L'îlebrairie, Arpège, Maison Fleuret), donc un lieu peu noté a pu échapper aux trois sources.
- Hors zone, à signaler à l'audit du 9e : trois autres cantines Mûre (53 rue du Faubourg-Poissonnière, 37 rue La Fayette, 2 rue de Clichy) et Land&Monkeys Grands Boulevards (2 boulevard Montmartre).

## Pistes tranchées le 5 décembre

Reprise des pistes restées ouvertes (Mûre du 9e, Land&Monkeys Grands Boulevards, Kha Vegan, VGT Bowl, Sunflower Café, Green Deli, Sathees). 4 WebSearch utilisées sur 8 ; navigateur intégré dans un onglet à part (cookies non essentiels refusés, aucune connexion, onglet fermé).

Fiches écrites (✓ avec check.mjs) :

| id | type | Plats principaux ok + adapt | Source de la carte |
|---|---|---|---|
| land-et-monkeys-grands-boulevards-9e | vegan | 2 ok (soupes butternut et brocoli), 0 adapt | carte et fiche allergènes de la chaîne, reprises des autres fiches Land&Monkeys |
| green-deli-5e | classique | 2 ok (bowl composé et wrap composé, sans sauce), 0 adapt | commande en ligne officielle https://greendeli.byclickeat.fr/ (liée depuis https://greendeli.fr/fr) |

1. **Mûre, trois cantines du 9e** : ouvertes (menus du jour publiés du 2 au 4 décembre), adresses du site officiel https://www.mure.family : 53 rue du Faubourg-Poissonnière, 37 rue La Fayette, 2 rue de Clichy (75009). **Pas végétariennes** : chaque menu porte « plat avec viande : + 1 € par portion simple », avec tajine de kefta au poulet fermier (3 et 4/12), pasta al ragù au porc (2/12), rougail saucisse (25/11), boulette de porc (27/11), effiloché de poulet (18/11). Aucun plat signalé vegan ; selon les jours, quelques plats sans produit animal écrit (soupe carotte, gingembre, coco ; dahl de lentilles corail au lait de coco ; curry de légumes du 18/11), le reste avec fromage, œufs, noisette, saté ou tomate. Écartées (classiques, pas plusieurs plats vegan confirmés), pas de fiche. Menus lus : https://yam.mure.family/public/menu/poissonniere?embedded=true, /lafayette et /clichy (paramètre `&date=AAAA-MM-JJ` pour un autre jour ; le samedi, menu vide). Remarque : Mûre Saint-Marc sert aussi de la viande (focaccia au magret fumé les 2 et 4/12, https://yam.mure.family/public/menu/saint-marc?embedded=true&date=2026-12-04) et sa carte affiche désormais les allergènes ; la fiche mure-saint-marc-2e (type « vegetarien ») est à revoir, non modifiée ici.
2. **Land&Monkeys Grands Boulevards** : ouvert, 2 boulevard Montmartre, 75009 Paris, lun-dim 7h30-20h, terrasse, livraison (https://www.land-and-monkeys.com/boulangerie/grands-boulevards/). Google 4,8 (1 351 avis). Fiche écrite avec la carte de la chaîne. Land&Monkeys Amsterdam (9e), écartée avec lui à l'audit de la zone B comme boulangerie, n'a toujours pas de fiche.
3. **Kha Vegan** : même restaurant que la fiche kapunka-vegan-2e. Google Maps l'appelle « Kha Vegan cantine thaï vegan et gluten free » (4 rue de Damiette, restaurant végétalien, 4,5 pour 812 avis) mais renvoie au site kapunka-vegan.fr, avec le même téléphone (01 42 33 78 99) et le même lien de réservation Zenchef (rid=360772) ; l'Instagram est @kha_vegan_paris. Le site officiel garde le nom « kapunka vegan » et la même carte que la fiche (15 plats, mêmes prix) : https://www.kapunka-vegan.fr/menus-carte/. Changement de nom (Google, Instagram), carte inchangée. Horaires divergents : site lun-ven 11h30-15h et 18h30-23h, sam-dim 11h-16h et 18h30-23h ; Google lun-ven 12h-15h et 18h15-22h30, sam-dim 12h-15h30 et 18h15-22h30. Fiche kapunka-vegan-2e non modifiée.
4. **VGT Bowl** (22 rue de Beaune, 75007) : ouvert (Google 4,2, 134 avis, « saladerie », lun-ven 11h30-16h, sam 12h-16h). Classique : toast jambon Serrano et toast saumon fumé (carte relevée sur https://menufans.com/place/vgt-bowl-019b6303325a73759ed800c1977fb91d, non datée ; saumon fumé aussi cité par https://www.sluurpy.fr/paris/restaurant/9242920/vgt-bowl). Plats sans viande : buddha bowl du jour (composition variable), curry de légumes, chili veggie et minestrone (tomate probable), salade de lentilles au chèvre. Site officiel mort (vgt-bowl.business.site, 404). Aucun plat vegan confirmé : écarté.
5. **Sunflower Café** (41 avenue de Suffren, 75007) : ouvert (Google 4,6, 590 avis, « café »). Classique : entrée thon-salade ; plats buddha bowl, quiche, sandwich gourmet, avocado toast, sans composition (https://menufans.com/en-US/place/sunflower-caf%C3%A9-019b5fc6550b74cc85cf9c758728a74e, non daté). Site sunflowercafe.fr hors ligne. Écarté.
6. **Green Deli** (45 rue Censier, 75005) : ouvert (Google 4,8, 492 avis ; tous les jours 11h30-21h). Classique (bœuf, poulet, saumon, œufs). Carte lue sur la commande en ligne officielle : tous les plats tout faits contiennent un exclu (le curry de pois chiches vegan a cacahuètes et tomates confites), mais le bowl et le wrap à composer permettent riz, crudités, légumes et pois chiches ou lentilles sans sauce. Fiche écrite.
7. **Sathees** (4-8 rue Lobineau, marché Saint-Germain, 75006) : ouvert (Google 4,6, 155 avis ; TheFork 8,7, 208 avis). Cantine française classique : tartines Poilâne aux viandes du boucher (https://www.gillespudlowski.com/83946/restaurants/paris-6e-sathees-au-marche, 2013), quiche, salade et soupes du jour ; carte TheFork mise à jour le 17/07/2024 sans composition (https://www.thefork.fr/restaurant/sathees-r572677/menu). Aucun plat vegan identifiable : écarté.
