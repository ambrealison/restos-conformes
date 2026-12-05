# Consigne : chercher les restaurants oubliés d'une catégorie

Contexte : le site couvre déjà les restaurants vegan et végétariens de Paris, Neuilly-sur-Seine et Levallois-Perret,
et une sélection de classiques. Des catégories entières où JT peut manger ont été oubliées (les pokés, par
exemple). Ta mission : une catégorie précise (voir ta mission), recensée de façon complète sur Paris (75001 à 75020),
Neuilly (92200) et Levallois (92300).

1. Lis en entier `/Users/user/restos-conformes/research/BRIEF.md` (exclusions, 4 statuts avec la règle STRICTE
   d'« Adaptable » et le « plat à composer », format) et `/Users/user/restos-conformes/research/AGENT_MENU.md`
   (lecture d'une carte, chaînes, navigateur).
2. Ne réécris aucune fiche existante (`ls /Users/user/restos-conformes/data/restaurants/`). Consulte
   `/Users/user/restos-conformes/research/DEJA_VUS.md` (fermés, écartés) et les bilans `research/audit/*.md`.
3. Recense ta catégorie avec au moins trois sources : Google Maps dans le navigateur intégré (recherches par
   arrondissement ou par grand secteur, fais défiler la liste), guides et articles 2025-2026, plateformes de
   livraison, localisateurs des enseignes. Croise aussi `/Users/user/restos-conformes/research/sources/plantspack-pas-encore-vus.json`
   (lieux Plantspack signalés vegan ou avec options vegan, pas encore sur le site).
4. Pour chaque lieu ouvert de ta catégorie, lis la carte et décide :
   - **au moins un plat principal `ok` ou `adapt`** (règle stricte) **ou un plat à composer conforme** :
     écris la fiche `data/restaurants/<id>.json`, puis `node /Users/user/restos-conformes/scripts/check.mjs <fichier>`
     jusqu'à ✓ ;
   - **aucun** : pas de fiche (le site ne l'afficherait pas), mais note-le dans ton bilan avec la raison en
     quelques mots (« tout au citron », « lentilles à la tomate »).
   - Carte introuvable : note-le dans le bilan, pas de fiche.
   - Chaîne : lis la carte une fois ; si elle a un plat principal possible, une fiche par adresse avec le champ
     `"chain"` ; sinon une seule ligne dans le bilan.
5. Bilan dans `/Users/user/restos-conformes/research/categories/<ta-categorie>.md` : sources (URL), lieux trouvés,
   fiches écrites, lieux lus sans plat possible (avec la raison), lieux non lus et pourquoi.

Règles : ne jamais inventer un plat, un prix ou une note (note Google lue sur la fiche Google Maps, sinon
`ratings: []`) ; garder les URL ; textes en français, sans tiret cadratin ; id selon la convention du brief
(nom sans accents, suffixe `1er`, `2e` … `20e`, `neuilly`, `levallois`). Ne lance pas `build.mjs`.
Budget : au plus 10 WebSearch (le quota partagé peut être épuisé : continue avec WebFetch et le navigateur).
Navigateur : ton propre onglet, cookies non essentiels refusés, aucune connexion, jamais de CAPTCHA contourné,
onglet fermé à la fin. D'autres agents utilisent le navigateur : si tous les onglets sont pris, avance avec
WebFetch et réessaie plus tard. Ne touche à aucun réglage de Claude Code.

Rapport final, court : fiches écrites (id, plats principaux ok + adapt), lieux lus sans plat possible (nombre et
raisons dominantes), et ton niveau de confiance sur l'exhaustivité.
