# Pokés : les chaînes (au moins deux adresses dans Paris, Neuilly et Levallois)

Recherche du 5 décembre 2026. 36 fiches écrites, toutes avec le champ `chain`, toutes ✓ avec `scripts/check.mjs`
(aucun plat `adapt`, `lint-adapt.mjs` sans remarque). Aucune fiche existante réécrite (aucune fiche de chaîne de poké
n'existait avant ce passage ; `mae-poke-12e`, `poke-parisien-11e`, `poke-planet-14e`, `bowly-wood-8e`, `vegebowl-10e`
laissées telles quelles).

## Méthode et limites

- Google Maps (navigateur intégré, vue limitée sans connexion, 4 à 10 résultats par recherche) : « poke bowl 750XX Paris »
  pour les 20 arrondissements, Neuilly-sur-Seine et Levallois-Perret, puis recherche par nom d'enseigne. Les notes Google
  viennent de ces listes de résultats (note et nombre d'avis), lues le 05/12/2026.
- Après une cinquantaine de recherches, Google a renvoyé sa page « trafic exceptionnel » (HTTP 429). Je ne l'ai pas
  contournée et n'ai plus utilisé Google Maps : les adresses vues avant le blocage sont recoupées, les autres pistes
  restent « à vérifier » (voir plus bas).
- Cartes : site officiel quand il donne la carte (Pokawa, Poke House), sinon Deliveroo ou Uber Eats dans le navigateur
  (lecture des plats, prix et choix du bowl à composer). Une carte par chaîne, lue sur une adresse, appliquée à toutes ;
  exception : Poketea Factory, dont les deux adresses ont des cartes différentes (deux cartes lues).
- WebSearch : 4 utilisées sur 10.

## Sources

- Pokawa : localisateur https://restaurants.pokawa.com/ (165 restaurants, données intégrées à la page), carte
  https://pokawa.com/notre-carte/, tableau des allergènes
  https://pokawa.com/wp-content/uploads/2026/02/Tableau-des-allergenes-FRANCE-C3-2025.pdf (version du 01/12/2025),
  Deliveroo https://deliveroo.fr/fr/menu/Paris/villiers/pokawa-17eme
- PokeShop : Deliveroo https://deliveroo.fr/fr/menu/Paris/place-de-clichy/poke-shop-batignolles
- Poke Up : Deliveroo https://deliveroo.fr/fr/menu/Paris/8eme-europe/poke-up-paris-8 et
  https://deliveroo.fr/fr/menu/Paris/levallois-perret/poke-up-poke-bowl-et-bubble-tea-levallois
- Oh My Poke : site https://www.ohmypoke.fr/ (3 adresses), Deliveroo
  https://deliveroo.fr/fr/menu/paris/paris-8eme-saint-augustin/sas-miro/
- Fresh Poke : Deliveroo https://deliveroo.fr/fr/menu/paris/4eme-hotel-de-ville/fresh-poke-poke-and-sandwichs/
- Poketea Factory : Deliveroo https://deliveroo.fr/fr/menu/Paris/paris-8eme-faubourg-saint-honore/poketea-factory-mermoz
  et https://deliveroo.fr/fr/menu/Paris/Passerelle/poketea-factory
- La Maison du Poké Bowl : site https://lamaisondupokebowl.com/ (deux adresses), Deliveroo
  https://deliveroo.fr/fr/menu/Paris/paris-3e-temple/la-maison-du-poke-bowl
- Poke House : site https://poke-house.com/fr-fr/menu/, allergènes https://poke-house.com/fr-fr/allergenes/,
  localisateur https://poke-house.com/fr-fr/location/, Deliveroo
  https://deliveroo.fr/fr/menu/Paris/paris-1-louvre/poke-house-les-halles-2, Westfield
  https://www.westfield.com/fr/france/forumdeshalles/restaurants/poke-house/78069
- WePok : Deliveroo https://deliveroo.fr/fr/menu/Paris/paris-20eme-porte-vincennes/lx-food
- Hilo Bowls : Uber Eats https://www.ubereats.com/fr/store/hilo-bowls-saint-lazare/hnjAidPKQO-5DApVZKvK1w
- Poké Bar : site https://www.pokebar.fr/ (liste de 8 adresses, périmée) ; Poke Star : https://pokestar.fr/ et Deliveroo
  https://deliveroo.fr/fr/menu/Paris/Aligre/poke-star-paris-12
- Guide : https://www.sortiraparis.com/hotel-restaurant/restaurant/guides/248292-poke-bowl-paris (mis à jour le 18/02/2026)

## Adresses trouvées et fiches écrites

| Chaîne | Adresses (fiche) | Sources de l'adresse | Plat possible pour JT |
|---|---|---|---|
| Pokawa (8) | `pokawa-chateaudun-9e`, `pokawa-oberkampf-11e`, `pokawa-avenue-de-france-13e`, `pokawa-commerce-15e`, `pokawa-gare-montparnasse-15e`, `pokawa-villiers-17e`, `pokawa-custine-18e`, `pokawa-porte-des-lilas-19e` | localisateur + Google Maps (les 8) | `check` : Poké Création sans sauce, mais protéine obligatoire ; seuls les falafels conviennent, œuf selon Deliveroo, vegan selon le tableau des allergènes |
| PokeShop (7) | `pokeshop-chatelet-4e`, `pokeshop-saint-michel-6e`, `pokeshop-faubourg-saint-martin-10e`, `pokeshop-gare-de-lyon-12e`, `pokeshop-convention-15e`, `pokeshop-batignolles-17e`, `pokeshop-levallois` | Google Maps (les 7), Deliveroo et Uber Eats (Batignolles) | `ok` : Compose ton Bowl sans protéine (riz vinaigré, concombre, radis, carotte, mangue, grenade, sésame, sans sauce) |
| Poke Up (5) | `poke-up-saint-lazare-8e`, `poke-up-oberkampf-11e`, `poke-up-alesia-14e`, `poke-up-neuilly`, `poke-up-so-ouest-levallois` | Google Maps (les 5), Deliveroo (Paris 8, Levallois) | `no` : protéine obligatoire (animale ou tofu) ; dessert perles du Japon `ok` |
| Oh My Poke (4) | `oh-my-poke-washington-8e`, `oh-my-poke-boetie-8e`, `oh-my-poke-miromesnil-8e`, `oh-my-poke-victor-hugo-16e` | site (3) + Google Maps (4) ; Victor Hugo seulement sur Google, signalé dans sa fiche | `ok` : Créé Ton POKE sans protéine, sans sauce |
| Fresh Poke (3) | `fresh-poke-jacques-coeur-4e`, `fresh-poke-penthievre-8e`, `fresh-poke-michel-chasles-12e` | Google Maps (3), Deliveroo (4e) | `ok` : Poke à composé (riz, mangue, 5 légumes, sans protéine ni sauce) |
| Poketea Factory (2) | `poketea-factory-mermoz-8e`, `poketea-factory-faubourg-saint-antoine-12e` | Google Maps + Deliveroo (les 2) | Mermoz `ok` (bowl végétarien sans sauce) ; Saint-Antoine `check` (sauce obligatoire, sésame à vérifier) |
| La Maison du Poké Bowl (2) | `la-maison-du-poke-bowl-temple-3e`, `la-maison-du-poke-bowl-boetie-8e` | site + Google Maps + Deliveroo | `no` : protéine obligatoire ; Poke Vegan avec edamame et houmous |
| WePok (2) | `wepok-sentier-2e`, `wepok-pyrenees-20e` | Google Maps (2), Deliveroo (Pyrénées) | `ok` : Poke large sans protéine, sans sauce |
| Hilo Bowls (2) | `hilo-bowls-saint-lazare-8e`, `hilo-bowls-miromesnil-8e` | Google Maps (2), Uber Eats (Saint-Lazare) | `check` : Bowl Sur-Mesure à l'huile d'olive, liste des choix illisible (magasin fermé) |
| Poke House (1 confirmée) | `poke-house-forum-des-halles-1er` | Google Maps, Deliveroo, Westfield | `ok` : bowl à composer avec falafel bio, pois chiches, légumes, huile d'olive (choix lus dans le tableau des allergènes) |

Poke House n'a qu'une adresse confirmée dans le périmètre : fiche écrite quand même (carte lue), à signaler aux agents
des indépendants pour éviter un doublon.

## Adresses écartées

- Poké Bar : Opéra (24 rue du 4-Septembre) et Madeleine (3 rue Vignon) « définitivement fermé » sur Google ; Neuilly
  (140 bis av. Charles-de-Gaulle) « fermé temporairement » ; Artois (60 rue d'Artois), Cherche-Midi (84 rue du Cherche-Midi),
  Provence (60 rue de Provence), Levallois (36 av. de l'Europe) introuvables sur Google ; Champs-Élysées (120 rue La Boétie)
  est aujourd'hui Oh My Poke. Le site pokebar.fr est périmé. Aucune fiche.
- Pokawa Levallois (av. de l'Europe, cité par un article ancien) : absent du localisateur et de Google. Pokawa Gare du
  Nord : page du localisateur en 404.
- Ahi Poké (84 rue d'Hauteville, 10e) : définitivement fermé. Rainbowl Poké : rien trouvé à Paris.
- WePok 163 rue Saint-Martin, Oh My Poke Tronchet (11 rue Tronchet), Bowly Saint-Honoré (7 rue Gomboust) : définitivement fermés.
- Poke Star : 26 av. Daumesnil (12e) est un restaurant japonais (sushis, makis, californias, chirashis, plus une section
  poké) : pas un poké. Reste Poke Star 29 rue du Rocher (8e), seule adresse : pour les indépendants.
- Bowly : `bowly-wood-8e` (fiche existante) est « Bowly Wood Indian Kitchen », autre concept ; Bowly Passy (14 rue Jean
  Bologne, 16e) reste seule : pour les indépendants.
- Hawaiian Poké Bowl : une seule adresse (Hawaiian poké, 152 rue Montmartre, 2e) : pour les indépendants.
- Poke House Gare de Lyon (hall 3) : vue sur Google (2,8, 261 avis) mais lien avec la chaîne non confirmé (absente du
  localisateur, rien trouvé ailleurs) ; Poke House So Ouest (listée sur le site) : Google montre Poke Up à So Ouest. Pas de fiche.
- Hors périmètre : Pokawa (La Défense, Boulogne, Issy...), PokeShop Montrouge et Boulogne, Poke Up Saint-Germain-en-Laye,
  Les Lilas et Asnières, Poke House Les 4 Temps.

## Pistes non traitées (à vérifier, Google bloqué)

- POKE ME : pages Deliveroo au 7 rue Blanche (9e), 11e République, 5e Saint-Michel, 16e Auteuil, et un comptoir en gare
  Montparnasse (Gares & Connexions). Possible marque de livraison ; carte avec « poke bowl vegan » à personnaliser.
- Poke Zone : 3 rue des Plantes (14e, 3,0 sur 148 avis, avis évoquant une cuisine de livraison), 139 rue de Charenton
  (12e), page Deliveroo « Abbeville » (9e). Probable marque de livraison.
- So Fresh (21 rue aux Ours, 3e) et SO FRESH poke bowl (41 rue Lecourbe, 15e) : même enseigne ? non prouvé.
- Kyu Poké (15 rue Duphot, 1er) et Kyu Poké Bonne Nouvelle (9 rue du Faubourg-Poissonnière, décrit comme brasserie).
- Poketea (326 rue Saint-Martin, 3e) et Poke Tea (5 rue Popincourt, 11e, carte poké et bobun) : lien avec Poketea Factory
  non prouvé.

## Chaînes ou enseignes vues avec une seule adresse dans le périmètre (pour les indépendants)

Heiko Poké (76 rue La Fayette, 9e), Atelier Poké (18 rue Vignon, 9e, même adresse que Poke Bento), PokeBel (40 rue Jacob,
6e), Topp'in (115 bd Voltaire, 11e), Konapoke (61 av. de Suffren, 7e), Api Poke (21 bd du Montparnasse, 6e), Poke Star
(29 rue du Rocher, 8e), Bowly Passy (16e), Hawaiian poké (2e), Poke & Shake (7e), Mon Poké (12 rue Vignon), etc.
