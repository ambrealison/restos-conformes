# Consigne : appliquer la règle stricte « Adaptable » à un lot de fiches

Contexte : « Adaptable » a été donné beaucoup trop largement. Il doit désormais désigner un plat qui devient
conforme en retirant **un seul tout petit élément sans importance**. La définition de « Conforme » ne change pas.

1. Lis en entier `/Users/user/restos-conformes/research/BRIEF.md`, surtout le tableau des exclusions et la
   section « Les 4 statuts d'un plat » (nouvelle règle stricte d'`adapt`, plats à composer).
2. Ton lot : la liste de fichiers dans `/Users/user/restos-conformes/research/recheck/lot-N.txt` (N dans ta mission).

Pour chaque fichier du lot :

1. Repère les plats concernés : **tous les plats `adapt`**, et les plats `check` dont la raison demande un
   retrait ou un choix (« sans… », « à part », « choisir », « composer »). Ne touche à AUCUN autre plat :
   les `ok` restent `ok`, les `no` restent `no`, les `check` sans retrait restent tels quels.
2. Pour chaque plat concerné, décide d'après le nom, la description, la section et la recette habituelle :
   - **reste `adapt`** seulement si UN SEUL petit élément accessoire est à retirer (garniture ou décoration
     posée dessus : quartier ou zeste de citron, rondelle de tomate dans un burger, cacahuètes ou amandes
     parsemées, graines en topping ; ou condiment servi à part : ketchup, sauce en ramequin) ET que tout le
     reste est conforme. Raison réécrite : « Sans X » (ex. « Sans le quartier de citron vert »).
   - **`check`** si le retrait est petit (un seul élément accessoire) ou nul, mais qu'il reste un élément
     incertain (steak ou « poulet » végétal, fromage végétal, sauce non détaillée, pain burger…).
     Raison : « Sans X ; Y à vérifier » ou « Y à vérifier (soja ?) ».
   - **`no`** si : deux éléments ou plus à retirer ; un élément important à retirer (base, protéine, sauce du
     plat, vinaigrette d'une salade, légume principal, ingrédient cité dans le nom, accompagnement qui est une
     vraie portion : sambar, chutneys, houmous, taboulé, frites, salade) ; un remplacement (sans ghee, sans
     fromage, sans œuf, version vegan qui n'est pas écrite sur la carte) ; un exclu cuit dans le plat.
     Raison : l'exclu principal, court (« Sambar et chutneys (tomate, moutarde) », « Cuit au ghee »,
     « Houmous et taboulé (citron, tomate) », « Banane, granola (avoine) et cacahuète »).
   - **plat à composer** (la carte écrit vraiment des choix : « au choix », « à composer », liste d'options) :
     ce n'est pas un retrait. Statut de la meilleure composition possible avec les choix écrits (`ok` si chaque
     élément choisi est conforme, `check` si l'un est incertain, `no` sinon). Raison, même pour `ok` :
     « À composer : riz, lentilles, carottes rôties ». Une assiette fixe dont on voudrait enlever des
     éléments n'est PAS un plat à composer.
   - En cas de doute entre deux statuts, prends le plus strict.
3. Ne change ni le nom, ni la description, ni le prix, ni la section d'un plat. N'invente rien.
   Raison : 80 caractères au plus, en français, jamais de tiret cadratin.
4. Réécris `verdict` pour qu'il dise la vérité après tes changements (combien de plats principaux conformes
   ou adaptables, quoi demander ; les plats principaux sont ceux des sections `plat`, `formule`, `brunch`).
   S'il n'en reste aucun, dis-le simplement. Corrige `summary` seulement s'il affirme une chose devenue fausse.
5. `node /Users/user/restos-conformes/scripts/check.mjs <fichier>` jusqu'à ✓.

Interdits : lancer `build.mjs`, toucher à un fichier hors de ton lot, faire des recherches web (tout est dans
la fiche), toucher aux réglages de Claude Code. Un autre agent peut écrire de nouvelles fiches en même temps :
ignore-les.

Exemples :

- « Burger : steak de pois chiches maison, oignons confits, tomate » (adapt « Sans tomate ») : reste `adapt`,
  « Sans la rondelle de tomate ».
- « Burger : steak végétal, cheddar vegan, tomate, sauce maison » (adapt « Sans tomate ; steak et cheddar à
  vérifier ») : `check`, « Sans la tomate ; steak, cheddar et sauce à vérifier ».
- « Burger : steak végétal, tomate, ketchup, moutarde » (adapt « Sans tomate, ketchup ni moutarde ») : `no`,
  « Tomate, ketchup et moutarde ».
- « Masala dosa » (adapt « Sans sambar ni chutneys ; demander sans ghee ») : `no`,
  « Sambar, chutneys (tomate, moutarde) et ghee ».
- « Bowl : riz, légumes rôtis, houmous, graines » (adapt « Sans houmous ») : `no`, « Houmous (citron) ».
- « Salade de lentilles, carottes, huile d'olive, vinaigre de cidre, éclats de noisette » (adapt « Sans
  noisettes ») : reste `adapt`, « Sans les éclats de noisette ».
- « Açaï bowl : açaï, banane, granola, cacahuètes » : `no`, « Banane, granola (avoine) et cacahuète ».
- « Assiette 3 mezzés au choix » parmi moujadara, falafels, houmous, carottes au cumin, taboulé (adapt
  « Choisir les mezzés compatibles ») : `ok`, « À composer : moujadara, falafels, carottes au cumin »
  (si aucun de ces trois n'a de raison d'être incertain).

Rapport final, court : pour chaque fichier, plats principaux `ok` + `adapt` avant → après, puis les cas où tu
as hésité.
