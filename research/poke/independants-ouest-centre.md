# Pokés indépendants : 1er à 10e, 16e, 17e, Neuilly-sur-Seine, Levallois-Perret

Recherche du 5 décembre 2026 (reprise d'un premier agent coupé avant son bilan). Périmètre : enseignes de poké à une
seule adresse dans Paris, Neuilly et Levallois réunis. 49 fiches au total : 28 écrites par le premier agent (vérifiées,
non réécrites) et 21 écrites dans cette session. Toutes ✓ avec `scripts/check.mjs`, `lint-adapt.mjs` sans remarque
(aucun plat `adapt`).

## Méthode et limites

- Première heure sans navigateur : les huit onglets du navigateur intégré étaient pris par d'autres agents. Travail avec
  curl et WebFetch : OpenStreetMap (Overpass), annuaires restaurants-de-france.fr et eat-list.fr (qui relaient fiches
  Google et photos de cartes), sites officiels. Uber Eats et Deliveroo refusent curl et WebFetch (403).
- Un onglet s'est ensuite libéré : Google Maps (sans blocage 429 cette fois) pour le statut, la note et les horaires de
  chaque candidat, puis une recherche « poké 750XX » par arrondissement du périmètre et pour les deux communes ; Uber Eats
  (recherche en retrait avec un point de recherche passé dans l'adresse, sans toucher au lieu enregistré) pour les cartes.
  Onglet fermé à la fin.
- Notes de l'agent coupé retrouvées dans le dossier de travail partagé : relevé Google Maps par quadrillage (« poke »,
  zoom 16) du matin, liste Uber Eats par quartier, photos de la carte de Moonwaï. Elles ont servi de liste de départ.
- Cartes lues sur des photos publiées par eat-list ou restaurants-de-france (panneaux en boutique, anciennes pages de
  site) : non datées, prix sans doute anciens, `source_kind: "autre"` et le plus souvent `complete: false`.
- WebSearch : 2 utilisées sur 10.

## Sources

- OpenStreetMap, Overpass : `https://overpass-api.de/api/interpreter` (restaurants, fast-foods et cafés de Paris, Neuilly,
  Levallois avec `cuisine~poke|hawai|bowl` ou `name~poké|bowl|hawaï`, puis recherche par noms de candidats), points
  rattachés à l'arrondissement par les contours officiels.
- restaurants-de-france.fr : listes « restaurant hawaïen »
  `https://restaurant-hawaien.restaurants-de-france.fr/ville/paris/` (et `?page=2`), `/ville/levallois-perret/`,
  `/ville/neuilly-sur-seine/`, fiches de Hawaiian poké, Kochaï, Mon Poké, Bowly Passy, Eat time, Hawaii Republic, So Fresh,
  O'31, The Heavenway, Moonwaï, Mama Hilo, Fresh'Bowl (`https://restaurant.restaurants-de-france.fr/f/fresh-bowl-6444959/menu/`).
- eat-list.fr : `https://www.eat-list.fr/paris-75/restaurant-hawaien-106` (4 pages, 73 lieux), pages par arrondissement
  (`/paris-1-75001/restaurant-hawaien-106` ... `/paris-17-75017/...`), Neuilly, Levallois, et fiche de chaque candidat
  (photos de cartes).
- Google Maps (navigateur intégré) : `https://www.google.com/maps/search/poké+750XX+Paris` pour 75001 à 75010, 75016,
  75017, `poké+Neuilly-sur-Seine`, `poké+Levallois-Perret`, `poke+bowl+75016/75017`, puis fiche de chaque candidat.
- Uber Eats : pages magasin citées dans les fiches (So Fresh, La petite cantine, Pokitime, Pho & Poké house) et pages
  lues pour écarter (Happy Bento, Novoora, Natumi, Bowly Levallois, PokeGo du 19e).
- Sites officiels : `http://www.hawaiian-poke.fr/` et sa carte `carte-menu-hawaiian-poke.pdf`,
  `https://pokitime-paris.fr/fr/services`, `https://uniiti.com/shop/pokitime` ; sites morts ou parqués : bowlypoke.com,
  eattime-paris.fr, pokekoa.fr (expiré), kochai.fr (à vendre), joinpulp.com/sofresh2, pokaina.com (erreur TLS),
  restaurant-kanteen.fr, fresh-cube.fr, dicepokeshapers.com, biobowls.fr.
- Guides : lebonbon.fr (2023), mademoisellebonplan.fr (mis à jour le 12/05/2026), doitinparis.com, sortiraparis.com
  (guide 248292, page illisible au-delà de l'introduction). Ils ne citent que des adresses déjà connues ou disparues.
- Notes de travail : `research/poke/petites-chaines.md` et le message du coordinateur (So Fresh et Bowly Passy à traiter ici).

## Adresses trouvées, par source

- Google Maps (relevé du matin et recherches de cette session) : tous les lieux des fiches ci-dessous, plus Kyu Poké
  (1er, 9e), KIBO NO KI Bubble Tea & Poke, Poke Sun, Poke Bento, Atelier Poké, Falafel O'Poke, Go sushi poke bubble tea,
  J10 Sushi & Poke Bowl, Umee, Poké Sushi & Co, Pot Pot, Mokaï, The Heavenway, Happy Bento, Novoora, Green by Kanteen,
  Natumi, Honey Home, Aloha Poke, Moonwaï, Take 6, Poke Bowl (rue Vernier), Bowly Levallois, Mizupoke, Pokè Eiffel,
  BÔL Poke Factory Châteaudun, POKE ME 9.
- OpenStreetMap : en plus des précédents, Dice Poké Shapers, Panda Bowl, Kpoké, Midi Bowl, Grand Bowl, Mom Poke, Bubble
  Sun, BoBoQ, Fresh & Cube, Biobowl, La Petite Cantine (Neuilly), FRESH'BOWL, Kanteen, Happy Bento.
- restaurants-de-france : Kochaï, Hawaiian poké, Mon Poké, Bowly Passy, Eat time, Hawaii Republic, So Fresh ; Mama Hilo et
  Kuke (Clichy, hors périmètre).
- eat-list : Pokaïna, eco bowl, Kochaï, Mon Poké, Poke Koa, Yumy Bowl, Moonwaï, et une vingtaine de noms absents de Google
  (voir « écartés »).
- Uber Eats : La petite cantine - Poké, So fresh poke, Pokitime, Pho & Poké house, Happy Bento, Novoora, Natumi.

## Fiches (49)

### Écrites par le premier agent (28), passées à `check.mjs` (✓), non réécrites

| id | Composition conforme possible |
|---|---|
| `cozypoke-10e` | Oui : poké moyen, riz vinaigré, légumes, mangue, falafel, sans sauce |
| `atelier-poke-9e` | Oui : « pas de protéine », « pas de sauce » |
| `poke-et-shake-7e` | Oui : Pokes Creation au falafel |
| `goutea-4e` | Oui : poké personnalisé sans protéine, huile d'olive ou sans sauce |
| `le-squab-5e` | Oui : falafel, huile d'olive ou balsamique |
| `konapoke-7e` | Oui : falafel ou sans protéine, sans sauce |
| `maikai-10e` | Oui : petit poké végétarien, huile d'olive |
| `pokebel-6e` | Oui : falafel maison, huile d'olive |
| `superbowl-16e` | Oui : sans protéine, sriracha ou sans sauce |
| `the-daily-levallois` | Oui : sans protéine, sauce mangue sésame |
| `o-9-poke-4e` | Poké non (protéine obligatoire) ; salade à composer conforme |
| `api-poke-6e` | À vérifier : choix non listés |
| `pokeo-levallois` | À vérifier : gyoza aux légumes seule protéine possible |
| `j-et-w-poke-10e`, `poke-five-17e`, `poke-sun-9e`, `poke-bento-9e`, `poke-bowl-9e`, `ono-poke-5e`, `poke-fresh-5e`, `poke-gourmand-5e`, `poke-louis-blanc-10e`, `heiko-poke-9e`, `fun-bowls-levallois`, `poke-sayori-17e` | Non : protéine animale ou tofu imposée, ou signatures seulement |
| `oyo-poke-bowl-8e`, `poke-star-8e`, `yapoke-8e` | Carte introuvable (`menu: null`) |

### Écrites dans cette session (21), toutes ✓

| id | Source de la carte | Composition conforme possible |
|---|---|---|
| `hawaiian-poke-2e` | PDF officiel (octobre 2023, encore en ligne) | Oui : My Veggie, riz blanc ou brun, daikon, takuan, pousses de soja au sésame |
| `kochai-10e` | photo du panneau (eat-list) | Oui : riz, concombre, radis, champignon, betterave, sésame, oignon frit, sans protéine ni sauce |
| `poke-koa-17e` | ancien site officiel (capture eat-list) | Oui : riz sushi, légumes, mangue, falafel veggie, sésame, sans sauce |
| `la-petite-cantine-neuilly` | Uber Eats | Oui : petit poke bowl, riz vinaigré, falafels, 4 légumes, sésame, sans sauce |
| `so-fresh-3e` | Uber Eats | Non : protéine obligatoire (poisson, crevettes, tofu, œuf) ; dessert tapioca coco mangue conforme |
| `pho-et-poke-house-1er` | Uber Eats (partielle) | Non lisible : signatures et bobuns exclus, poké à composer sans choix affichés |
| `pokitime-2e` | site officiel + Uber Eats | À vérifier : riz et garnitures conformes listées, protéine et sauce incluses non précisées |
| `fresh-bowl-levallois` | photo de l'affiche (restaurants-de-france) | À vérifier : choix non publiés |
| `mon-poke-9e` | affiche (eat-list) | À vérifier : choix non publiés |
| `pokaina-1er` | photo de carte (eat-list) | À vérifier : choix non publiés ; bao et wraps exclus |
| `eco-bowl-3e` | photo de l'ardoise (eat-list) | À vérifier : choix non publiés |
| `yumy-bowl-5e` | photos (eat-list) | À vérifier : seules les bases sont écrites |
| `bowly-passy-16e` | aucune (`menu: null`) | Inconnue |
| `mittsu-2e`, `kimi-poke-et-boba-4e`, `poke-nature-6e`, `eat-fresh-9e`, `pokesake-2e`, `eat-time-6e`, `pokego-saint-honore-1er`, `poke-bowl-5e` | aucune (`menu: null`) | Inconnue : ni site, ni page Uber Eats ou Deliveroo trouvée |

Remarques :

- `so-fresh-3e` : Google écrit 75002, Uber Eats 75003 ; la rue aux Ours est dans le 3e. Écrit ici comme indépendant à la
  demande du coordinateur (l'agent des petites chaînes n'a pas prouvé de lien avec `so-fresh-15e`).
- `bowly-passy-16e` : seule adresse Bowly ouverte. Bowly Levallois (25-29 av. André Malraux) est « Définitivement fermé »
  sur Google bien que sa page Uber Eats soit encore active ; la rue Gomboust est devenue Pokego.
- `la-petite-cantine-neuilly` : Uber Eats écrit « Neuilly-sur-Seine 92300 » ; la Base Adresse Nationale place le 1 rue de
  Lille à Neuilly (92200), à la limite de Levallois.
- `pokego-saint-honore-1er` : même nom que Poké Go (24 rue Eugène Jumin, 19e, fiche `poke-go-19e`) mais téléphones et
  horaires différents, pas de page commune : traité comme indépendant.
- `pho-et-poke-house-1er` et `pokitime-2e` : lieux mixtes (phở, cuisine asiatique) gardés parce que le poké est dans le nom.

## Adresses écartées

Fermées (Google) :

- Moonwaï, 10 rue Carnot (Levallois) : « Fermé temporairement » (5,0 sur 162 avis). Carte lue sur eat-list (poké à
  composer, protéine « comprise », riz vinaigré, carotte, concombre, radis, mangue... possible) : à reprendre s'il rouvre.
- Poke Bowl, 13 rue Vernier (17e) et Take 6, 203 av. Charles-de-Gaulle (Neuilly) : « Fermé temporairement ».
- Mizupoke (31 rue Saint-Lazare), Pokè Eiffel (137 rue Saint-Dominique), BÔL Poke Factory Châteaudun (14 rue de
  Châteaudun), Bowly Levallois : « Définitivement fermé ». POKE ME 9 (7 rue Blanche) et Poké Bar Neuilly : fermés
  temporairement (chaînes, déjà notées ailleurs).

Pas un restaurant de poké :

- Happy Bento (83 rue Victor Hugo, Levallois) : cuisine japonaise et coréenne (bentos, donburis, sushis, bibimbaps),
  pokés en une rubrique.
- Novoora (17 av. de Clichy, 17e), Natumi (48 rue de Berri, 8e) : surtout des menus de sushis (20 menus chez Natumi).
- Green by Kanteen (3 rue Ampère, 17e) : japonais (avis centrés sur les sushis).
- Honey Home (44 rue de Fleurus, 6e) : fusion asiatique, sushis, makis, gyozas autant que pokés.
- ALOHA POKE 馄饨 水饺 (30 rue de l'Exposition, 7e) : restaurant chinois (raviolis).
- Falafel O'Poke (229 rue Saint-Denis, 2e) : libanais halal, sandwichs falafel.
- Umee (5 rue Boileau, 16e) : asiatique, ramens. Poké Sushi & Co (78 rue de Longchamp, 16e), J10 Sushi & Poke Bowl
  (184 rue La Fayette, 10e), Go sushi poke bubble tea (164 rue Montmartre, 2e), Eat Day (73 rue Saint-Martin, 4e),
  Okazaki (5e), KoÏ Bowl (11 rue Tronchet, 8e) : sushis ou japonais.
- Mokaï (place Georges Pompidou, Levallois) : restaurant casher. The Heavenway (33 av. du Roule, Neuilly) : restaurant
  de quartier. The Cure (34 rue Notre-Dame-de-Lorette, 9e) : cuisine « d'humeurs », pas de poké.
- Hawaii Republic (21 rue de Cléry, 2e) : fiche Google sans avis, logée dans le coworking Schoolab Sentier ; pas retenu.
- Hors périmètre vus au passage : Mama Hilo devenu Kuke (Clichy), HAWAI POKE HOUSE (rue Thiers, Boulogne), Poke Day
  (Issy), Poke Up Saint-Germain (Saint-Germain-en-Laye), Fresh bowl (Montreuil), Eat Time (Saint-Fargeau-Ponthierry).

Noms vus seulement sur eat-list, OpenStreetMap ou de vieux guides, absents des recherches Google du jour (probablement
fermés ou remplacés, non vérifiés un à un) : Pobu (21 rue Vivienne), Great Day (36 rue de Cléry), Mijia (49 rue
d'Amsterdam), Poke And Co (8 rue de Vintimille), Label green (107 rue du Faubourg Poissonnière), La Poketerie (3 rue de
Provence), Poké Bar (12 bd Haussmann, 26 rue Marguerite de Rochechouart), Bar Bol (80 rue des Archives), Bio Bowl
(91 bd de Magenta, site mort), Cozy Factory (36 rue Saint-André des Arts), Pokeso (133 rue de Sèvres), Poké Hop (87 rue
de Sèvres), Mr Poke (338 rue Saint-Jacques), Kambos Poké (173 av. de Versailles), Poké Bio (18 rue Clairaut), In The Poke
(78 rue de Longchamp, aujourd'hui Poké Sushi & Co), Pok'n Bubble (167 rue de la Pompe, aujourd'hui Pot Pot), Konapoke
(18 rue Saint-Antoine, 4e), Ama Vida (enseigne italienne), Dice Poké Shapers, Panda Bowl, Kpoké, Midi Bowl, Grand Bowl,
Mom Poke, Bubble Sun, BoBoQ, Fresh & Cube ; guides anciens : Canal Poké (Bichat, Saint-Honoré, Opéra, Pigalle), Pacifico,
Aloha Café, Shaka Poke, Inuï, Natives, Ahipoké, Pokawa rue Mazarine.

Marques vues seulement sur Uber Eats (relevé de l'agent coupé, sans salle repérée sur Google, non vérifiées) : Poke Hut,
Mood Poke, Poke mania, Poke box, POKÉ VILLA, Poke & Moi Saint-Lazare, MTF Poke Bowl, Moé Poké, POK'N BUBBLE 8ème, Maison
Poké Boétie, Pok & Wok 16e, Japan Bowl Victor Hugo, Sushi&poke16, Poke eiffel, POKE BASTILLE, POKE HOME Paris 10, etc.

## Chaînes repérées (pas à moi)

- Déjà couvertes : Kyu Poké (`kyu-poke-madeleine-1er`, `kyu-poke-bonne-nouvelle-9e` ; « Gourmand Duphot » au 15 rue Duphot
  est l'ancien nom), Poke Zone (`poke-zone-abbeville-10e`), Poketea Factory (`poketea-factory-saint-martin-3e`), Oh My Poke,
  Poke Up, PokeShop, Pokawa, Fresh Poke, Hilo Bowls, La Maison du Poké Bowl, WePok, Poke House.
- **Sans fiche, à trancher par l'agent des chaînes** :
  - O'31 : 2 rue Washington (8e, « Restaurant hawaïen », 4,3 sur 97 avis), 31 rue de Ponthieu (8e, « O'31/O'NAICHA »,
    4,2 sur 339 avis), 8 rue Joubert (9e, OpenStreetMap, site o31paris.fr). Bowls, salades, bubble tea.
  - KIBO NO KI : 70 rue de Provence (9e, « Bubble Tea & Poke », bar à poke, 4,7 sur 210 avis) et 14 rue Vignon (japonais,
    ramens).
  - Adresses de chaînes vues sur eat-list à vérifier : Pokawa 33 av. de l'Europe (Levallois, page
    `restaurants.pokawa.com/en/poke-bowl-levallois/` citée par un moteur de recherche), Poke House 78 rue d'Aboukir (2e),
    43 av. Trudaine (9e) et 31 rue d'Alsace (Levallois), Oh My Poke 17 rue de Chartres (Neuilly), Poketea Factory
    34 rue André Citroën (annoncé à Levallois par eat-list, rue du 15e).

## Confiance sur l'exhaustivité

Bonne pour les pokés en salle ouverts : chaque arrondissement du périmètre et les deux communes ont été couverts par le
quadrillage Google du matin et par une recherche Google « poké » par code postal dans cette session (sans blocage), recoupés
avec OpenStreetMap, deux annuaires (restaurants-de-france, eat-list) et Uber Eats ; les dernières recherches n'ont fait
apparaître aucun poké ouvert nouveau. Limites : Google n'affiche qu'une dizaine de résultats par recherche sans connexion,
les noms vus seulement sur eat-list ou OSM n'ont pas tous été cherchés un à un, et les marques Uber Eats sans salle ne sont
pas vérifiées. Faiblesse principale : 8 fiches sans carte et 6 fiches à carte partielle (photos non datées), à compléter
sur place ou quand une page de livraison apparaîtra.

## Complément du premier agent (reprise à 10h50, après la limite d'usage)

Le « premier agent coupé » ci-dessus, c'est moi. J'ai réparti les cartes entre six sous-agents. Leurs rapports sont arrivés
après la rédaction de ce bilan, et deux sous-agents (6e-7e-16e, 17e-Levallois) ont été coupés par la limite d'usage sans
rapport. Aucune fiche n'a été réécrite. Les 49 fiches indépendantes du périmètre passent toutes `check.mjs` (✓, contrôle
de 10h50). Aucun doublon d'adresse, et aucune fiche indépendante ne double une fiche de chaîne (Poke House, PokeShop,
Poke Up, Oh My Poke, Fresh Poke, Poketea Factory, La Maison du Poké Bowl, WePok, Hilo Bowls, Pokawa, Kyu Poké, Poke Zone).

Recensement du matin (sources, pour mémoire) :

- Google Maps : quadrillage « poke » au zoom 16 sur tout le périmètre, puis au zoom 17 sur 1er, 2e, 8e, 9e et 10e. Ensuite
  « poke bowl 750XX » pour 75001 à 75010, 75016, 75017, Neuilly et Levallois. Une page 429 (CAPTCHA) est apparue après
  une soixantaine de requêtes, à la première requête « poké 750XX » ; arrêt sans contournement.
- Uber Eats : recherche « poke » en mode retrait depuis 16 points publics (Madeleine, Châtelet, Odéon, Champ-de-Mars,
  Passy, Victor-Hugo, Ternes, Batignolles, Neuilly, Levallois, Gare de l'Est, Marais, Panthéon, Montparnasse, Pigalle,
  Auteuil).
- Guides : sortiraparis.com (guide 248292, mis à jour le 18/02/2026), pariszigzag.fr (modifié le 30/03/2026), lebonbon.fr
  (2023).

### Corrections proposées, non appliquées (fiches existantes)

- `wepok-sentier-2e` (fiche de l'agent des chaînes) : sur la page Uber Eats de Sentier
  (https://www.ubereats.com/fr/store/wepok-sentier/90mACOjfSWWisf4nkc2ilQ), la protéine est obligatoire (Small 1,
  Large 2, parmi poisson, crevette, poulet, tofu). Le bowl à composer devrait passer de `ok` à `no`.
- `pho-et-poke-house-1er` : les choix sont lisibles sur Uber Eats
  (https://www.ubereats.com/fr/store/pho-%26-poke-house/Zliks0FUTiaeKDEDaD7qKg). Base obligatoire ; protéine obligatoire
  (tofu, bœuf, saumon, saumon grillé, crevettes, poulet) ; sauce facultative (soja sucré, soja salé, thaï, yuzu, saté,
  nuoc-mâm, aigre-douce). Bowl à composer : `no`. Note Uber Eats : 4,4 (50 avis).
- `mittsu-2e` (`menu: null`) : la carte est sur Deliveroo sous le nom « Raviolie Tibet poke roll »
  (https://deliveroo.fr/fr/menu/Paris/paris-2e-bourse/mittsu). Elle est mixte : momos, poké, rolls, plateaux de sushis.
  Le poké M ou XL impose 2 ou 3 protéines (poisson, crevettes, poulet, tofu) et une sauce (soja sésame, ponzu, teriyaki,
  spicy mayo, wasabi mayo) : `no`. Le poké végé contient du tofu : `no`. Reste à décider si c'est encore un poké.
- `poke-fresh-5e` : en réalité un restaurant de sushis (Uber Eats le classe « Japanese: Sushi », environ 90 plats de
  sushis contre 7 pokés). Selon la règle « bar à sushis », la fiche est à retirer.
- `kimi-poke-et-boba-4e` (`menu: null`) : Restaurant Guru le marque « temporairement fermé ». Il n'est ni sur Uber Eats
  ni sur Deliveroo. À traiter comme Moonwaï si Google confirme.

### Cas limites gardés, à arbitrer

- `goutea-4e` : 5 pokés pour environ 19 bubble teas, mais Deliveroo le présente d'abord comme un poké.
- `poke-sun-9e` : classé japonais ou sushis sur Google et Uber Eats, alors que la carte en ligne ne contient que des
  pokés sur mesure (`complete: false`).
- `poke-louis-blanc-10e` : surtout asiatique (bo buns, nouilles, wok), avec 3 pokés ; gardé pour « poké » dans le nom.
- `heiko-poke-9e` : franchise bordelaise d'une trentaine d'adresses, mais une seule à Paris selon le localisateur
  officiel (Nanterre est hors périmètre).
- `poke-star-8e` : sociétés et téléphones différents de Poke Star au 26 avenue Daumesnil (12e). pokestar.fr ne cite que le
  12e. Lien de chaîne non établi.
- `pokego-saint-honore-1er` et `poke-go-19e` : un sous-agent penchait pour une chaîne (même nom). Le bilan ci-dessus les
  garde indépendants (téléphones et horaires différents).
- `atelier-poke-9e` et `poke-bento-9e` (18 rue Vignon) : deux comptoirs distincts, exploités par des sociétés
  différentes, avec deux points OpenStreetMap. atelierpoke.com redirige vers des pages de spam.

### Vérifiés à la reprise (Google Maps de nouveau accessible, Uber Eats)

- VGT Bowl (22 rue de Beaune, 7e ; saladerie, 4,2 sur 134 avis) : pas un poké. La carte est surtout faite de buddha bowls
  végétariens ; la rubrique poké est secondaire et ses pokés contiennent edamame, avocat et ananas. Uber Eats :
  https://www.ubereats.com/fr/store/vgt-bowl/xfZQppgoQ_Gn2C-UxvoLIQ. Le lieu pourrait intéresser le recensement général
  (végétarien).
- Nako Saint-Dominique (83 rue Saint-Dominique, 7e) : fusion asiatique et sushis (https://na-ko.fr), pas un poké.
- BOWL UP healthy food (7 bis rue de Monceau, 8e) : « Définitivement fermé » sur Google.
- Sans fiche Google Maps, donc probablement des marques de livraison (non retenues) :
  - Sunny Poké Bowl - Paris X, 28 rue d'Hauteville, 10e (Uber Eats) ;
  - POKE HOME - Paris 10, 188 rue du Faubourg Saint-Martin (Uber Eats ; Google renvoie vers PokeShop) ;
  - French Poké, 2 rue Joseph Sansboeuf, 8e (Deliveroo) ;
  - poke bowl asia, 39 rue de Vaugirard, 6e (Uber Eats) ;
  - Pokai Martyrs (9e) et Extra Bowls 8ème (Deliveroo).
- Natives (44 rue de Lancry, 10e) : définitivement fermé selon Restaurant Guru.
- Hors périmètre, signalé à l'agent 11e-15e : La French Poke, 53 rue de la Fontaine au Roi, 11e (bar à poke, 4,8 sur
  210 avis, « Fermé temporairement »).

### Chaînes repérées en plus (pas à moi)

- POKE ME : POKE ME 9 (7 rue Blanche, fermé temporairement), sociétés POKE ME 14 (1 rue Boyer-Barret) et POKE ME 16
  (1 rue Mirabeau), Poke Me Bois-Colombes sur Uber Eats.
- KONAPOKE : Suffren (7e) et Puteaux. Puteaux est hors périmètre, donc `konapoke-7e` reste indépendant.
- Canal Poké (pariszigzag, 2026) : 25 rue Bichat (10e), 5 rue de la Michodière (2e), 240 rue du Faubourg Saint-Honoré (8e),
  28 rue Pierre Fontaine (9e). Au 25 rue Bichat, Google affiche aujourd'hui SUPER SUSHI PARIS.
- Poke Parisien a une adresse rue du Faubourg Saint-Honoré (8e) sur Deliveroo, en plus de `poke-parisien-11e`. Si c'est
  la même enseigne, c'est une chaîne.
- Une autre « Poke Star » apparaît sur Deliveroo (10e, Gare du Nord). Non vérifiée.
