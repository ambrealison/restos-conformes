# Pokés : les petites chaînes laissées par l'agent des chaînes

Recherche du 5 décembre 2026. Périmètre : Poketea / Poketea Factory, Poke Star, Atelier Poké, Poke Zone, Hokey Poki,
Poke Me, Poke Fun, So Fresh, Kyu Poké, Hawaiian Poké Bowl, Bowly Passy. 5 fiches écrites (toutes ✓ avec `check.mjs`,
`lint-adapt.mjs` sans remarque), 2 fiches existantes vérifiées, aucune fiche existante modifiée.

## Méthode

- Lien d'enseigne vérifié par au moins deux indices parmi : téléphone et nom sur Uber Eats ou Deliveroo, carte, compte
  Instagram de l'enseigne, enseigne déclarée au registre des entreprises (API publique
  `recherche-entreprises.api.gouv.fr`, recherche par nom ou par adresse).
- Google Maps (navigateur intégré, sans connexion) : recherche par nom d'enseigne puis fiche de chaque adresse (statut,
  note, téléphone). Pas de blocage 429 pendant ce passage.
- Cartes : Uber Eats (données de la page et fenêtre de chaque bowl à composer) et Deliveroo (données de la page, groupes
  de choix), une carte lue par adresse quand les adresses n'ont pas la même carte.
- OpenStreetMap (Overpass) : refusé ce jour (406 ou panne serveur sur trois miroirs), non réessayé en boucle ; les
  données OSM de l'agent est-sud couvrent déjà ces enseignes.
- WebSearch : 5 utilisées.

## Sources

- Poketea Factory : Instagram https://www.instagram.com/poketeafactory/ (« PARIS 12 / 03 / 08 ») ; Uber Eats
  https://www.ubereats.com/fr/store/poketea-factory/JSgrDvFEWWyCbk2Y-xV5mQ (326 rue Saint-Martin, tél. 09 73 14 28 19) ;
  Uber Eats https://www.ubereats.com/fr/store/poke-tea/Lkxrbx08RK69_9D-KNv15Q (5 rue Popincourt, « Poke tea »,
  tél. 06 49 81 61 36) ; Google Maps « Poketea Paris » (4 adresses).
- Poke Star : https://pokestar.fr/ ; Deliveroo https://deliveroo.fr/fr/menu/Paris/Aligre/poke-star-paris-12 ; registre
  (H.Y. RESTO au 26 av. Daumesnil, ROYAL YUN au 29 rue du Rocher, enseigne POKE STAR chacune).
- Atelier Poké 14e : Google Maps « L'ATELIER Poke 14e » ; Deliveroo
  https://deliveroo.fr/fr/menu/paris/14eme-porte-dorleans/latelier-ile-de-france (« Poke Sushi »).
- Poke Zone : Uber Eats https://www.ubereats.com/fr/store/poke-zone-12/q1TNPI43QzWAc8bdl3tdvQ et
  https://www.ubereats.com/fr/store/poke-zone-14/IqxVFcrISbicPah2GSf4Ig (même téléphone 01 83 87 31 13) ; Deliveroo
  https://deliveroo.fr/fr/menu/Paris/10eme-gare-du-nord/poke-zone-abbeville ; registre (SARL CINQ ETOILES : siège
  3 rue des Plantes, établissement à enseigne POKE ZONE « d'Abbeville ») ; Google Maps « Poké Zone » (3 adresses).
- Hokey Poki : Google Maps ; Uber Eats https://www.ubereats.com/fr/store/hokey-poki-by-ete-edo/zScxFFslV02Gl7FR7dhO-Q ;
  site hokeypoki.fr (domaine parqué) ; registre (sociétés liées à Été Edo aux deux adresses).
- Poke Me : Google Maps (« POKE ME 9 », « POKE ME 11e », « POKE ME 14 », « POKE ME 16 », « Poke Me 5 », « Poke Me Labo ») ;
  Uber Eats https://www.ubereats.com/fr/store/poke-me/D7EXYt1dSxWXNslze2-XEA (Arcueil) ; registre ; page Gares & Connexions
  https://www.garesetconnexions.sncf/en/stations-services/paris-montparnasse/services-shops/poke-me (403, non lue) ;
  pokeme.fr (domaine à vendre).
