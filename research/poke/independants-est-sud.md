# Pokés indépendants : 11e, 12e, 13e, 14e, 15e, 18e, 19e, 20e

Recherche du 5 décembre 2026. Périmètre : enseignes de poké à une seule adresse dans Paris, Neuilly et Levallois réunis,
situées dans les 11e, 12e, 13e, 14e, 15e, 18e, 19e et 20e.

## Sources

| Source | URL ou requête | Remarque |
|---|---|---|
| Google Maps (navigateur intégré) | `google.com/maps/search/poke+bowl+750XX+Paris`, `.../poké+750XX+Paris`, puis recherches « poké » centrées sur chaque arrondissement (`/maps/search/poké/@lat,lng,15z`) | Source principale. Bloquée (HTTP 429) pendant environ une heure au milieu de la recherche, reprise ensuite. Fiches lieu ouvertes pour chaque candidat (note, adresse, site, statut). |
| OpenStreetMap (Overpass API) | `overpass-api.de`, restaurants et fast-foods de Paris avec `cuisine~poke` ou `name~poké/bowl/hawai` | 119 objets, recoupés par géocodage inverse (`data.geopf.fr/geocodage/reverse`). |
| Bing Cartes | `bing.com/maps?q=poké+750XX+Paris` (18e, 19e, 20e, 13e) | Peu de résultats (9 au plus par requête). |
| Uber Eats (pages publiques) | `ubereats.com/fr/search?q=poke` centré sur Place des Fêtes, Place d'Italie, Alésia, Convention, Jules Joffrin ; pages magasin | Beaucoup de marques de livraison sans salle. Lieu de recherche Uber Eats remis à sa valeur d'origine à la fin. |
| Deliveroo | `deliveroo.fr/fr/menu/paris/19eme-jaures/poke-laumiere` | Carte de Poké Laumière. Just Eat n'opère plus en France (redirige vers takeaway.com). |
| Guides | sortiraparis.com (guide 248292, mis à jour le 18/02/2026), lebonbon.fr (2023), pariszigzag.fr (30/03/2026), doitinparis.com, rankeat.fr (classement « poke bowl » Paris, 6 pages) | Presque tous centrés sur le 1er-10e ; seuls apports pour ce périmètre : Pokelife (11e, fermé), Oahu, Poké Planet, Poké Fun, Poke Star, Iumi Bowl, La French Poke. |
| Sites des restaurants | bowln-co.foxorders.fr, poke-n-chill-paris.fr/fr/services, clicks.tastycloud.fr (Iumi Bowl), pokeodessa.fr, mdhsociete.wixsite.com/poke-4-saisons/menu, pokipoka.com | Cartes lues. |
| WebSearch | 4 requêtes (guides, Pokébo, Poké Street, Baguettes Bowl) | Sans carte trouvée pour les trois derniers. |

## Adresses trouvées, par source

- **Google Maps** : Topp'In (115 bd Voltaire), Poke Parisien, Poketea (5 rue Popincourt), Coco Poke Time, La French Poke,
  Poke Me 11e, Hokey Poki 11e, Oahu, Nataraj, Akiro, Osimka (20e) ; Maé Poké, Missyou Poké Bowl, CreaTea & Poke & BBT',
  Poke 4 Saisons, Poke Zone (139 rue de Charenton), Poke Star (26 av. Daumesnil), Fresh Poke (Michel Chasles), PokeShop Gare
  de Lyon, Poketea Factory (Fbg Saint-Antoine), Poke House Gare de Lyon, Pokeha, Poke.Bar75 ; Pokawa BNF, Pokebart, Pimp My
  Poke, Poké Love 13e, Le Poke et Sushi, Joytime ; Pokébo, Poke Odessa, Poké Fun, L'Atelier Poke 14e, Poke Zone (3 rue des
  Plantes), Bowl & Co, Poke Family, Poké Planet, PoKé BowL (105 rue Didot), Poke Me 14, Poke Bowl & Pizza, Poke Up 14,
  Pokawa Gaîté ; Poke n Chill, Asian Food (rue Lacretelle), So Fresh poke bowl, Baguettes Bowl, Iumi Bowl, Màn Chá, Hokey
  Poki 15e, PokeShop Convention, Pokawa Commerce ; Poké Street Paris, Pokawa Custine ; Poké Go, Poké Laumière, Poki Poka,
  Pokawa Porte des Lilas ; WePok (20e). Hors périmètre vus au passage : m'poké (Saint-Mandé), Kenko Poke (Gentilly),
  Evasion Poke (Saint-Ouen), Pokenomi (Bagnolet), Poké Doké (Pantin).
