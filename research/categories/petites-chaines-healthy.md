# Catégorie : petites chaînes de salades, bowls, cantines et burritos (Paris, Neuilly, Levallois)

Bilan du 5 décembre 2026. Périmètre : enseignes de salades, bowls, cantines ou burritos à composer repérées par les agents
« chaînes healthy » et « bowls indépendants » sans être traitées. Déjà faits, non refaits : Compose, Mister Garden, Jour, Pret A
Manger, S&J, EXKi, Chipotle, Cojean, Le Pain Quotidien, Bioburger, Bagelstein, Bocamexa, L'As du Fallafel, Label Ferme, Wild &
The Moon, Land&Monkeys, Green Farmer's, Maoz, Hilo Bowls (fiches de l'agent poké).

Méthode : carte lue une fois par enseigne (commande en ligne officielle, sinon Uber Eats, sinon tableau des allergènes) ; adresses
par le site ou la commande en ligne de l'enseigne ; chaque adresse vérifiée ouverte sur Google Maps (navigateur intégré, sans
blocage cette fois) avec sa note. Une fiche par adresse (champ `chain`) quand un plat principal `ok`/`adapt` ou un plat à composer
conforme existe.

**Résultat : 30 fiches écrites pour 7 enseignes, toutes ✓ avec `check.mjs`. 8 enseignes lues sans plat possible ou sans carte.**

## Fiches écrites (30)

| Enseigne | Fiches | Plat principal possible | Source de la carte |
|---|---|---|---|
| Côme | 6 | Bowl 4 ingrédients `ok` (12,10 €) : mesclun, betterave, champignon frais, chou rouge, concombre, huile d'olive seule | commande en ligne Tastycloud de Côme Marbeuf |
| Mongoo | 8 | Salades J'aime, J'adore, Passion et sur mesure `ok` (5,40 € à 12,90 €) : mâche, betteraves, champignons, concombre, radis, fèves, huile d'olive | commande en ligne Tastycloud de Mongoo Opéra + page ingrédients du site |
| ILIA | 6 | Bowl sur mesure `ok` (14,90 €) : mesclun, falafel maison, légumes rôtis, pickles de chou rouge, huile d'olive | Uber Eats (ILIA Casanova) |
| Popotes | 6 | Petit plat `ok` (8,90 € ou 9,50 €) : romaine, carottes râpées, brocoli à l'anglaise, pickles d'oignons, sans sauce ; grand plat `check` | commande en ligne officielle (dood) par adresse |
| Grainette | 2 | Menu sur mesure `ok` (11,90 €) : mâche, betterave, concombre, carottes râpées, champignons, sauce Classique | commande en ligne officielle + page « Menu Salades » |
| Bar à pâtes & salades | 1 | Salade à composer `ok` (4 € + ingrédients, formules 15,90 € à 20,90 €) | Uber Eats |
| Fresh Burritos | 1 | Bol ou salade à composer `ok` mais maigre : salade, haricots noirs et pinto, jalapeños | tableau des allergènes du 2 janvier 2026 (PDF officiel) |

Aucun « adapt » : tous les plats possibles sont des compositions. Notes Google lues le 05/12/2026 sur chaque fiche Google Maps.

Identifiants (note Google entre parenthèses) :

- Côme : `come-marbeuf-8e` (4,4 ; 196), `come-marceau-8e` (4,1 ; 172), `come-washington-8e` (4,1 ; 174),
  `come-haussmann-8e` (4,1 ; 141), `come-mathurins-8e` (4,1 ; 131), `come-bourse-2e` (4,0 ; 173).
- Mongoo : `mongoo-opera-2e` (4,4 ; 135), `mongoo-bourse-2e` (4,6 ; 179), `mongoo-washington-8e` (4,4 ; 129),
  `mongoo-saint-lazare-9e` (4,2 ; 101), `mongoo-madeleine-9e` (4,4 ; 177), `mongoo-victoire-9e` (4,8 ; 99),
  `mongoo-poissonniere-10e` (4,4 ; 189), `mongoo-bnf-13e` (4,3 ; 395).
- ILIA : `ilia-casanova-2e` (4,6 ; 102), `ilia-vernier-17e` (4,5 ; 164), `ilia-mathurins-8e` (4,6 ; 92),
  `ilia-commandant-riviere-8e` (4,6 ; 183), `ilia-washington-8e` (4,6 ; 191), `ilia-caumartin-9e` (aucun avis, adresse récente).
- Popotes : `popotes-assas-6e` (4,4 ; 230), `popotes-condorcet-9e` (4,6 ; 203), `popotes-monceau-8e` (4,3 ; 60),
  `popotes-mac-mahon-17e` (4,6 ; 163), `popotes-clichy-9e` (4,3 ; 160), `popotes-bonne-nouvelle-10e` (4,5 ; 219).
- Grainette : `grainette-godot-de-mauroy-9e` (4,4 ; 197), `grainette-mogador-9e` (4,4 ; 42).
- `bar-a-pates-et-salades-levallois` (4,4 ; 133), `fresh-burritos-saint-lazare-8e` (4,4 ; 2 028).

Points d'attention :