- Poke Fun : Uber Eats https://www.ubereats.com/fr/store/poke-fun/SSoFv-qTXTGr0utEISdLFg ; registre (CHAXIAOMEI, enseigne POKE FUN).
- So Fresh : Google Maps (21 rue aux Ours) ; registre (SO FRESH OURS, cessée en 2023 ; SO FRESH LECOURBE et SO FRESH LIN au
  41 rue Lecourbe).
- Kyu Poké : Google Maps « Kyu Poké » et « Kyu Poké (Bonne Nouvelle) » ; registre (Z CARRE, enseigne KYU MADELEINE, 15 rue
  Duphot ; FOODIES & CO, sigle KYU, 9 rue du Faubourg Poissonnière) ; Instagram https://www.instagram.com/kyupoke/ (site
  kyupoke.com mort) ; carte partielle https://menufans.com/en-US/place/kyu-pok%C3%A9-madeleine-019b61beb91f747fbc089413bc9fd2f7.
- Hawaiian Poké Bowl, Bowly Passy : Google Maps ; registre.

## Fiches écrites (5)

| id | chain | Source de la carte | Composition conforme possible |
|---|---|---|---|
| `poke-zone-abbeville-10e` | Poke Zone | Deliveroo | Oui (`ok`) : deux pokés à composer, riz, falafel, mangue, carotte, radis, concombre, chou rouge, sésame, sans sauce |
| `poke-zone-charenton-12e` | Poke Zone | Uber Eats | Oui (`ok`) : deux pokés à composer, riz, falafel, mangue, chou rouge, radis, concombre, sésame, « pas de sauce » |
| `poke-zone-plantes-14e` | Poke Zone | Uber Eats | Oui (`ok`) : Poké bowl à composer « sans protéine », « sans sauce » ; l'autre composer impose une sauce (`check`) |
| `kyu-poke-madeleine-1er` | Kyu Poké | menufans (partielle, non datée) | Non écrite : signatures non conformes, poké sur mesure `check` (choix non publiés) ; desserts coco possibles |
| `kyu-poke-bonne-nouvelle-9e` | Kyu Poké | même carte | Idem |