- **OpenStreetMap** : dans le périmètre, Poke Tea (Popincourt), Coco Poke Time, La French Poke, Pokawa Oberkampf, Poké
  Parisien, Fresh Poke, Maé Poké, Missyou Poke, Poke House (rue de Châlon), Poke Shop Ledru-Rollin, Poketea Factory, Poké
  Star, Poké Zone, Pokawa avenue de France, Bowl & Co, Poketea Factory (rue Raymond Losserand), Poké Fun, Poké Odessa, Poké
  Planet, Poké Zone (rue des Plantes), Poké'Up Alésia, Pokébo, Pokébol (rue Didot), Baguettes Bowl, Pokawa x2, Poke Me
  (bd de Vaugirard), Poké Shop Convention, So Fresh, Yumi Bowl (thaï), PokeGo, Poké Laumière, WePok. Rien de nouveau par
  rapport à Google.
- **Bing Cartes** : Poké Street Paris, Poké Laumière, Poké Go, Pokawa (Custine, Porte des Lilas). Rien de nouveau.
- **Uber Eats** : Topp'In, Coco Poke Time, Missyou, CreaTea, Poke Fun, Pokego ; et des marques vues seulement sur Uber Eats
  (voir « écartées »).
- **Guides** : Pokelife (62 rue du Chemin Vert, 11e), Pokawa Oberkampf, et dans rankeat Oahu, Poké Planet, Poké Fun, Poke
  Star, La French Poke, Iumi Bowl, Poke Parisien, Poke House Gare de Lyon.

## Fiches (16)

Déjà écrites par le premier agent, passées à `check.mjs` (✓), non réécrites :

| id | Composition conforme possible |
|---|---|
| `toppin-11e` | Oui : Crée ton poké sans sauce ni protéine (riz vinaigré, légumes, mangue) |
| `poke-parisien-11e` | Oui : à composer sans protéine, sans sauce ou sriracha |
| `mae-poke-12e` | Oui : poké à composer, huile d'olive ou vinaigre balsamique |
| `poke-planet-14e` | Oui : sur mesure, huile d'olive |
| `man-cha-15e` | Oui : à composer, « pas de sauce », sans protéine |

Écrites par moi (toutes ✓) :

| id | Source de la carte | Composition conforme possible |
|---|---|---|
| `missyou-poke-bowl-12e` | Uber Eats | Non : pas de poké à composer, tous les signatures ont avocat, tomate cerise ou edamame (maki concombre possible) |
| `createa-12e` | Uber Eats | Non : 3 pokés signature non conformes ; bao veggie à vérifier |
| `bowl-et-co-14e` | site officiel (foxorders) | Oui : bowl à composer riz vinaigré et lentilles, légumes, mangue, « sans sauce » |
| `poke-n-chill-15e` | site officiel | Oui : à composer riz, haricots rouges, lentilles, brocolis, betterave, sans sauce |
| `iumi-bowl-15e` | site de commande (Tastycloud) | Oui : à composer, « sans sauce », sans protéine ; desserts mangue et crème de coco mangue |
| `poke-go-19e` | Uber Eats | Oui : Poke veggie à composer, sauce facultative |
| `poke-laumiere-19e` | Deliveroo | Oui : à composer « sans protéine », sans sauce ; dessert mangue fraîche |
| `pokebo-14e` | aucune (`menu: null`) | Inconnu : carte introuvable |
| `poke-street-paris-18e` | aucune (`menu: null`) | Inconnu : carte introuvable (Instagram seulement) |
| `baguettes-bowl-15e` | aucune (`menu: null`) | Inconnu : carte introuvable |
| `so-fresh-15e` | aucune (`menu: null`) | Inconnu : carte introuvable (voir note sur So Fresh) |

