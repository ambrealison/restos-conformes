# Consigne : auditer une zone et combler les trous

But : être sûr que la zone est couverte. Tous les restaurants **vegan** et **végétariens** encore ouverts
(restaurants, cantines, cafés qui servent des plats salés) doivent avoir une fiche, ainsi que les
pistes listées comme « jamais lues ». Les classiques restent une sélection : n'en ajoute que s'ils sont
bien notés et ont clairement plusieurs plats vegan sans tomate, soja ni citron.

1. Lis en entier `/Users/user/restos-conformes/research/BRIEF.md` (exclusions, statuts, format des fiches)
   et `/Users/user/restos-conformes/research/AGENT_MENU.md` (comment lire une carte).
2. Lis `/Users/user/restos-conformes/research/DEJA_VUS.md` : fiches existantes, adresses fermées ou écartées,
   pistes jamais lues. Ne réécris jamais une fiche existante et ne rajoute pas un établissement écarté
   (sauf si tu prouves qu'il a rouvert ou changé).
3. Recoupe ta zone avec au moins trois sources indépendantes, arrondissement par arrondissement :
   - Google Maps dans le navigateur intégré (recherches « restaurant végétalien 750XX », « restaurant végétarien 750XX »,
     « vegan 750XX » ; fais défiler la liste des résultats ; refuse les cookies non essentiels, ne te connecte à rien) ;
   - plantspack.com (pages `vegan-places/france/...`), spinach.guide, HappyCow par extraits de recherche ;
   - guides récents (Le Fooding, Time Out, Le Bonbon, Sortiraparis, Paris Secret) de 2025-2026.
4. Pour chaque restaurant manquant et ouvert : lis sa carte et écris sa fiche
   `/Users/user/restos-conformes/data/restaurants/<id>.json`, puis `node /Users/user/restos-conformes/scripts/check.mjs <fichier>`
   jusqu'à ✓. Ne lance pas `build.mjs`.
   - `id` : nom en minuscules sans accents, « & » devient « et », tout autre signe devient « - », puis
     `-` + suffixe : `1er`, `2e` … `20e`, `neuilly` ou `levallois`. Exemple : `so-nat-sentier-2e`.
     Vérifie que le fichier n'existe pas déjà.
5. Écris aussi le bilan de ta zone dans `/Users/user/restos-conformes/research/audit/<zone>.md` :
   sources consultées (URL), pour chaque arrondissement le nombre de vegan/végé trouvés par source,
   ce que tu as ajouté, ce que tu as écarté et pourquoi, ce qui reste incertain.

Règles inchangées : ne jamais inventer un plat, un prix ou une note ; garder les URL ; textes en français,
sans tiret cadratin ; noix de pécan et pousses de soja autorisées, banane plantain exclue.
Budget : au plus 25 WebSearch pour toute ta mission (les recherches sont partagées entre agents) ;
privilégie WebFetch et le navigateur. Ne contourne jamais un CAPTCHA, ne touche à aucun réglage de Claude Code.
Ferme tes onglets à la fin.

Rapport final, court : ajouts (id, plats principaux ok + adapt), écartés, et ton niveau de confiance
sur l'exhaustivité de la zone, avec la raison.
