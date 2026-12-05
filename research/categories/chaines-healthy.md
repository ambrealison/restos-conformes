# Catégorie : chaînes de restauration rapide « healthy » et à composer (hors poké)

Bilan du 5 décembre 2026. Périmètre : chaînes ayant au moins deux adresses à Paris (75001 à 75020), Neuilly (92200)
ou Levallois (92300) : bars à salades et à bowls, cantines de soupes et de plats, sandwicheries healthy, burritos et
bowls mexicains, falafels à garnir. Déjà présents et non refaits : Wild & The Moon, Land&Monkeys, Green Farmer's,
Maoz, La Cantine de Sam (et la fiche `mister-garden-levallois`, écrite par l'audit de Levallois).

Méthode : pour chaque chaîne, lecture une seule fois de la carte officielle et, quand elle existe, du tableau des
allergènes ou de la liste des ingrédients ; puis localisateur officiel pour les adresses ; une fiche par adresse
(champ `chain`) quand un plat principal `ok` ou `adapt`, ou un plat à composer conforme, existe.

**Résultat : 84 fiches écrites pour 7 chaînes. 6 chaînes lues sans plat possible. Aucune note Google (voir la fin).**

## Fiches écrites (84)

| Chaîne | Fiches | Plat principal possible | Sources lues |
|---|---|---|---|
| Compose | 18 | Plat à composer `ok` (base + 4 ou 5 ingrédients + topping + sauce Balsa) | carte PDF automne-hiver 2026-2027, tableau des allergènes V6 (lu en image), pages des restaurants |
| Mister Garden | 14 | Salade à composer `ok` (sauce balsamique ou huile d'olive) | carte du site, liste détaillée reprise de la fiche Levallois (lue le 04/12), pages des restaurants |
| Jour | 12 | Salade ou bowl sur-mesure `ok` (sans protéine du comptoir) | tableau des allergènes oct.-déc. 2026 (PDF), liste des restaurants |
| Pret A Manger | 22 | Soupe vegan Carotte & Coriandre `ok` | guide allergènes et ingrédients France du 18/11/2026, page soupes du site, données du localisateur |
| S&J (Soup & Juice) | 9 | Soupe potimarron `ok` | fiches produits du site, tableau des allergènes en ligne, page des restaurants |
| EXKi | 5 | 3 soupes `ok` (poireau et pois cassé, butternut, cerfeuil) + 2 petites salades `ok` en entrée | carte du site et fiches produits (ingrédients complets), données du localisateur |
| Chipotle | 4 | Bowl ou salade à composer `ok` mais maigre (laitue romaine, haricots noirs et pinto) | menu PDF et guide des allergènes France du 03/11/2026, localisateur |

Identifiants :

- Compose : `compose-etienne-marcel-2e`, `compose-aboukir-2e`, `compose-hotel-de-ville-4e`, `compose-bellechasse-7e`,
  `compose-constantinople-8e`, `compose-malesherbes-8e`, `compose-ponthieu-8e`, `compose-chateaudun-9e`,
  `compose-louis-jouvet-9e`, `compose-louis-blanc-10e`, `compose-montparnasse-15e`, `compose-commerce-15e`,
  `compose-bassano-16e`, `compose-victor-hugo-16e`, `compose-ternes-17e`, `compose-wagram-17e`, `compose-neuilly`,
  `compose-levallois`.
- Mister Garden : `mister-garden-louvre-1er`, `mister-garden-casanova-2e`, `mister-garden-choiseul-2e`,
  `mister-garden-clery-2e`, `mister-garden-montmartre-2e`, `mister-garden-opera-2e`, `mister-garden-anjou-8e`,
  `mister-garden-riviere-8e`, `mister-garden-laborde-8e`, `mister-garden-boetie-8e`, `mister-garden-amsterdam-8e`,
  `mister-garden-chateaudun-9e`, `mister-garden-poissonniere-10e`, `mister-garden-rive-gauche-13e`.
- Jour : `jour-capucines-2e`, `jour-richelieu-2e`, `jour-boetie-8e`, `jour-haussmann-8e`, `jour-malesherbes-8e`,
  `jour-londres-8e`, `jour-saint-honore-8e`, `jour-kleber-16e`, `jour-batignolles-17e`, `jour-phalsbourg-17e`,
  `jour-neuilly`, `jour-levallois`.
- Pret A Manger : `pret-a-manger-louvre-rivoli-1er`, `pret-a-manger-opera-2e`, `pret-a-manger-sorbonne-5e`,
  `pret-a-manger-champs-elysees-8e`, `pret-a-manger-madeleine-8e`, `pret-a-manger-marbeuf-8e`,
  `pret-a-manger-marceau-8e`, `pret-a-manger-miromesnil-8e`, `pret-a-manger-saint-augustin-8e`,
  `pret-a-manger-le-peletier-9e`, `pret-a-manger-passage-du-havre-9e`, `pret-a-manger-rue-de-seze-9e`,
  `pret-a-manger-trinite-9e`, `pret-a-manger-tronchet-9e`, `pret-a-manger-gare-de-lyon-12e`,
  `pret-a-manger-avenue-de-france-13e`, `pret-a-manger-bibliotheque-nationale-13e`, `pret-a-manger-italie-deux-13e`,
  `pret-a-manger-gare-montparnasse-15e`, `pret-a-manger-batignolles-17e`, `pret-a-manger-neuilly`,
  `pret-a-manger-so-ouest-levallois`.
- S&J : `s-et-j-bourse-2e`, `s-et-j-opera-2e`, `s-et-j-saint-lazare-8e`, `s-et-j-honore-8e`, `s-et-j-madeleine-8e`,
  `s-et-j-haussmann-9e`, `s-et-j-ecuries-10e`, `s-et-j-etoile-16e`, `s-et-j-neuilly`.
- EXKi : `exki-rambuteau-3e`, `exki-gare-du-nord-10e`, `exki-bercy-12e`, `exki-avenue-de-france-13e`,
  `exki-gare-montparnasse-15e`.
- Chipotle : `chipotle-saint-germain-5e`, `chipotle-boulevard-montmartre-9e`, `chipotle-beaugrenelle-15e`,
  `chipotle-so-ouest-levallois`.

Points d'attention par chaîne :

- **Compose** : le tableau des allergènes (en image dans le PDF, lu après rendu) contredit l'intuition : brocolis cuits,
  butternut rôti au cumin, pommes de terre épicées, haricots verts marinés et carottes cuisinées contiennent de la
  moutarde ; gnocchis et gnocchetti du soja et de la moutarde ; pâtes al dente des œufs. Seules les sauces Balsa,
  huile d'olive et vinaigre balsamique sont sans exclu. Composition retenue : riz basmati (ou quinoa, lentilles), pois
  chiches, fèves, petits pois, champignons crus, chou rouge, concombre, betteraves, olives, sauce Balsa. Le bilan de
  Levallois avait écarté Compose Levallois faute de carte : la carte PDF existe.
- **Mister Garden** : même carte pour toutes les adresses ; la liste ingrédient par ingrédient vient de la fiche
  Levallois (lue le 04/12), recontrôlée le 05/12 sur la page « notre carte » (bases et sauces identiques). La plupart
  des adresses ne servent que le midi en semaine.
- **Jour** : la carte de la commande en ligne n'est pas lisible sans navigateur ; les éléments du comptoir viennent
  du tableau des allergènes (base, protéine, fromage, légumes, topping, sauce). Toutes les protéines du comptoir sont
  exclues (tofu, edamame, pois chiches au gochujang, avocat, viandes) : la salade conforme repose sur une base riz
  rouge ou lentilles vertes et des légumes simples. Soupes Carrot Ginger, Cauli Curry et Smoky Pumpkin sans allergène
  mais recettes non publiées : `check`. `menu.complete` à `false`, prix et horaires non vus.
- **Pret A Manger** : 5 soupes vegan dans le guide France ; Petit Pois & Menthe contient du poivron doux, Lentilles
  Masala et Harira de la tomate, Tomate de la tomate. Seule Carotte & Coriandre passe (pâte de curry rouge à la
  citronnelle, sans combava ni citron vert). Le bowl falafel vegan a houmous, quinoa au citron et poivron. Horaires et
  coordonnées lus dans les données du localisateur officiel.
- **S&J** : le tableau des allergènes du site marque du soja dans presque toutes les soupes (crème végétale) ; parmi
  les six soupes de la carte actuelle, seule la soupe potimarron n'a que du céleri. Lun-ven 9h-15h partout.
- **EXKi** : les fiches produits donnent les ingrédients complets ; la Tom Kha a du combava, le Black Sesame Energy de
  la moutarde et du citron. Les soupes changent selon les jours : le verdict le dit.
- **Chipotle** : riz blanc et complet au citron vert, salsas à la tomate ou au maïs, fajitas aux poivrons, sofritas au
  soja, guacamole, vinaigrette au miel. Il ne reste que laitue et haricots : plat à composer `ok` selon la règle, mais
  très pauvre ; le verdict le dit clairement. Tortilla de blé non détaillée en France : burrito et tacos en `check`.

## Chaînes lues sans plat principal possible (pas de fiche)

- **Cojean** (une vingtaine d'adresses, Paris, Neuilly, Levallois) : toutes les soupes vegan sont à la crème ou au jus
  de soja ou au miso ; la soupe brocoli coco curry vert et le curry vert de légumes ont citron et combava (et edamame) ;
  salade Red Superfood à la moutarde et au houmous citronné ; soba salad au miso ; avocado toasts à l'avocat. Source :
  tableau nutrition et allergènes « AUTOMNE26_V11 » (composition complète de chaque produit).
- **Le Pain Quotidien** : bowl aux légumes d'automne à la moutarde (vinaigrette végane : moutarde au tableau),
  flatbread Portobello avec lait et soja au tableau, croque du jardinier au houmous, toast avocat ; soupe du jour
  végane seulement `check` (les soupes cerfeuil et potimarron épices n'ont que du céleri au tableau, mais la carte ne
  promet que « soupe du jour »). Sources : menu PDF automne 2026 et matrice des allergènes France du 14/10/2026.
- **Bioburger** : burger vegan avec galette au soja, sauce à la moutarde et houmous (tableau des allergènes de
  septembre 2024, seul publié) ; déjà écarté à l'audit de la zone A.
- **Bagelstein** : seul bagel vegan, le Crispy Poulet Veggie (pané végétal, bacon et cheddar végétaux non détaillés,
  mayonnaise vegan) ; Joséphine au houmous et à la tomate ; pas de salade ni de soupe vegan.
- **Bocamexa** (7 adresses) : burrito à la mozzarella, bol avec feta et citron vert, garnitures possibles toutes
  exclues (poivrons, champignons à la crème de chipotle, « ceviche » de soja au citron vert, guacamole) ; tacos au maïs.
  Source : menu PDF 2025, le seul en ligne.
- **L'As du Fallafel** : sandwich et assiette avec houmous, tahini, aubergine frite et tomate, sans garniture au choix
  (HappyCow ; une seule adresse listée, rue des Rosiers).

## Écartées : une seule adresse dans le périmètre, ou introuvables

- **Season** : le site ne liste plus que Season Marais (1 rue Charles-François Dupuis, 3e) ; la page Amelot montre un
  menu de décembre 2024. Restaurant unique, hors de cette catégorie ; carte en image non lue.
- **Bol** (3 bis rue de la Bienfaisance, 8e) : bol vietnamien (site bol-vietnamien.com), une seule adresse.
- **Smart Bowls** (Batignolles, selon Plantspack) : une seule adresse, pas de site.
- **Green sur mesure** : une seule adresse parisienne (Madeleine, rue des Mathurins) au plan du site.
- **The Salad Project** : première adresse parisienne au 107 rue Réaumur (ouverture annoncée en septembre 2026), une
  seule adresse.
- **Eat Salad** : aucune adresse à Paris, Neuilly ou Levallois trouvée (réseau surtout en régions).
- **Mamie Salade** : aucune trace (pas de site, aucune mention dans les recherches).
- **Bowl & Co.** (Montparnasse, Plantspack), **Bagel and Cream** : adresses uniques.

## Non lus ou non écrits, à reprendre

- **Fresh Burritos** : carte et tableau des allergènes lus (bol ou salade à composer avec salade, haricots noirs et
  pinto ; riz à la coriandre non détaillé), mais le localisateur officiel ne répond plus (redirection vers l'accueil)
  et le réseau a été racheté par Tortilla en 2024. Bercy Village est fermé (HappyCow, septembre 2025) ; les adresses
  Hôtel de Ville (10 rue de la Tacherie), Gare du Nord, Chaussée-d'Antin, Saint-Lazare et Corentin-Cariou viennent
  d'annuaires anciens. Pas de fiche tant qu'une adresse n'est pas confirmée ouverte sur Google Maps.
- **Mister Garden Petits Carreaux** (Montorgueil) : page de l'enseigne sans adresse postale. Pas de fiche.
- **EXKi Gare de l'Est** (rue du 8 Mai 1945, lun-ven 10h-17h45 seulement, code « CDPF ») : point de vente réduit dont
  l'offre n'est pas décrite. Pas de fiche. **Pret Kiosque Gare Montparnasse** : kiosque sans places assises, soupes non
  garanties ; seul le Pret Gare Montparnasse principal a une fiche.
- **Lémoni Café** (5 rue Hérold 1er, 5 rue de Clichy 9e) : cantine crétoise d'assiettes de salades du jour, carte non
  publiée en ligne (déjà écartée à la zone A pour viande et poisson).
- **El Nopal** (5 rue Duperré 9e, 37 rue Yves Toudic 10e) et **Nomás** (2e, au moins deux adresses) : petites chaînes
  mexicaines repérées en fin de recherche (Paris Secret, classements burritos) ; sites introuvables, cartes non lues.
  Tacos au maïs et salsas à la tomate probables.
- Sandwicheries classiques sans angle « healthy » (Bert's, Pomme de Pain, Paul) non regardées.

## Sources

- Recherches web (7 sur 10) : Mister Garden adresses ; chaînes de bars à salades 2026 ; Smart Bowls, Mamie Salade, Bol ;
  Fresh Burritos adresses ; chaînes de falafels ; Eat Salad à Paris ; burritos à Paris.
- Compose : https://composeparis.fr/ , https://composeparis.fr/nos-restaurants/ , pages
  https://composeparis.fr/compose-<adresse> (18 pages lues), carte
  https://composeparis.fr/wp-content/uploads/2026/10/carte-automne-hiver-2026-2027.pdf , allergènes
  https://composeparis.fr/wp-content/uploads/2026/11/COMPOSE_TABLEAU-ALLERGENES_A4_V6.pdf
- Mister Garden : https://www.mister-garden.com/notre-carte/ , plan du site
  https://restaurants.mister-garden.com/page-sitemap.xml et les 15 pages parisiennes qu'il liste.
- Jour : https://jour.fr/restaurants/ , https://jour.fr/wp-content/uploads/2026/10/OFFRE-JOUR-OCT-NOV-DEC-2026-8.ALLERGENES-1.pdf
- Pret A Manger : https://www.pretamanger.fr/fr-FR/products/categories/recettes-chaudes-et-soupes , guide
  https://assets.ctfassets.net/4zu8gvmtwqss/4cv3S4RuYHCxLhq8N2gSbT/42449f2c2ab1a9e8d843d820d76554b4/459df037-eeda-4a66-86b9-a7cb5900bfc3.pdf ,
  localisateur https://www.pretamanger.fr/fr-FR/shop-finder (données https://api1.pret.com/v1/shops).
- S&J : https://www.soup-juice.com/produits , https://www.soup-juice.com/allergenes , https://www.soup-juice.com/restaurants
- EXKi : https://www.exki.com/fr/menu , fiches https://www.exki.com/fr/menu/product/8900 , /10330 , /10693 , /10691 ,
  /10687 , /10718 , /10307 , menu de Rambuteau https://www.exki.com/menu/exki-205-rambuteau-276 ,
  https://www.exki.com/fr/restaurants
- Chipotle : https://www.chipotle.fr/content/dam/chipotle/menu/nutrition/2026/eu/France_Allergen_Guide_Nov2026%202-82.pdf ,
  https://www.chipotle.fr/content/dam/chipotle/menu/nutrition/2026/eu/Chipotle_Digital_Handheld%20Menu_FR_0826_105x297_WRF.pdf ,
  https://locations.chipotle.fr/paris , https://locations.chipotle.fr/levallois-perret
- Cojean : https://www.cojean.fr/ , https://minio.cojean.fr/www/INFOS_NUTRITIONNELLES_ALLERGENES_PRODUITS.pdf
- Le Pain Quotidien : https://www.lepainquotidien.com/fr/fr/menu ,
  https://www.datocms-assets.com/138964/1791906966-fr_mobile_menu_autumn_2026_fr.pdf ,
  https://www.datocms-assets.com/138964/1791905680-france-14-10-2026_allergen_statement-fr-haccp-north.pdf
- Bioburger : https://www.bioburger.fr/origines/ ,
  https://www.bioburger.fr/wp-content/uploads/ALLERGENES-SEPT-2024-ANGERS-VICTOIRE-GOBELINS-MONTPARNASSE-ORLEANS.pdf
- Bagelstein : https://www.bagelstein.com/carte-nos-recettes-on-fait-quoi/
- Bocamexa : https://www.bocamexa.com/ , https://www.bocamexa.com/wp-content/uploads/2025/03/Menu-Volant-NEW-Print-2025-2-1.pdf
- Fresh Burritos : https://www.freshburritos.fr/allergenes/ ,
  https://freshburritos.fr//wp-content/uploads/2025/12/260102-Allergenes-Fresh-Burritos-FR-V5-Jan-2026.pdf ,
  https://www.happycow.net/reviews/fresh-burritos-paris-345027
- Autres : https://www.happycow.net/reviews/las-du-fallafel-paris-67617 , https://www.season-paris.com/ ,
  https://lemonicafe.fr/ , https://restaurants.greensurmesure.fr/page-sitemap.xml ,
  https://www.plantspack.com/place/bol-paris , https://www.plantspack.com/place/smart-bowls
- Plantspack (`research/sources/plantspack-pas-encore-vus.json`) : croisé ; entrées de la catégorie : Cojean (7),
  EXKi (7, dont Kléber, absent du localisateur actuel), Pret (3), Jour Batignolles, Compose (Constantinople), Chipotle
  (boulevard Montmartre), Bioburger (2), Le Pain Quotidien (marqué fermé), Bol, Smart Bowls, Bowl & Co., Bagel and Cream.

## Limites

- **Notes Google : aucune.** Le navigateur intégré avait ses 8 onglets pris par d'autres agents à chacune des six
  tentatives ; `ratings: []` partout, `google_maps` est un lien de recherche. Ouverture des adresses vérifiée seulement
  par les localisateurs officiels (les pages des enseignes ne signalent aucune fermeture), pas par Google.
- `DEJA_VUS.md` classait Pret, Jour et Cojean Neuilly parmi les « pas végétariens » écartés au premier passage : Pret et
  Jour ont désormais des fiches au titre de cette catégorie, Cojean reste sans plat possible.
- La fiche existante `mister-garden-levallois` n'a pas de champ `chain` (non modifiée).
- Soupes du jour (Pret, S&J, EXKi) : la soupe conforme n'est pas servie tous les jours ; chaque verdict le précise.