## Adresses écartées

Fermées :

- Pokelife / Poke Life Paris, 62 rue du Chemin Vert (11e) : « Définitivement fermé » sur Google.
- Pokohana, 2B rue de Vaucouleurs (11e) : « Définitivement fermé » (encore listé sur Uber Eats).
- La French Poke, 53 rue de la Fontaine au Roi (11e) : « Fermé temporairement ».
- Pokeha, 37 bd de Reuilly (12e), et Poke.Bar75, 67 rue de Wattignies (12e) : définitivement fermés.
- Pimp My Poke (43 bis rue des Cinq Diamants) et Poké Love 13e (24 rue du Javelot) : définitivement fermés.
- Pokebart, 64 rue Cantagrel (13e) : « Fermé temporairement ».
- PoKé BowL, 105 rue Didot (14e) : définitivement fermé.
- Poke Bowl & Pizza, 6 rue Montbrun (14e) : « Fermé temporairement » (même adresse que City Poke, marque Uber Eats).

Pas un restaurant de poké (carte surtout japonaise, sushis, ramen ou autre) :

- Coco Poke Time, 36 rue Keller (11e) : carte Uber Eats surtout sushis, makis, chirashis (2 rubriques poké sur 16). Limite.
- Oahu (1 rue Léon Frot), Nataraj Poké Bowls & Sushi (129 rue Amelot), Akiro (25 rue Saint-Sabin), Osimka (3 rue du
  Capitaine Ferber, 20e) : restaurants japonais ou de sushis (catégorie Google, ouverture le soir), pokés parmi d'autres plats.
- Poke 4 Saisons, 8 rue Lamblardie (12e) : carte du site surtout plateaux de sushis et yakitoris (« Restaurant japonais »).
- Poké Fun, 86 rue Raymond Losserand, et Poke Odessa, 16 rue d'Odessa (14e) : même enseigne (le site pokeodessa.fr renvoie
  vers « pokefun-odessa » sur Deliveroo), carte surtout menus japonais, bentos, bo buns. Doublement écartés (chaîne et sushis).
- Poki Poka, 133 av. Simon Bolivar (19e) : restaurant de ramen (catégorie Google, site sans poké).
- Asian Food, 4 rue Lacretelle (15e) : spécialités asiatiques variées (poké, bánh mì, onigiri), carte non trouvée. Limite.
- Joytime, Galerie Oslo, 44 av. d'Ivry (13e) : salon de thé (bubble tea).
- Le Poke et Sushi, 79 rue de Patay (13e) : fiche Google vide (ni horaires, ni téléphone, un avis à 1/5), probable bar à
  sushis ; non retenu.
- Acai and You (70 rue Saint-Maur) : brunch et açaí. Oakberry (rue de la Roquette) : açaí.

Marques vues seulement sur Uber Eats, sans salle confirmée (Google ne les montre pas comme restaurants) :

