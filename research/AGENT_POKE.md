# Consigne : recenser et lire les restaurants de poké

But : ajouter au site les restaurants de poké (poke bowls) ouverts de Paris (75001 à 75020), Neuilly-sur-Seine
(92200) et Levallois-Perret (92300). Un « restaurant de poké » vend surtout des poke bowls (bowls hawaïens à
composer ou signature). Un restaurant japonais ou un bar à sushis qui a un poké parmi d'autres plats n'en
fait pas partie.

1. Lis en entier `/Users/user/restos-conformes/research/BRIEF.md` (exclusions, 4 statuts avec la règle stricte
   d'« Adaptable » et le « plat à composer », format) et `/Users/user/restos-conformes/research/AGENT_MENU.md`
   (lecture d'une carte, chaînes, budget, navigateur).
2. Fiches déjà présentes : `ls /Users/user/restos-conformes/data/restaurants/`. N'en réécris aucune.

## Recensement

Croise au moins trois sources pour ton périmètre :

- Google Maps dans le navigateur intégré : « poke bowl 750XX », « poké 750XX » (ou Neuilly-sur-Seine,
  Levallois-Perret), fais défiler les résultats ; refuse les cookies non essentiels, ne te connecte à rien ;
- les localisateurs de restaurants des enseignes (page « nos restaurants ») ;
- Uber Eats, Deliveroo ou Just Eat (pages publiques de restaurants) ;
- guides récents 2025-2026 (Time Out, Le Bonbon, Sortiraparis, Le Fooding, Paris Secret : « meilleurs poke Paris »).

Ne garde que les adresses ouvertes (pas « définitivement fermé », pas de site mort).

## Lire la carte d'un poké

- Sources : site officiel, carte PDF, **tableau des allergènes** de l'enseigne (très utile : soja, moutarde,
  arachide, fruits à coque, lait, œuf par ingrédient ou par sauce), puis Uber Eats, Deliveroo, Just Eat.
- Mets les bowls signature en section `plat`, plat par plat, avec leur statut.
- Mets le bowl à composer en UN plat (section `plat`, nom tel qu'écrit, ex. « Compose ton bowl »), description
  = la liste des choix (abrégée si longue), statut et raison selon la règle du **plat à composer** : la meilleure
  composition possible avec les choix écrits, raison « À composer : riz vinaigré, mangue, concombre, carotte,
  sésame, sans sauce ». Une composition sans sauce et sans protéine est permise si c'est un vrai repas.
- Ajoute ensuite les choix du bowl à composer, groupés en sections de course `autre` (« Bases », « Protéines »,
  « Toppings », « Sauces »), chaque choix en plat avec son statut, pour que JT voie ce qu'il peut prendre.
- Pièges fréquents : tofu, edamame, sauce soja, shoyu, teriyaki, miso, « sauce sésame » (souvent soja),
  wakamé et salade d'algues assaisonnés (souvent soja : `check`), ponzu et yuzu (agrumes), citron vert,
  mayo épicée et sriracha mayo (œuf, moutarde), maïs, ananas, avocat, cacahuètes, noix de cajou caramélisées
  (vérifier), oignons frits (souvent ok), riz vinaigré (vinaigre de riz, sucre, sel : ok sauf agrume écrit).
  Lis les compositions des sauces quand l'enseigne les publie.

## Fiches

- Format du brief. `type` : `classique` (sauf poké 100 % vegan ou végétarien). `cuisine` : `["Poké"]`, plus
  éventuellement un second libellé de la liste (Japonaise, Cantine healthy, Fusion).
- `id` : nom de l'enseigne en minuscules sans accents, « & » devient « et », autre signe « - », puis le suffixe
  `1er`, `2e` … `20e`, `neuilly` ou `levallois`. Pour une chaîne, ajoute la rue ou le quartier avant le suffixe :
  `pokawa-montorgueil-2e`. Vérifie que le fichier n'existe pas déjà.
- Chaîne : ajoute le champ `"chain": "<Nom de l'enseigne>"`, lis la carte une fois, écris une fiche par adresse
  (même carte, adresse, horaires et note Google propres à l'adresse). Note Google lue sur la fiche Google Maps
  de l'adresse dans le navigateur ; si tu ne la trouves pas vite, `ratings: []` plutôt qu'une note devinée.
- Après chaque fiche : `node /Users/user/restos-conformes/scripts/check.mjs <fichier>` jusqu'à ✓.
  Ne lance PAS `build.mjs`.
- Écris le bilan de ton périmètre dans `/Users/user/restos-conformes/research/poke/<ton-perimetre>.md` : sources
  (URL), adresses trouvées par source, fiches écrites, adresses écartées (fermées, pas un poké) et pourquoi,
  chaînes repérées qui ne sont pas à toi.

Règles inchangées : ne jamais inventer un plat, un prix ou une note ; garder les URL ; textes en français, sans
tiret cadratin ; noix de pécan et pousses de soja autorisées, banane plantain exclue. Budget : au plus
10 WebSearch (le quota partagé est sans doute épuisé : continue alors avec WebFetch et le navigateur).
Ne contourne jamais un CAPTCHA, ne touche à aucun réglage de Claude Code. Ferme tes onglets à la fin.

Rapport final, court : fiches écrites (id, composition conforme possible ou non), écartés, et ton niveau de
confiance sur l'exhaustivité, avec la raison.