- **Côme** : les 5 bowls « végétal » sont exclus (avocat, tomate, houmous, tofu, aubergine). Bowls terre et mer non lus
  (`menu.complete` à `false`). Côme Bourse : le site dit 9 rue de la Bourse, Google et la commande en ligne 11 : 11 retenu.
  Côme Haussmann : la commande en ligne écrit 75009, mais le 172 boulevard Haussmann est dans le 8e (site et Google).
  Côme Washington et ILIA Washington ont toutes deux le 36 rue Washington, avec deux fiches Google distinctes et ouvertes.
- **Mongoo** : sauces balsamique, échalote et « magique » sans composition publiée (`check`) ; la composition retenue
  s'en tient à l'huile d'olive. Salades « incontournables » non lues. La Défense hors périmètre.
- **ILIA** : base taboulé, dips (houmous, labné, caviar d'aubergine) et sauces tahina, soja, mayo exclus ; la protéine falafel
  ou « sans protéine » est prévue par la commande. ILIA Casanova : 75002 (Google, Uber Eats) contre 75001 (site) : 75002 retenu.
- **Popotes** : carte renouvelée tous les deux mois ; la seule vinaigrette du moment est au soja, d'où un plat sans sauce. Le
  grand plat est `check` (seule protéine proposée : gravlax). Clichy (format « Foodbar & Coffee », aucun produit en ligne le 05/12)
  et Bonne Nouvelle (commande en ligne indisponible) : carte de Popotes Assas reprise, `menu.complete` à `false`, le verdict le dit.
- **Grainette** : la Fabrique à Pâtes (17 rue Godot de Mauroy) n'a pas de fiche : pâtes fraîches, sauces carbonara,
  bolognaise, pesto, crèmes au poulet ou au saumon, tomate.
- **Bar à pâtes & salades** : seule l'adresse de Levallois a une carte lisible. Les adresses parisiennes du même nom
  (15 rue Malar, 7e, Google 4,1 sur 36 ; 7 passage Choiseul, 2e, Google 4,3 sur 7) n'ont pas de fiche : le site
  barapatesetsalades.com redirige vers un site de jeux d'argent (non suivi), la page eatbu de Choiseul n'a pas de carte, et rien
  ne prouve que la carte soit la même.
- **Fresh Burritos** : le localisateur restaurants.freshburritos.fr redirige vers l'accueil. Google Maps : Saint-Lazare ouvert ;
  10 rue de la Tacherie (4e), Gare du Nord (18 rue de Dunkerque) et Vill'up (30 avenue Corentin-Cariou, 19e) « Définitivement
  fermé » ; Bercy Village déjà noté fermé ; la recherche « Chaussée-d'Antin » renvoie vers Saint-Lazare. Une seule adresse,
  écrite quand même avec le champ `chain`. Prix non vus.

## Enseignes lues sans plat principal possible (pas de fiche)

| Enseigne | Adresses vues | Raison | Source |
|---|---|---|---|
| We Cantine | 7 rue des Déchargeurs (1er), 11 rue Danielle Casanova (2e) | cantine vietnamienne et thaïe : les 4 plats végétariens ont œuf, tofu ou sauce de sauté | carte en image du site, lue dans le navigateur |
| Elle&Dee's | 67 rue de l'Université (7e), 30 rue Washington (8e, Google 4,8 sur 110) ; Notre-Dame-de-Lorette fermé | salades signature toutes exclues (Veggie Madness au tofu et tamari, feta, tahini, avocat), soupe Lentil Crush aux cacahuètes et poivrons, Creamy Butternut étiquetée végétarienne et non vegan ; pas de salade à composer | Uber Eats (Université) |
| Nina's Bagel & Salade | 22 rue du Dragon (6e), 33 rue Boissière (16e) | « salade composée, 5 ingrédients au choix » sans liste publiée ; tous les bagels au cream cheese ou à la viande | Uber Eats (Dragon) |
| El Nopal | 5 rue Duperré (9e, Google 4,5 sur 1 424), 3 rue Eugène Varlin (10e, 4,2 sur 817) | tacos et quesadillas au maïs, viande, fromage, avocat dans chaque plat | Uber Eats (Pigalle) |
| Nomás | 141 rue Saint-Denis (2e), 44 rue du Faubourg Saint-Denis (10e), 88 rue Oberkampf (11e) | bowl et burrito à composer sur base imposée de riz mexicain (arroz rojo) ; plats vegan au guacamole | Uber Eats (Paris 2) |
| Hello You | 48 rue de Berri (8e), Marais, Bercy | avocat, tomate, tahini, houmous, halloumi ou parmesan partout ; pas de composition | Uber Eats (Champs-Élysées) |

Sans carte ou introuvables :

- **Monsieur Croques et Bowls** (84 avenue de France, 13e, Google 2,9 sur 10 ; 198 rue de la Convention, 15e, 2,0 sur 5) :
  pas de site, absent d'Uber Eats ; carte non lue.
- **I ❤ SALAD** (Rivoli, Niel) : introuvable sur Google Maps et Uber Eats, probablement disparu.
- **Popotes Montparnasse** (café de la gare, 17 boulevard de Vaugirard, 15e, Google 4,0 sur 253) : pas de commande en ligne,
  offre non décrite ; pas de fiche (comme le kiosque Pret de la gare). **Popotes Malesherbes** (13 boulevard Malesherbes, 8e) :
  dans la commande en ligne mais « pas disponible », absent de la liste du site, aucun avis Google ; pas de fiche.

Hors catégorie ou hors périmètre : Slak (27 rue Pierre Fontaine, kebab turc, cité dans un guide burritos), Picadeli (seul
restaurant à La Défense), Eat Salad (19 boulevard Montmartre, « Définitivement fermé »), Salad & Co (pas d'adresse parisienne
trouvée), Hilo Bowls (déjà traité par l'agent poké).

## Sources

- Recherches web : 5 sur 10 (Elle&Dee's ; Grainette ; ILIA ; bars à salade à composer 2026 ; burritos Paris 2026).
- Google Maps (navigateur intégré, une recherche par adresse, fiche ouverte) : https://www.google.com/maps/search/<enseigne+adresse>
  (URL exacte dans chaque fiche, champ `google_maps` et note).
- Côme : https://www.come-paris.fr/ , commande https://come-marbeuf.tastycloud.menu/ (bowl 4 ingrédients, bowls végétal) et
  les pages Tastycloud des 5 autres adresses (horaires) ; carte PDF du site trop lourde pour être lue (plus de 10 Mo).
- Mongoo : https://www.mongoo.fr/les-restaurants , https://www.mongoo.fr/ingredients , https://www.mongoo.fr/click-collect ,
  https://mongoo-opera.tastycloud.menu/ (composition des salades) et les 7 autres pages Tastycloud (horaires).
- ILIA : https://www.ilia.fr/ (adresses, horaires), https://www.ubereats.com/fr/store/ilia-casanova/zghmY-d0WpGWGJGGx7M5jw
- Popotes : https://popotes.fr/nos-adresses/ , https://popotes.fr/la-carte/ (images), https://commande.popotes.fr/fr/shops ,
  https://commande.popotes.fr/fr/shops/cantine/commander-assas (et -condorcet, -monceau, -mac-mahon, -clichy, -bonne-nouvelle,
  -malesherbes, -montparnasse).
- Grainette : https://grainette.fr/ , https://grainette.fr/menus-salades , https://grainette.fr/menus-pates ,
  https://commandes.grainette.fr/home/1064/2/menu
- Bar à pâtes & salades : https://www.ubereats.com/fr/store/bar-a-pates-%26-salades/oWCPoJqkTK2pLRg-rwHMLg ,
  http://bar-a-pates-et-salades-choiseul.eatbu.com/
- Fresh Burritos : https://freshburritos.fr/ , https://freshburritos.fr/notre-carte/ , https://freshburritos.fr/nos-ingredients/ ,
  https://freshburritos.fr//wp-content/uploads/2025/12/260102-Allergenes-Fresh-Burritos-FR-V5-Jan-2026.pdf
- We Cantine : https://wecantine.fr/fr/menu/carte-we-cantine-opera
- Elle&Dee's : https://www.ubereats.com/fr/store/elle%26dees-l-soupes-%26-salades-gourmandes-universite/oLzoyoAAXBqBUv3PLfYLfg ,
  https://spinach.guide/venues/elle-dee-s-3295 (Notre-Dame-de-Lorette fermé)
- Nina's : https://www.ubereats.com/fr/store/ninas-bagel-%26-salade/wRCv9KOXUQaUdph68BYCfQ
- El Nopal : https://www.ubereats.com/fr/store/el-nopal-pigalle/WiXSI--CRQid5y0jj0D4Rw
- Nomás : https://www.ubereats.com/fr/store/nomas-paris-2-mexican-street-food/cIZCxADnUNiZqPlbSahKIg
- Hello You : https://www.ubereats.com/fr/store/hello-you-food-bar-champs-elysees/AKwbplXbW1aPR_5hIFtnTQ
- Guides : https://lebonbon.fr/paris/food/top-meilleures-salades-paris/ , https://rankeat.fr/trouver-le-meilleur-restaurant-de/france/paris/pour/bowls ,
  https://parissecret.com/en/best-burritos-in-paris-en/ (titre seulement), https://www.reussir.fr/fruits-legumes/picadeli-ouvre-son-propre-restaurant-de-bar-a-salade
- Plantspack (`research/sources/plantspack-pas-encore-vus.json`) : croisé ; entrées de la catégorie : Popotes (2), We Cantine,
  Come Bourse, Barapates (17e, sans adresse : non retrouvé), Smart Bowls et Bowl & Co. (déjà vus par d'autres agents).

## Confiance sur l'exhaustivité

Bonne pour les enseignes de la liste : adresses tirées des sites ou commandes en ligne officiels et toutes vérifiées sur Google.
Moyenne pour la découverte d'autres petites chaînes : Google Maps n'affiche qu'une vue limitée et les recherches par nom ne
trouvent que ce qu'on cherche ; aucune autre enseigne de salades ou bowls à composer à deux adresses n'est ressortie des guides
2025-2026 ni de Rankeat.