- Poké Hut, Poke Time, Mon Poke Bowl : 25 rue du Rhin (19e), même cuisine de livraison (sections « Douaa crousti poulet »,
  ouverture jusqu'à 3 h 45).
- Poké Style (109 rue Manin, société à Villejuif), Poképoké (6 place Auguste Métivier, 20e, ouvert de 21 h 30 à 5 h 45),
  Poké House (1 rue Ramponeau, 20e, carte en espagnol), Pokawai (96 bd Kellermann, 13e), My Poke Bowl 13e (26 rue Damesme),
  City Poke (6 rue Montbrun, 14e), Poke Family (13 rue du Maine, même adresse que Bowl & Co), Poké Eat (117 rue Didot, 14e),
  Mazali Poké Montsouris (32 av. Reille, société dans le 8e), Bloomie Bowls Alésia (100 av. du Général Leclerc, société
  dans le 17e). Non vérifiées une à une (adresse Uber Eats seulement) : Pike Poke Convention, Poke Love 15e et 18e, Bread
  Poke, Poke Bowl Vaugirard, Poke & Co Vaugirard, Poke Oké, Poke Wave Paris 15, Chez Poke Bowl, Poke Paris Passion, Poke
  Dragon, Poke Fusion Paris, I Love Poke, Hawi Poke Bowl, Sweet Poke Bowl, The Poke Bowl Factory, Poke Jap, Honi Poki.
- Hors périmètre (adresse Uber Eats) : Yum Poké (Rosny), Pokehunter (Vitry), Pokito (Le Kremlin-Bicêtre), Poke & Fresh
  (Bagnolet).

## Chaînes repérées (pas à moi)

- Pokawa : Oberkampf (11e), avenue de France (13e), Gaîté (14e, fermé temporairement), Commerce et gare Montparnasse (15e),
  Custine (18e), Porte des Lilas (19e).
- PokeShop : Gare de Lyon (12e), Convention (15e). Poke Up : Oberkampf (11e), Alésia (14e). Fresh Poke : Michel Chasles (12e).
  Poke House : Gare de Lyon hall 3 (12e). WePok : 33 rue des Pyrénées (20e).
- Poketea / Poketea Factory : 5 rue Popincourt (11e, nommé « Poketea » sur Google) et 326 rue Saint-Martin (3e, aussi
  « Poketea ») en plus des Poketea Factory du 8e, du 12e et du 14e (201 rue Raymond Losserand, OSM). **Pas de fiche
  `poketea-...-11e` encore** : à l'agent chaînes.
- Poke Star : 26 av. Daumesnil (12e) et 29 rue du Rocher (8e), même nom sur Google. Le 8e existe déjà comme
  `poke-star-8e.json` (écrit comme indépendant par un autre agent) ; **pas de fiche pour le 12e** : à l'agent chaînes,
  qui devra aussi ajouter `chain` à la fiche du 8e.
- Poke Zone : 139 rue de Charenton (12e), 3 rue des Plantes (14e), 18 rue d'Abbeville (10e, « Poke Zone Abbeville »), et
  « Poké Zone 9 » sur Uber Eats. **Pas de fiche.**
- Atelier Poké : « L'Atelier Poke 14e », 105 bd Jourdan, et Atelier Poké, 18 rue Vignon (déjà en fiche
  `atelier-poke-9e.json`, écrite comme indépendant). Le suffixe « 14e » dans le nom Google suggère une enseigne à plusieurs
  adresses ; lien non prouvé. **Pas de fiche pour le 14e** : à trancher par l'agent chaînes.
- Hokey Poki : 11e (14 rue de Nice) et 15e (70 bis rue Dutot), notes très faibles. **Pas de fiche.**
- Poke Me : 90 bd Richard-Lenoir (11e, fermé temporairement), 1 rue Boyer-Barret (14e, définitivement fermé), 21 bd de
  Vaugirard (15e, OSM).
- Poke Fun : 86 rue Raymond Losserand et 16 rue d'Odessa (14e), surtout sushis.

## Note sur So Fresh

« SO FRESH poke bowl », 41 rue Lecourbe (15e), et « So Fresh poke », 21 rue aux Ours (3e), portent le même nom mais ont des
téléphones différents (09 53 39 02 85 contre 01 40 29 49 04) ; le 3e a une page Uber Eats et un site, le 15e aucun. Aucun
lien d'enseigne trouvé : fiche écrite comme indépendant (`so-fresh-15e`, sans carte). Si l'agent chaînes établit le lien,
la renommer.

## Confiance sur l'exhaustivité

Moyenne à bonne pour les restaurants en salle : chaque arrondissement a été couvert par au moins deux recherches Google
Maps (par code postal et centrées sur la carte), recoupées avec OpenStreetMap, Bing et Uber Eats, et aucune source
secondaire n'a fait apparaître de poké en salle absent de Google. Limites : Google Maps n'affiche qu'une vingtaine de
résultats par recherche et a été bloqué une heure ; le 13e, le 18e et le 20e ont très peu de pokés et une adresse
discrète a pu échapper ; les marques Uber Eats n'ont pas toutes été vérifiées une à une. Quatre fiches restent sans carte
(Pokébo, Poké Street Paris, Baguettes Bowl, So Fresh 15e).
