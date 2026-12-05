# Audit zone D : Paris 13e, 14e, 15e, 18e, 19e (4 décembre 2026)

## Sources consultées

- **Google Maps** (navigateur intégré, sans connexion). Google n'affichait qu'un « affichage limité » : 10 résultats par recherche (sauf la toute première, 66 résultats). Pour compenser, en plus des trois recherches par arrondissement (« restaurant végétalien 750XX », « restaurant végétarien 750XX », « vegan 750XX »), des recherches centrées sur des quartiers :
  - 13e : Chinatown (48.823, 2.362), Bibliothèque François-Mitterrand (48.832, 2.377) ;
  - 14e : Alésia (48.825, 2.329), Montparnasse (48.840, 2.315) ;
  - 15e : Beaugrenelle (48.846, 2.288), Convention (48.835, 2.300) ;
  - 18e : La Chapelle et Marx-Dormoy (48.889, 2.360), Jules-Joffrin (48.8935, 2.346) ;
  - 19e : Crimée et Riquet (48.889, 2.378), Place des Fêtes (48.877, 2.392).
  Puis une fiche Google pour chaque piste (statut, note, horaires).
- **plantspack.com** : API publique `https://plantspack.com/api/places/light?country=france&city=paris` (538 lieux), chaque lieu rattaché à son arrondissement par les contours officiels (opendata.paris.fr, jeu « arrondissements »), puis les pages `https://plantspack.com/place/<slug>` des pistes.
- **spinach.guide** : API de carte `https://spinach.guide/api/map?...` interrogée par tuiles sur les cinq arrondissements (aucune tuile plafonnée), puis les pages `https://spinach.guide/venues/<slug>/` des pistes.
- **HappyCow** : page Paris (`https://www.happycow.net/europe/france/paris/`) et extraits de recherche ; les fiches HappyCow elles-mêmes sont bloquées (Incapsula), non contourné.
- **Guides** :
  - Sortiraparis, restaurants vegan et végétaliens (mis à jour le 20/10/2026) : https://www.sortiraparis.com/hotel-restaurant/restaurant/guides/149812-restaurants-vegan-vegetaliens-paris
  - Sortiraparis, sans viande 2026 (16/03/2026) : https://www.sortiraparis.com/en/where-to-eat-in-paris/restaurant/guides/310563-restaurants-for-the-2026-meat-free-day-in-paris-our-top-vegetarian-picks
  - Time Out, restos végétariens (31/08/2026) : https://www.timeout.fr/paris/restaurant/restos-vegetariens
  - Le Fooding, végétariens (16/05/2026) : https://lefooding.com/nos-meilleures-adresses/nos-meilleurs-restaurants-vegetariens-a-paris
  - Le Bonbon, restaurants vegan (29/04/2025) : https://lebonbon.fr/paris/les-tops-food-et-drink/restaurants-vegans-paris/
  - Paris Zigzag (01/12/2026) : https://www.pariszigzag.fr/bar-restaurant/restaurant/restaurant-vegetarien-vegan-paris/
  - Numéro (21/11/2025) : https://numero.com/lifestyle/food/meilleures-adresses-restaurants-vegetariens-paris/
  - Annuaire 118712, 19e : https://www.118712.fr/annuaire/ville/paris-19e-arrondissement-75/restaurants-vegan
  - Newtable (Soucoté) : https://fr.newtable.com/restaurant-soucote-31034.php
- 10 WebSearch utilisées sur les 25 permises.

## Vegan et végétariens ouverts trouvés, par arrondissement et par source

Compte des lieux réellement vegan ou végétariens et ouverts (les classiques mal catégorisés sont exclus).