Poke Zone : la carte diffère un peu d'une adresse à l'autre (choix des bowls, sauces), donc trois cartes lues. L'adresse
du 14e (ouverte jusqu'à 2h30 ou 3h30, note Google 3,0, avis centrés sur Uber Eats) ressemble surtout à une cuisine de
livraison : signalé dans sa fiche. Le siège de la société au 3 rue des Plantes a changé d'activité au registre en mars
2026, mais la page Uber Eats est active et les avis Google datent d'août 2026.

Kyu Poké : lien fondé sur la marque KYU déclarée par les deux sociétés et le nom Google « Kyu Poké (Madeleine) » /
« Kyu Poké (Bonne Nouvelle) » ; téléphones différents, pas de site, pas de page de livraison trouvée. Carte faible
(agrégateur, prix sans doute anciens), `complete: false`.

## Fiches existantes vérifiées, non réécrites

- `poketea-11e` et `poketea-factory-saint-martin-3e` (écrites par l'agent coupé) : ✓ avec `check.mjs`, rien à corriger.
- **Poketea et Poketea Factory ne sont pas la même marque.** Poketea Factory = 23 rue Jean Mermoz (8e), 178 rue du
  Faubourg Saint-Antoine (12e) et 326 rue Saint-Martin (3e, « Poketea » sur Google mais « Poketea Factory » sur Uber Eats,
  carte du même modèle) : l'Instagram de l'enseigne annonce « PARIS 12 / 03 / 08 ». Le Poketea du 5 rue Popincourt (11e)
  est une autre affaire : nom « Poke tea » sur Uber Eats, téléphone, société et carte différents (bobuns, gyozas), absent
  de l'Instagram. Les deux fiches sont donc justes telles quelles (`chain` « Poketea Factory » pour le 3e, aucun pour le 11e).
- Au registre, une société POKETEA PARIS MADELEINE (36 rue Godot de Mauroy, 9e) et une SAS POKE LOSSERAND (201 bis rue
  Raymond Losserand, 14e, vue sur OSM comme Poketea Factory) existent encore, mais Google ne montre aucun Poketea à ces
  adresses : pas de fiche.

## Écartés

- Poke Star, 26 av. Daumesnil (12e) : pas une chaîne (sociétés, téléphones différents ; pokestar.fr ne cite que le 12e) et
  surtout des sushis (Deliveroo : 8 pokés pour environ 56 sushis, makis, californias, menus). Pas de fiche, et pas de
  `chain` ajouté à `poke-star-8e`. Cas limite : Google le classe « Restaurant hawaïen ».
- L'Atelier Poke 14e, 105 bd Jourdan (ouvert en octobre 2026, 4,6 sur 34 avis) : sans lien avec `atelier-poke-9e`
  (carte, téléphone et société différents ; nom Deliveroo « Poke Sushi ») et carte surtout sushis (9 pokés pour plus de
  30 makis, californias, springs, menus). Pas de fiche, pas de `chain` sur la fiche du 9e. Cas limite, comme Poke Star.
- Hokey Poki (14 rue de Nice, 11e, 2,0 sur 3 avis ; 70 bis rue Dutot, 15e, 1,0 sur 1 avis) : marque de livraison
  « Hokey Poki by Ete Edo » du restaurant japonais Été Edo (même téléphone, sociétés liées), site mort, avis de 2023.
- Poke Me : 7 rue Blanche (9e) et 90 bd Richard-Lenoir (11e) « Fermé temporairement » ; 58 rue Monge (5e), 1 rue
  Boyer-Barret (14e) et 1 rue Mirabeau (16e) « Définitivement fermé » ; Poke Me Labo (41 rue Vergniaud, 13e) est un
  traiteur sans avis (cuisine centrale). Comptoir en gare Montparnasse : société active au registre et page Gares &
  Connexions (inaccessible, 403), mais rien sur Google Maps : **à vérifier sur place**, pas de fiche.
- Poke Fun, 86 rue Raymond Losserand (14e) : surtout des sushis (Uber Eats : 11 menus japonais, rolls, californias,
  makis, sushis, sashimis, temakis, pour 6 pokés). Pas un poké (confirme l'agent est-sud).
- So Fresh : pas une chaîne prouvée. La société du 21 rue aux Ours a été liquidée en 2023 (un autre exploitant tient
  l'adresse), le 41 rue Lecourbe est tenu par d'autres sociétés ; téléphones différents, pas de site ni de carte commune.
  `so-fresh-15e` reste sans `chain`.
- Hawaiian Poké Bowl : une seule adresse (« Hawaiian poké », 152 rue Montmartre, 2e, 4,8 sur 703 avis, ouvert ; une seule
  société au registre). Bowly Passy : une seule adresse (14 rue Jean Bologne, 16e, 4,1 sur 106 avis, ouvert) ; les autres
  Bowly (7 rue Gomboust, Boulogne) sont fermés au registre, et Bowly Wood (8e) est un autre concept. Ce ne sont pas des
  chaînes : pas de fiche ici.

## Pour l'agent des indépendants 1er-10e, 16e, 17e, Neuilly, Levallois

À 09h30, `hawaiian-poke-2e` venait d'être écrite par lui ; aucune fiche n'existait encore pour ces deux pokés
indépendants ouverts, à écrire par lui (ou à reprendre ensuite) :

- So Fresh, 21 rue aux Ours (3e) : 4,4 sur 246 avis, tél. 01 40 29 49 04, commande en ligne via joinpulp.com ; poké, bubble
  tea et quelques plats chinois selon les avis.
- Bowly Passy, 14 rue Jean Bologne (16e) : 4,1 sur 106 avis, tél. 01 71 50 51 11.

Les deux Kyu Poké (1er, 9e) sont écrits ici comme chaîne : ne pas les doubler.

## Confiance sur l'exhaustivité

Bonne pour les adresses de ces enseignes : chaque nom a été cherché sur Google Maps sur tout Paris (liste complète
atteinte, « fin de la liste »), recoupé avec le registre des entreprises (par nom et par adresse) et avec Uber Eats ou
Deliveroo. Limites : OSM indisponible ce jour ; le comptoir Poke Me de la gare Montparnasse reste incertain ; la carte de
Kyu Poké est partielle et ancienne ; deux cas limites poké ou sushis (Poke Star 12e, L'Atelier Poke 14e) tranchés comme
l'avait fait l'agent des chaînes.

## Dernières adresses (5 décembre)

Reprise des pistes laissées par l'agent des indépendants 1er-10e, 16e, 17e, Neuilly, Levallois. Google Maps (navigateur
intégré, sans connexion, pas de blocage 429), site et commande en ligne d'O'31, Uber Eats, registre des entreprises
(`recherche-entreprises.api.gouv.fr`), Rankeat. 4 fiches écrites, toutes ✓ avec `check.mjs`, `lint-adapt.mjs` sans
remarque ; aucune fiche existante modifiée. WebSearch : 3 utilisées.

### O'31 : un poké, chaîne de 3 adresses (fiches écrites)

Lien prouvé : le site https://www.o31paris.com/ (page livraison https://www.o31paris.com/livraison) cite Ponthieu,
« Washington » (« au pied de l'Arc de Triomphe ») et « Joubert » ; au registre, trois sociétés actives portent l'enseigne
O'31 (ASH & MIE au 2 rue Washington, PLAISIR & CO au 31 rue de Ponthieu, JOLLY BELLY au 8 rue Joubert ; un ancien O'31 au
54 rue du Faubourg-Montmartre est fermé). Carte : poké bowls et salades à composer, quelques salades signature, bubble tea ;
avis Google centrés sur « poke », « salade », « bubble tea ». Classé poké (`cuisine` Poké + Cantine healthy). Le domaine
o31paris.fr affiché par Google pour Washington ne répond plus ; le site actif est o31paris.com.

| id | Carte lue | Note Google | Plat possible pour JT |
|---|---|---|---|
| `o-31-ponthieu-8e` | commande en ligne officielle (Innovorder) https://1485.webordering.prod.aws.innovorder.io/home/3599/2/menu, plus https://www.o31paris.com/menu | 4,2 (339), « O'31/O'NAICHA » | `ok` : Pokébowl ou salade à composer, quinoa, concombre, carotte, mangue, radis, grenade, huile d'olive, sésame ; la commande en ligne laisse passer protéine et sauce |
| `o-31-washington-8e` | Uber Eats https://www.ubereats.com/fr/store/o31-washington/sliAskWvQfGvEWCXFjObMw (bowl seul, `complete: false`) | 4,3 (97) ; Uber Eats 4,8 (60) | `no` : protéine obligatoire (saumon, thon, crevettes, poulet ou œuf) ; bowl sans protéine à demander |
| `o-31-joubert-9e` | Uber Eats https://www.ubereats.com/fr/store/o31-joubert/TS3bNBqFSx24oldto1vVlA | 4,3 (93) | `ok` : salade à composer (quinoa, concombre, artichaut, cœur de palmier, olives, melon, huile d'olive) ; poké `no` (protéine et sauce obligatoires) |

### KIBO NO KI : un poké (rue de Provence) et un japonais (rue Vignon)

- 70 rue de Provence (9e), « KIBO NO KI Bubble Tea & Poke » : Google « Bar à poke », 4,7 (210), lun-sam 9h-20h, site
  kibonoki.com ; registre : KIBO BENTO PROVENCE (restauration rapide, active). Comptoir de pokés et bentos à composer.
  **Fiche `kibo-no-ki-provence-9e`** (`chain` « Kibo No Ki », même enseigne et même site que la rue Vignon). Carte : seule
  source texte trouvée, Rankeat https://rankeat.fr/restaurants/kibo-no-ki-paris-9e (relevée le 07/11/2026 sur la page de
  commande de l'adresse ; légumes non publiés, `complete: false`) ; pas de page Uber Eats ni Deliveroo pour cette adresse,
  la page de commande kibonoki.bykomdab.com ne s'affiche pas. Plat possible : `check` (protéine obligatoire, seuls les
  gyozas veggie peuvent convenir, farce non détaillée).
- 14 rue Vignon : restaurant japonais (Google « Restaurant japonais », 4,6 sur 1 946 avis ; le site se dit « spécialisé dans
  les ramen et les pokébowl revisités »). Uber Eats https://www.ubereats.com/fr/store/kibo-no-ki/X6Vsy60vRKmu9_N3unIDZQ :
  2 pokés à composer et 6 signatures, mais aussi ramens, udon, gyozas, takoyaki. **Pas de fiche ici** (japonais, cas
  limite) ; de toute façon rien pour JT : le poké à composer impose une protéine (karaage, tempura, tofu, saumon, bœuf,
  thon).

### Adresses d'annuaire écartées

- Pokawa, 33 av. de l'Europe (Levallois) : « Définitivement fermé » sur Google (4,3 sur 355 avis) ; page du localisateur
  `restaurants.pokawa.com/en/poke-bowl-levallois/` en 404.
- Poke House, 78 rue d'Aboukir (2e, « Petits Carreaux ») : « Définitivement fermé » sur Google.
- Poke House, 43 av. Trudaine (9e) : rien sur Google à ce nom ; l'adresse est aujourd'hui « Bonjour Bonsoir restaurant »
  (méditerranéen). Seule trace : eat-list.fr.
- Poke House, 31 rue d'Alsace (Levallois, « So Ouest ») : « Définitivement fermé » sur Google ; Poke Up occupe So Ouest
  (`poke-up-so-ouest-levallois` existe).
- Oh My Poke, 17 rue de Chartres (Neuilly) : absent de Google Maps (recherche par nom et par adresse), du site
  ohmypoke.fr (3 adresses, toutes dans le 8e) et d'Uber Eats (seul Washington). Au registre, une société OMP NEUILLY
  (restauration rapide, créée en 2021, active) est domiciliée à cette adresse : salle introuvable, **à vérifier sur place**,
  pas de fiche. Oh My Poke Victor Hugo (35 rue Copernic, 16e, 5,0 sur 20) est déjà en fiche.
- En passant : Poketea Factory, 34 rue André-Citroën (15e, annoncé à Levallois par eat-list) : aucun Poketea à cette
  adresse sur Google. Pas de fiche.

### Confiance

Bonne : chaque adresse a été vérifiée sur sa fiche Google (statut, note, horaires) et recoupée avec le site de l'enseigne,
Uber Eats ou le registre. Limites : carte de Washington réduite au bowl sur Uber Eats ; carte de KIBO NO KI Provence
connue seulement par Rankeat (agrégateur, légumes non listés) ; l'adresse OMP NEUILLY reste un doute.

## Toutes dernières pistes (5 décembre)

Reprise des quatre pistes laissées par l'agent des indépendants 1er-10e, 16e, 17e, Neuilly, Levallois (« Chaînes
repérées en plus » et « Vérifiés à la reprise »). Google Maps (navigateur intégré, sans connexion, pas de blocage 429),
Deliveroo et Uber Eats (données des pages publiques), registre des entreprises (`recherche-entreprises.api.gouv.fr`),
Paris Zigzag. **Aucune fiche écrite, aucune fiche existante modifiée** (pas de `chain` ajouté à `poke-parisien-11e`).
WebSearch : 2 utilisées (sans résultat utile).

### Canal Poké : les 4 adresses sont fermées

Source du recensement : Paris Zigzag https://www.pariszigzag.fr/bar-restaurant/restaurant/poke-bowl-paris/ (modifié le
30/03/2026, « désormais 4 adresses dans Paris »). Les quatre fiches Google Maps disent « Définitivement fermé » :

- Canal Poké - Canal Saint-Martin, 25 rue Bichat (10e), 4,7 sur 1 066 avis (Google y affiche aujourd'hui SUPER SUSHI
  PARIS, déjà noté par l'autre agent) ;
- Canal Poké - Opera, 5 rue de la Michodière (2e), 4,8 sur 203 avis ;
- Canal Poké - Saint-Honoré, 240 rue du Faubourg Saint-Honoré (8e), 4,7 sur 223 avis ;
- Canal Poké - Pigalle, 28 rue Pierre Fontaine (9e), 4,8 sur 463 avis.

Le site cité par l'article, canalpoke.com, redirige vers un domaine sans rapport ; canalpoke.fr n'existe pas ; aucune
société « Canal Poké » au registre. Pas de fiche.

### Poke Parisien, Faubourg Saint-Honoré : pas la même enseigne

- La page Deliveroo « Poké Parisien » (https://deliveroo.fr/fr/menu/paris/paris-8eme-faubourg-saint-honore/poke-parisien)
  est rattachée au quartier Faubourg Saint-Honoré, mais son adresse est le **42 rue de Berri (8e)**. Catégories « Bo Buns,
  Poke », un seul article en ligne (« Plat + boisson », 10 €), ouverture à 9h.
- Au 42 rue de Berri, Google Maps montre **Sushi Parisien** (restaurant de sushis, 3,9 sur 194 avis, ouvert) et aucun poké ;
  le registre y donne T&F COMPAGNIE, enseigne SUSHI PARISIEN (active). C'est donc une marque de livraison du restaurant de
  sushis, sans salle à ce nom.
- Poke Parisien du 11e : société SSK (nom commercial POKE PARISIEN), seule au registre à porter ce nom, 16 bd Beaumarchais ;
  le site https://pokeparisien.fr/ ne cite que cette adresse ; Google Maps ne montre qu'un Poke parisien.
- Conclusion : pas une chaîne. Pas de fiche pour le 8e, `poke-parisien-11e` laissée telle quelle.

### Poke Star du 10e : marque de livraison sans lien avec `poke-star-8e`

- Page Deliveroo « Poké Star » (https://deliveroo.fr/fr/menu/paris/10eme-gare-du-nord/poke-star) : active (fermée à
  l'heure de lecture, « Ouvre à 18:30 »), adresse **28 rue d'Hauteville (10e)**. Carte : 7 pokés à 13,90 € (saumon et/ou
  thon rouge, avocat, edamame, et ananas ou mangue ou grenade), deux formules, un cookie au beurre. Pas de poké à composer.
- Google Maps : aucun Poke Star à cette adresse (la recherche ne renvoie que ceux du 26 av. Daumesnil et du 29 rue du
  Rocher) ; le 28 rue d'Hauteville est occupé par OTORO Omakase (4,7 sur 127 avis). Registre à cette adresse : OTORO
  (créée en 2025) et CHAM D'HAUTEVILLE (enseigne SAE CHAM), aucune enseigne POKE STAR. L'agent ouest-centre avait déjà vu au
  même numéro la marque Uber Eats « Sunny Poké Bowl - Paris X », sans salle.
- Pas la même enseigne que Poke Star du 8e (ROYAL YUN) ni du 12e (H.Y. RESTO) : société différente, carte différente de
  https://pokestar.fr/ (bowls « Saumon », « Thon », « Daurade », « Star »), aucun identifiant de marque commun sur Deliveroo.
- Pas de fiche (marque de livraison, et de toute façon aucun plat possible pour JT : poisson, avocat et edamame dans
  chaque poké). Pas de `chain` sur `poke-star-8e`.

### VGT Bowl : même lieu que celui écarté, aucun plat principal possible

- Une seule adresse : Google Maps « VGT Bowl », 22 rue de Beaune (7e, dans le Carré Rive Gauche), saladerie, 4,2 sur
  134 avis, ouvert. La page Uber Eats où les buddha bowls végétariens ont été repérés
  (https://www.ubereats.com/fr/store/vgt-bowl/xfZQppgoQ_Gn2C-UxvoLIQ) porte la même adresse (22 rue de Beaune, 75007).
  C'est donc le lieu écarté par l'audit de la zone A, pas un autre.
- Carte Uber Eats (lue ce jour) : 6 buddha bowls « Printemps » à 12,90 €, 7 pokés, 3 toasts, 5 desserts. Classique :
  « Toast jambon de serrano », « Toast saumon fumé », pokés au saumon, au thon, au tarama. Pas un poké (rubrique poké
  secondaire).
- Aucun plat principal possible : chaque buddha bowl contient un exclu dans un élément principal (Le sud bowl : fenouil au
  citron, navets à la sauce soja ; Le tonic : carottes au citron ; Le végétal : tomate, asperge, pamplemousse ; Le
  gourmand : courgettes au citron, tomates ; Soft spicy : tomates cerises, poivrons ; L'Asian bowl : fèves de soja) ; les
  pokés ont tous edamame, avocat et ananas ; les toasts ont fromage, avocat, jambon ou saumon. Seuls desserts plausibles :
  compote de pommes à la vanille, perles de chia au lait de coco (coulis de fruits rouges à vérifier).
- Décision de l'audit confirmée : pas de fiche.

### Confiance

Bonne sur ces quatre pistes : chaque adresse a été lue sur sa fiche Google Maps et recoupée avec le registre et la page
de livraison. Seule limite : les marques de livraison (Poké Parisien du 8e, Poké Star du 10e) changent vite, mais aucune
n'a de salle à son nom.