| Arr. | Google Maps | plantspack | Spinach | HappyCow (extraits) | Guides 2025-2026 |
|---|---|---|---|---|---|
| 13e | 6 (Buja, La Bonne Heure, Season Square, Bếp Việt, Apna Punjab, Un midi au Moulin) | 5 (Season Square, Bếp Việt, La Bonne Heure, Buja, Charivari) | 6 (Chat-Rivari, Season Square, Apna Punjab, Buja, Bếp Việt, La Bonne Heure) | 2 (Season Square, La Bonne Heure) | 2 (Season Square, Bếp Việt) |
| 14e | 3 (Maison Binder, Maison Sūkoon, Comptoir Binder) | 3 (Maison Sūkoon, Land&Monkeys Pernety, Comptoir Binder) | 3 (Land&Monkeys Pernety, Maison Sūkoon, Maison Binder) | 2 (Maison Sūkoon, Land&Monkeys Pernety) | 1 (Land&Monkeys Pernety) |
| 15e | 2 (Restaurant Végé, Vege Brancion) | 2 (Restaurant Végé, Vege Brancion) | 2 (Restaurant Végé, Vege Brancion) | 2 (Restaurant Végé, Vege Brancion) | 0 |
| 18e | 6 (Urban Greener, La Cantine de Sam, Vivide, Land&Monkeys Montmartre, Curb, Imagine café) | 3 (Urban Greener, Vivide, Land&Monkeys Montmartre) | 8 (Land&Monkeys, Urban Greener, Vivide, Magic Potions, Ola's Café, Curb, La Cantine de Sam, Pita) | 2 (Urban Greener, Imagine) | 1 (Vivide) |
| 19e | 0 ouvert (Itadakizen fermé temporairement) | 0 ouvert (Itadakizen) | 1 (Le Baranoux) | 0 | 0 |

Toutes les adresses de DEJA_VUS pour la zone ont été recoupées par au moins une source ; aucune n'apparaît fermée définitivement sur les sources consultées.

## Ajouts (3 fiches, check ✓)

- `un-midi-au-moulin-13e` : cantine végétarienne du midi (14 rue du Moulin des Prés), Google 4,8 (53). Pas de carte en ligne (plat du jour) : `menu: null`.
- `comptoir-binder-14e` : café végétarien de l'équipe de Maison Binder (14 rue Sophie Germain), Google 4,8 (152), carte du site officiel. Aucun plat salé sûr (1 salade à vérifier).
- `imagine-cafe-18e` : café 100 % végétal et sans gluten (16 rue Bachelet), Google 4,4 (304), carte du site officiel (image lue en entier). 1 plat ok, 3 adaptables. **Statut incertain** : Spinach le marque fermé définitivement, Google affiche des horaires (sam-dim seulement) ; le site, de 2024, donne l'adresse 105 rue Caulaincourt.

## Pistes « jamais lues » de la zone

- **Hello Momo** (18 rue Meynadier, 19e), Google 4,7 (547) : népalais classique, carte lue sur hellomomo.fr/fr/services. Momos végétariens au fromage, curries (dal makhani, korma) à la crème ou à la tomate. Écarté.
- **Le Gange Durbar** (65 rue Manin, 19e), Google 4,8 (426) : indien-népalais classique (butter chicken, poisson), carte lue sur durbar-paris.fr/fr/services. Un seul plat clairement vegan (momos vapeur végétariens) ; kothey momos poêlés au beurre, dals et légumes à la tomate ou au beurre. Écarté.
- **Curry Leaves** (14 rue Manin, 19e), Google 4,9 (166) : restaurant indien du Kerala avec viande (butter chicken, riz à l'agneau), aucune carte en ligne (autoreserve bloqué). Écarté.
- **Itadakizen** (12 rue Pradier, 19e) : toujours « Fermé temporairement » sur Google, dernier avis visible de mai 2026. Pas de fiche.
- **Chez Zymo** (11 rue du Laos, 15e) : toujours « Fermé temporairement » sur Google, dernier avis il y a 10 mois. Pas de fiche.

## Écartés pendant l'audit (et pourquoi)

19e (recherche la plus poussée) :
- Les Marmites Volantes (69 rue Armand Carrel) : cantine du midi avec formule viande ou végétarienne, carte hebdomadaire.
- Chez JJ (174 av. Jean Jaurès) : bistrot (salade César), malgré la catégorie Google « végétarien ».
- Munchy (194 av. Jean Jaurès) : pizzeria casher, fish and chips.
- Giardino Pizza (194 av. Jean Jaurès) : fiche Google vide (ni avis ni horaires), même adresse que Munchy.
- L'Artisan Libanais (91 rue de Belleville) : libanais classique (citron partout).
- Café des Dames (6 pl. du Colonel Fabien) : brasserie.
- Bioburger Rosa Parks : burgers au bœuf.
- Zoé Bouillon (66 rue Rébeval) : poulet, truite, porc à la carte du jour.
- Café Kraft (23 av. Simon Bolivar) : bar, planches.
- Spiceboard (1 rue Henri Ribière) : curries et butter chicken.
- L'Éternel Solidaire (1 rue de la Solidarité) : restaurant solidaire, rien n'indique qu'il soit végétarien.
- Momo Tibet (4 rue Bellot), TheFork 9,3 (249) : classique ; momos végétariens au fromage, plats sautés sans détail (soja probable).
- La cuisine de Souad : traiteur ; sa fiche « restaurant végétalien » (17e) est fermée définitivement.
- Ora Farmhouse, Hélou, Cedars : déjà écartés au premier passage.

13e :
- Hello You Bercy (5 rue Françoise Dolto) : saladerie non végétarienne (un sandwich vegan).
- Là-haut (69 bd Vincent Auriol) : bols avec viande.
- Cajou café-cantine (101 rue du Chevaleret) : cantine non végétarienne, menu hebdomadaire avec un choix vegan.
- La Vie Dirty Vegan Burgers Tolbiac (plantspack) : déjà écarté (marque de cuisine fantôme), absent de Google Maps.
- Petit mais veggie : nutritionniste, pas un restaurant.

14e :
- Soucoté (83 rue Daguerre, ouvert en janvier 2026) : chorizo, bœuf des Grisons (Newtable), malgré une catégorie Google « végétarien ».
- Le Welcome (12 rue Brézin) : bistrot (poulet, steak).
- Pois Chic (68 rue de l'Ouest) : définitivement fermé.
- Mathura, Gandhi Chowk : indiens classiques (butter chicken).
- Caprice Café, Le Soleil (falafels palestiniens, citron) : classiques.
- AMA'VIDA Casa Daguerre et Au Vietnam : catégorie Google « végétalien », mais déjà écartés au premier passage (bowl au poulet, plats faibles).

15e :
- Polichinelle (51-53 quai de Grenelle), buffet végétarien : définitivement fermé.
- AMA'VIDA Casa Eiffel : déjà écarté (bowl au poulet).
- intro (15 rue Alasseur) : cookies vendus en ligne seulement.

18e :
- Burger de Chez Naëlle (3 rue Ramey) : burgers au poulet et au steak.
- Café.Marcadet (245 rue Marcadet) : café sans plat salé (gâteaux vegan, lait de vache proposé).
- ADN Montmartre, Pathya (chinois) : classiques.

Hors zone, à signaler à l'agent du 10e : **Authentic Kaliente Kalentica**, 49 bd de la Chapelle, 75010, catégorie Google « Restaurant végétarien », 4,9 (68), non lu.

## Ce qui reste incertain

- **Imagine café** (fiche ajoutée) : ouvert ou fermé ? Spinach dit fermé définitivement, Google montre des horaires du week-end ; la carte vient du site de 2024.
- **Epicerie-café La Cale** (127 rue de Crimée, 19e), Google 4,7 (105) : épicerie avec coin café-cantine, catégorie Google secondaire « Restaurant végétarien », carte vue seulement sur menufans (pita falafel à la skordalia, velouté, tarte à la raclette, non datée). Statut végétarien non prouvé : pas de fiche.
- **La Cop1ne** (fiche existante) : Spinach la dit toujours fermée, non revérifiée ici.
- Comptoir Binder et Un midi au Moulin sont classés « omnivore » par Spinach ; le végétarisme repose sur plantspack (Comptoir) et sur la réponse du propriétaire et la catégorie Google (Un midi au Moulin).
- Classiques bien notés non lus (sélection facultative) : Zambalha, New Sagarmatha, Laxman (15e), MOFÉ, Tibet Corner (18e), Restaurant Buddha, Sangeet (13e).
- Google limité à 10 résultats par recherche : une adresse végétarienne peu notée et mal catégorisée a pu échapper, surtout dans le 13e et le 15e, très étendus.
