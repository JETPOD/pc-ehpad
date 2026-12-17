/* Modules métier : aide-soignant diplômé (ASD) et agent de service hospitalier (ASH).
   Même format que data.js. Ces modules complètent le tronc commun (modules 1 à 5)
   et n'entrent pas dans l'événement « Parcours terminé ». */

Object.assign(window.SOURCES, {
  bion2022: { court: "CPias IdF, bionettoyage 2022", titre: "CPias Île-de-France. Bonnes pratiques de bionettoyage des locaux, 2022", url: "https://www.cpias-ile-de-france.fr/docprocom/ems/CPiasIdF-bionettoyage-2022.pdf" },
  bion2025: { court: "CPias Centre, bionettoyage 2025", titre: "CPias Centre-Val de Loire. Les basiques du bionettoyage quotidien en ES et EMS, 2025", url: "https://www.cpias-centre.fr/wp-content/uploads/2025/07/2025-CPIAS-ACTU-BIONETTOYAGE.pdf" },
  locaux2017: { court: "CPias Occitanie, entretien des locaux 2017", titre: "CPias Occitanie et Nouvelle-Aquitaine. Entretien des locaux dans les établissements de santé et établissements médico-sociaux, 2017", url: "https://www.cpias-ile-de-france.fr/docprocom/ems/CPiasOccNA_Entretien_Locaux_2017.pdf" },
  cdge2025: { court: "CPias Grand Est, C. difficile 2025", titre: "CPias Grand Est. Fiche prévention des infections à Clostridioides difficile, 2025", url: "https://cpias-grand-est.fr/wp-content/files/2025/09/Fiche-prevention-CLOSTRIDUM-DIFFICILE-2025.pdf" },
  cdiff2006: { court: "CTINILS, avis C. difficile 2006", titre: "Ministère de la Santé, CTINILS. Avis relatif à la maîtrise de la diffusion des infections à Clostridium difficile, 2006", url: "https://www.cpias.fr/nosobase/recommandations/Ministere_Sante/2006_avis_clostridium.pdf" },
  webi2026: { court: "CPias IdF, webinaire PS et PC 2026", titre: "CPias Île-de-France. Précautions standard, précautions complémentaires d'hygiène, webinaire du 20 janvier 2026", url: "https://www.cpias-ile-de-france.fr/formation/cpias/webi-pspc-200126.pdf" }
});

window.MODULES.push(
/* ============================== MODULE 6 : ASD ============================== */
{
  id: "m6", num: 6, metier: "ASD", titre: "Aide-soignant", sous: "Les gestes de l'ASD, du repas à la toilette",
  pitch: "Une journée d'aide-soignante à l'aile des Glycines. Repas, toilettes, constantes, transmissions : à chaque geste, le choix de la bonne protection, sans en faire trop.",
  color: "gale",
  retenir: [
    "L'ASD est souvent la première à repérer un signe d'alerte (diarrhée, toux, démangeaisons) : elle prévient l'IDE sans attendre et applique les PS ; les précautions complémentaires restent prescrites.",
    "L'équipement suit la précaution : tablier et gants pour le change en contact, surblouse à manches longues pour la gale, masque chirurgical dès l'entrée en gouttelettes.",
    "Le matériel partagé (tensiomètre, thermomètre, récipient de vidange) se désinfecte entre deux résidents ; en précautions complémentaires, il reste dans la chambre.",
    "Les résidents se frictionnent aussi les mains : avant les repas, avant et après les activités, après les toilettes."
  ],
  decisions: [
    { id: "m6d1", titre: "L'aide au repas", role: "ASD · AMP",
      ctx: "12 h, salle à manger. Vous aidez trois résidents à table, dont M. Dupont, qui revient des toilettes, et Mme Martin, qui a besoin d'aide pour couper sa viande.",
      q: "Que faites-vous avant et pendant le service ?",
      type: "choice",
      options: [
        { t: "Je propose une friction hydro-alcoolique à chaque résident avant le repas, en l'aidant si besoin, et je me frictionne les mains entre deux résidents que j'aide.", cat: "ok", fb: "L'hygiène des mains des résidents fait partie des précautions standard en lieu de vie : avant les repas et après les toilettes. Entre deux résidents, la friction du soignant évite de transporter la flore d'une assiette à l'autre." },
        { t: "Je mets une paire de gants pour tout le service, c'est plus hygiénique.", cat: "risque", fb: "Des gants portés en continu passent d'un résident à l'autre et ne remplacent pas l'hygiène des mains. Ils ne sont pas indiqués pour l'aide au repas, sauf contact avec un liquide biologique." },
        { t: "Je ne fais rien de particulier : les résidents se sont lavé les mains ce matin à la toilette.", cat: "risque", fb: "Les mains se recontaminent tout au long de la matinée, surtout après les toilettes. La friction avant le repas est un geste simple et efficace." },
        { t: "Je sers M. Dupont en chambre, puisqu'il revient des toilettes.", cat: "exces", fb: "Sortir des toilettes ne justifie pas de priver un résident du repas collectif. Une friction des mains suffit." }
      ],
      refs: ["proc", "ps2017", "bhre2026"] },
    { id: "m6d2", titre: "La toilette de M. Lambert", role: "ASD",
      resident: { nom: "M. Lambert", age: 77, chambre: "G02", tag: "Gale commune, traitement débuté hier" },
      ctx: "M. Lambert est en précautions contact gale. Vous allez réaliser sa toilette complète et refaire son lit.",
      q: "Quels gestes et équipements retenez-vous ? Cochez toutes les bonnes réponses.",
      type: "multi", missCat: "risque",
      items: [
        { t: "Surblouse plastifiée à manches longues et gants pour la toilette et la réfection du lit", need: true },
        { t: "Linge en sac en tissu rouge puis sac plastique, selon la fiche gale", need: true },
        { t: "En sortant : lavage des mains à l'eau et au savon, puis friction hydro-alcoolique", need: true },
        { t: "Matériel dédié qui reste dans la chambre", need: true },
        { t: "Une friction hydro-alcoolique seule en sortant suffit", need: false, cat: "risque", why: "Le produit hydro-alcoolique n'agit pas sur le sarcopte : il faut un lavage à l'eau et au savon, suivi d'une friction." },
        { t: "Masque FFP2 pour entrer dans la chambre", need: false, cat: "exces", why: "La gale se transmet par contact cutané prolongé, pas par l'air. Le FFP2 n'a pas d'indication." }
      ],
      fbOk: "C'est la fiche gale de la procédure : surblouse et gants, linge en double emballage, lavage des mains au savon puis friction, matériel dédié. Les manches longues protègent les avant-bras du contact cutané.",
      refs: ["proc", "gale2012"] },
    { id: "m6d3", titre: "La poche à urine", role: "ASD",
      resident: { nom: "M. Garnier", age: 79, chambre: "G03", tag: "Sonde urinaire à demeure" },
      ctx: "Fin de matinée : vous devez vider la poche de recueil de M. Garnier.",
      q: "Comment procédez-vous ?",
      type: "choice",
      options: [
        { t: "Friction, gants, je vide la poche par le robinet dans un récipient propre réservé à M. Garnier sans que le robinet le touche, je referme, je garde la poche sous le niveau de la vessie sans contact avec le sol, puis le récipient part au lave-bassin, je retire mes gants et je refais une friction.", cat: "ok", fb: "On ne déconnecte jamais la poche de la sonde : le système reste clos. Le contact avec l'urine justifie les gants ; le récipient individuel puis le lave-bassin évitent de transporter les bactéries d'une poche à l'autre." },
        { t: "Je déconnecte la poche de la sonde pour la vider plus vite dans les WC.", cat: "risque", fb: "Ouvrir le système clos fait entrer des bactéries dans la sonde et la vessie. La vidange se fait uniquement par le robinet." },
        { t: "J'utilise le même broc pour vider toutes les poches de l'aile, rincé à l'eau entre deux résidents.", cat: "risque", fb: "Un récipient partagé et simplement rincé transporte les bactéries urinaires, dont les BMR, d'un résident à l'autre. Récipient propre par résident, traité au lave-bassin." },
        { t: "Je mets un tablier, un masque et des lunettes pour chaque vidange.", cat: "exces", fb: "Masque et lunettes ne sont indiqués qu'en cas de risque de projection. Pour une vidange simple, gants et friction suffisent ; le tablier se discute si la tenue risque d'être mouillée." }
      ],
      refs: ["proc", "ps2017"] },
    { id: "m6d4", titre: "Trois selles liquides", role: "ASD",
      resident: { nom: "Mme Bernard", age: 90, chambre: "G05", tag: "Aucune précaution en cours" },
      ctx: "Au change de 14 h, vous constatez que Mme Bernard a eu trois selles liquides depuis ce matin. Elle a vomi une fois. L'IDE est au deuxième étage.",
      q: "Que faites-vous ?",
      type: "choice",
      options: [
        { t: "Je préviens l'IDE tout de suite, je réalise le change avec tablier et gants, j'élimine les protections dans la chambre, je fais une friction en sortant et je note les selles dans les transmissions.", cat: "ok", fb: "Le repérage précoce est le rôle clé de l'ASD. Les PS s'appliquent immédiatement ; l'IDE fait évaluer la situation pour que les précautions contact soient prescrites. Chaque cas compte pour repérer des cas groupés." },
        { t: "J'attends les transmissions de 18 h pour en parler.", cat: "risque", fb: "Une gastro-entérite se diffuse en quelques heures. Quatre heures de retard, ce sont des surfaces et des mains contaminées dans toute l'aile." },
        { t: "J'affiche moi-même les précautions contact sur la porte et je l'enferme dans sa chambre.", cat: "ecart", fb: "La mise en place des précautions complémentaires relève d'une prescription médicale. Enfermer un résident est une contention, qui exige une décision médicale encadrée." }
      ],
      refs: ["proc", "gea2010"] },
    { id: "m6d5", titre: "La tournée des constantes", role: "ASD",
      ctx: "Vous prenez tension et température chez huit résidents de l'aile, dont M. Caron, en précautions contact C. difficile.",
      q: "Comment gérez-vous le matériel ? Cochez toutes les bonnes réponses.",
      type: "multi", missCat: "risque",
      items: [
        { t: "Je désinfecte brassard et thermomètre avec une lingette détergente-désinfectante entre deux résidents", need: true },
        { t: "Chez M. Caron, j'utilise le matériel dédié qui reste dans sa chambre", need: true },
        { t: "Je fais une friction avant et après chaque résident", need: true },
        { t: "Je passe chez M. Caron en dernier", need: true },
        { t: "Je pose le tensiomètre sur le lit de chaque résident pendant la mesure", need: false, cat: "risque", why: "Le lit fait partie de l'environnement proche du résident. Le matériel se pose sur une surface propre ou se garde en main." },
        { t: "J'emporte le brassard de M. Caron pour la suite de la tournée après l'avoir essuyé", need: false, cat: "risque", why: "Le matériel dédié reste dans la chambre jusqu'à la levée. Les spores de C. difficile résistent aux lingettes habituelles." }
      ],
      fbOk: "Matériel partagé désinfecté entre deux résidents, matériel dédié en précautions complémentaires, friction à chaque résident, et résident en précautions contact en fin de tournée.",
      refs: ["proc", "ps2017", "cdiff2006"] },
    { id: "m6d6", titre: "La toilette de Mme Fontaine", role: "ASD", div: true,
      resident: { nom: "Mme Fontaine", age: 81, chambre: "G06", tag: "Porteuse connue d'EPC (OXA-48)" },
      ctx: "Mme Fontaine, porteuse digestive d'EPC, sans symptôme et continente, vous attend pour sa toilette au lavabo.",
      q: "Comment organisez-vous ce soin ?",
      type: "choice",
      options: [
        { t: "Précautions contact : affiche et chariot devant la porte, tablier pour tout soin direct, matériel dédié qui reste dans la chambre, toilette en fin de tournée.",
          cat: { loc: "ok", nat: "exces" },
          fb: { loc: "C'est la conduite de la procédure v03, qui place les porteurs de BHRe en précautions contact sans levée.", nat: "En EHPAD, le HCSP (R52) recommande de ne pas mettre en place de précautions contact pour un porteur de BHRe. Affiche et chariot n'apportent rien si les précautions standard sont bien appliquées, et signalent son statut à tous." } },
        { t: "Précautions standard strictes : friction avant et après, tablier pour la toilette, gants pour la toilette intime, excreta au lave-bassin, matériel désinfecté après usage, sans affiche.",
          cat: { loc: "ecart", nat: "ok" },
          fb: { loc: "C'est la recommandation HCSP de juin 2026, plus récente que la procédure v03, qui prévoit encore des précautions contact. Un projet de mise à jour de la procédure est en cours : suivez la procédure en vigueur et signalez la divergence à l'IDEC.", nat: "C'est la conduite HCSP 2026 (R52) et CPias : précautions standard rigoureuses, gestion soigneuse des excreta, l'EHPAD étant un lieu de vie." } },
        { t: "Surblouse, masque et double paire de gants, et elle reste en chambre pour ne contaminer personne.",
          cat: "exces",
          fb: "Aucun référentiel ne justifie cet équipement ni de priver une résidente asymptomatique de vie collective. Le masque n'a aucune indication pour un portage digestif." },
        { t: "Rien de particulier, ni tablier ni friction supplémentaire : elle n'est pas malade.",
          cat: "risque",
          fb: "Le portage digestif d'EPC se transmet par les mains et l'environnement, surtout lors de la toilette intime et des excreta. Les précautions standard doivent être appliquées sans relâche." }
      ],
      refs: ["proc", "bhre2026", "idf2023"] },
    { id: "m6d7", titre: "Le change en gastro-entérite", role: "ASD",
      resident: { nom: "M. Leroy", age: 85, chambre: "G04", tag: "PCC gastro-entérite" },
      ctx: "M. Leroy, en précautions contact pour gastro-entérite, vient d'avoir une selle liquide abondante. Vous refaites le change et le lit.",
      q: "Que deviennent les protections, le linge et la vaisselle ? Cochez toutes les bonnes réponses.",
      type: "multi", missCat: "risque",
      items: [
        { t: "Protections souillées en sac jaune, fermé et laissé dans la chambre puis doublé en sortant", need: true },
        { t: "Linge sale fermé dans la chambre, puis circuit normal du linge", need: true },
        { t: "Vaisselle : circuit normal", need: true },
        { t: "Le bassin passe au lave-bassin, jamais à la douchette", need: true },
        { t: "Vaisselle jetable obligatoire pour M. Leroy", need: false, cat: "exces", why: "La fiche contact de la procédure prévoit le circuit normal pour la vaisselle ; le lave-vaisselle suffit." },
        { t: "Je trie le linge souillé dans le couloir pour aller plus vite", need: false, cat: "risque", why: "Le linge sale se ferme au plus près du soin, dans la chambre, sans être secoué ni trié dans le couloir." }
      ],
      fbOk: "Déchets souillés de diarrhée infectieuse en filière DASRI (sac jaune), linge fermé dans la chambre, vaisselle en circuit normal, excreta au lave-bassin : c'est la fiche contact de la procédure.",
      refs: ["proc", "webi2026", "gea2010"] },
    { id: "m6d8", titre: "La toilette de Mme Petit", role: "ASD",
      resident: { nom: "Mme Petit", age: 90, chambre: "G14", tag: "Grippe confirmée, PCG" },
      ctx: "Mme Petit est en précautions gouttelettes pour une grippe. Elle tousse beaucoup. Vous entrez pour sa toilette au lit.",
      q: "Quel équipement portez-vous ?",
      type: "choice",
      options: [
        { t: "Masque chirurgical mis avant d'entrer et gardé tout le soin, tablier pour la toilette, gants pour la toilette intime, lunettes si elle tousse face à moi, friction en sortant après avoir retiré le masque.", cat: "ok", fb: "En précautions gouttelettes, le masque chirurgical se porte dès l'entrée dans la chambre. Les lunettes protègent des projections lors des quintes de toux ; le FFP2 est réservé aux gestes qui produisent des aérosols." },
        { t: "Je mets le masque seulement quand je suis près de son visage.", cat: "risque", fb: "Les gouttelettes se déposent dans tout l'environnement proche. Le masque se met avant d'entrer et se retire en sortant." },
        { t: "Masque FFP2 et surblouse à manches longues pour toute la toilette.", cat: "exces", fb: "Le FFP2 est réservé aux manœuvres à risque d'aérosolisation, comme une aspiration bronchique. Pour une toilette, le masque chirurgical suffit." }
      ],
      refs: ["proc", "resp2013", "hiver2023"] }
  ]
},
/* ============================== MODULE 7 : ASH ============================== */
{
  id: "m7", num: 7, metier: "ASH", titre: "Agent de service", sous: "Bionettoyage, chariot, produits : les gestes de l'ASH",
  pitch: "7 h, local ménage de l'aile des Glycines. Le bionettoyage protège tous les résidents, à condition de suivre le bon ordre, le bon produit et le bon temps de contact.",
  color: "pcp",
  retenir: [
    "Du plus propre au plus sale et du haut vers le bas : la chambre avant la salle de bains, le sol en dernier ; le résident protégé en premier, les chambres en précautions complémentaires en dernier.",
    "Le chariot reste dans le couloir ; déchets et linge sale sortent avant de commencer ; une lavette par passage, pliée en quatre, jamais retrempée.",
    "Gants à usage unique et tablier changés entre chaque chambre, friction au retrait ; pas de gants de ménage réutilisables.",
    "C. difficile : détergence, rinçage, puis eau de Javel à 0,5 % (1 litre à 2,6 % pour 4 litres d'eau froide), 10 minutes de contact, jamais mélangée avec un autre produit."
  ],
  decisions: [
    { id: "m7d1", titre: "L'ordre dans la chambre", role: "ASH",
      ctx: "Vous faites le bionettoyage quotidien de la chambre de M. Dupont, avant sa salle de bains.",
      q: "Remettez les étapes dans l'ordre.",
      type: "order", wrongCat: "risque",
      items: [
        "Évacuer les déchets et le linge sale",
        "Bandeau lumineux au-dessus du lit",
        "Chevet et adaptable",
        "Fauteuil",
        "Lit",
        "Poignées de porte",
        "Sol"
      ],
      accept: [[0, 1, 2, 3, 4, 5, 6]],
      fbOk: "Déchets et linge sortent d'abord. On nettoie ensuite du haut vers le bas et du plus propre au plus sale ; le sol se fait en dernier. La salle de bains vient après la chambre.",
      fbKo: "L'ordre attendu : déchets et linge, bandeau lumineux, chevet et adaptable, fauteuil, lit, poignées de porte, puis sol. Une étape à contresens ramène la saleté sur une surface déjà propre.",
      refs: ["bion2022", "bion2025"] },
    { id: "m7d2", titre: "L'ordre de la tournée", role: "ASH",
      ctx: "Ce matin, vous entretenez : le poste de soins, la chambre de Mme Girard (précautions protecteur), la chambre de M. Dupont (précautions standard), la chambre de M. Caron (contact C. difficile) et le local lave-bassin.",
      q: "Dans quel ordre organisez-vous votre circuit ?",
      type: "order", wrongCat: "risque",
      items: ["Poste de soins", "Chambre de Mme Girard (protecteur)", "Chambre de M. Dupont (standard)", "Chambre de M. Caron (C. difficile)", "Local lave-bassin"],
      accept: [[0, 1, 2, 3, 4], [1, 0, 2, 3, 4]],
      fbOk: "On commence par les locaux les moins à risque et par le résident protégé ; la chambre en précautions complémentaires et le local lave-bassin viennent en dernier.",
      fbKo: "Le résident immunodéprimé et les zones propres passent d'abord, la chambre de M. Caron et le local lave-bassin en dernier. Sinon, le matériel transporte les spores vers les résidents les plus fragiles.",
      refs: ["proc", "bion2022", "bion2025"] },
    { id: "m7d3", titre: "Gants de ménage", role: "ASH",
      ctx: "Votre collègue de nuit vous laisse ses gants de ménage en caoutchouc, rincés, sur le chariot : « Ils servent pour toutes les chambres, c'est plus pratique. »",
      q: "Quelle protection portez-vous pour le bionettoyage des chambres ?",
      type: "choice",
      options: [
        { t: "Des gants à usage unique, de préférence en nitrile à manchettes longues, et un tablier à usage unique, changés entre chaque chambre, avec une friction au retrait.", cat: "ok", fb: "Les EPI à usage unique se changent entre chaque chambre et local. Les gants de ménage réutilisables sont à proscrire : ils transportent les micro-organismes d'une chambre à l'autre et leur entretien n'est jamais garanti." },
        { t: "Les gants de ménage, rincés à l'eau entre deux chambres.", cat: "risque", fb: "Un rinçage à l'eau ne désinfecte pas. Les gants deviennent un relais de transmission entre toutes les chambres de la tournée." },
        { t: "Pas de gants : je me frictionne les mains après chaque chambre.", cat: "risque", fb: "Les gants protègent aussi l'agent des produits chimiques et des liquides biologiques. La friction se fait après leur retrait, pas à leur place." }
      ],
      refs: ["bion2022", "bion2025", "ps2017"] },
    { id: "m7d4", titre: "La lavette", role: "ASH",
      ctx: "Vous essuyez les surfaces hautes de la chambre avec le détergent-désinfectant en pulvérisateur.",
      q: "Quelles techniques sont correctes ? Cochez toutes les bonnes réponses.",
      type: "multi", missCat: "risque",
      items: [
        { t: "Pulvériser le produit sur la lavette, pas sur la surface", need: true },
        { t: "Plier la lavette en quatre et changer de face au fur et à mesure", need: true },
        { t: "Essuyer en un seul passage, sans va-et-vient", need: true },
        { t: "Laisser sécher pour respecter le temps de contact, sans rincer ni essuyer à sec", need: true },
        { t: "Retremper la même lavette dans le seau entre deux surfaces", need: false, cat: "risque", why: "La lavette sale contamine la solution du seau, puis toutes les surfaces suivantes. Une lavette par passage, éliminée dans le sac ou filet dédié." },
        { t: "Garder la même lavette pour les deux lits d'une chambre double", need: false, cat: "risque", why: "En chambre double, on change de lavette entre les deux zones résident." }
      ],
      fbOk: "Pulvériser sur la lavette limite les aérosols et protège les appareils sensibles à l'humidité ; un passage sans retour en arrière évite de redéposer la saleté ; le temps de contact conditionne la désinfection.",
      refs: ["bion2022", "bion2025"] },
    { id: "m7d5", titre: "Le chariot", role: "ASH",
      ctx: "Vous préparez votre chariot de ménage pour la matinée.",
      q: "Quelles pratiques sont correctes ? Cochez toutes les bonnes réponses.",
      type: "multi", missCat: "ecart",
      items: [
        { t: "Le chariot reste dans le couloir, il n'entre pas dans la chambre", need: true },
        { t: "Une partie propre et une partie sale bien séparées", need: true },
        { t: "Flacons identifiés et fermés, solution diluée renouvelée toutes les 24 heures", need: true },
        { t: "Chariot et accessoires nettoyés chaque jour avant de retourner au local ménage", need: true },
        { t: "Transvaser le détergent dans une bouteille d'eau minérale étiquetée", need: false, cat: "ecart", why: "Les emballages alimentaires sont proscrits : risque de confusion et d'ingestion, notamment par un résident désorienté." },
        { t: "Modifier la dilution de la centrale pour un produit plus efficace", need: false, cat: "ecart", why: "Les réglages de la centrale de dilution ne se changent pas. Un produit trop concentré abîme les surfaces sans gagner en efficacité ; trop dilué, il ne désinfecte plus." }
      ],
      fbOk: "Chariot hors de la chambre, propre et sale séparés, produits identifiés et renouvelés, entretien quotidien du chariot : c'est la base d'un bionettoyage fiable.",
      refs: ["bion2022", "bion2025"] },
    { id: "m7d6", titre: "La chambre de M. Caron", role: "ASH",
      resident: { nom: "M. Caron", age: 82, chambre: "G10", tag: "PCC C. difficile" },
      ctx: "Vous faites l'entretien quotidien de la chambre de M. Caron, en précautions C. difficile. L'établissement utilise l'eau de Javel pour ce protocole.",
      q: "Comment procédez-vous ?",
      type: "choice",
      options: [
        { t: "Nettoyage avec le détergent, rinçage, séchage, puis désinfection à l'eau de Javel à 0,5 % (1 litre de Javel à 2,6 % pour 4 litres d'eau froide), 10 minutes de contact, rinçage des surfaces en inox, avec des lavettes à usage unique.", cat: "ok", fb: "C'est la séquence de référence en trois temps. La Javel à 0,5 % agit sur les spores, à condition d'être appliquée sur une surface déjà nettoyée. Un détergent-désinfectant sporicide validé est une alternative si l'établissement l'a choisi." },
        { t: "Le détergent-désinfectant habituel, comme pour les autres chambres.", cat: "risque", fb: "Le détergent-désinfectant habituel n'est pas sporicide. Les spores de C. difficile survivent des semaines sur les surfaces." },
        { t: "Je mélange Javel et détergent dans le même seau pour gagner une étape.", cat: "risque", fb: "La Javel ne se mélange jamais avec un autre produit : le mélange inactive la Javel et peut dégager un gaz irritant. Elle s'applique après détergence et rinçage." },
        { t: "Javel pure sur toutes les surfaces, sans rinçage préalable.", cat: "risque", fb: "La Javel pure abîme les surfaces et irrite les voies respiratoires. Sans nettoyage préalable, la matière organique l'inactive." }
      ],
      refs: ["proc", "locaux2017", "cdge2025", "cdiff2006"] },
    { id: "m7d7", titre: "La chambre de Mme Fontaine", role: "ASH", div: true,
      resident: { nom: "Mme Fontaine", age: 81, chambre: "G06", tag: "Porteuse connue d'EPC (OXA-48)" },
      ctx: "Mme Fontaine est porteuse digestive d'EPC, sans symptôme. Vous organisez l'entretien de sa chambre.",
      q: "Quelle organisation retenez-vous ?",
      type: "choice",
      options: [
        { t: "Précautions contact : chambre faite en fin de circuit, lavettes à usage unique, déchets en sac jaune, matériel de ménage dédié.",
          cat: { loc: "ok", nat: "exces" },
          fb: { loc: "C'est la conduite de la procédure v03, qui place les porteurs de BHRe en précautions contact.", nat: "Le HCSP (R52) recommande de ne pas mettre en place de précautions contact en EHPAD pour un porteur de BHRe. Passer en fin de circuit n'est pas une faute, mais sac jaune et matériel dédié ne sont plus indiqués : la mesure clé est un bionettoyage quotidien soigneux (R51)." } },
        { t: "Bionettoyage quotidien soigneux de l'environnement proche et des sanitaires avec le détergent-désinfectant, lavettes changées, gants et tablier changés en sortant, friction ; filière de déchets habituelle.",
          cat: { loc: "ecart", nat: "ok" },
          fb: { loc: "C'est la recommandation HCSP de juin 2026 (R51, R52), plus récente que la procédure v03. Un projet de mise à jour de la procédure est en cours : suivez la procédure en vigueur et signalez la divergence à l'IDEC.", nat: "C'est la conduite HCSP 2026 : pas de précautions contact, mais un bionettoyage quotidien, car les BHRe peuvent persister dans l'environnement, surtout autour des sanitaires." } },
        { t: "Un entretien de la chambre une fois par semaine suffit : elle n'est pas en précautions.",
          cat: "risque",
          fb: "Les BHRe persistent dans l'environnement : le HCSP demande un bionettoyage quotidien de l'environnement du résident porteur (R51), quelle que soit la conduite retenue pour les précautions." },
        { t: "Javel à 0,5 % chaque jour sur toute la chambre et interdiction des visites.",
          cat: "exces",
          fb: "La Javel est réservée à des situations précises (C. difficile, certaines épidémies). Interdire les visites à une résidente asymptomatique n'est justifié par aucun référentiel." }
      ],
      refs: ["proc", "bhre2026", "bion2022"] },
    { id: "m7d8", titre: "Le plateau de Mme Petit", role: "ASH",
      resident: { nom: "Mme Petit", age: 90, chambre: "G14", tag: "Grippe confirmée, PCG" },
      ctx: "Vous apportez le plateau-repas de Mme Petit, en précautions gouttelettes, puis vous reviendrez le débarrasser.",
      q: "Comment procédez-vous ?",
      type: "choice",
      options: [
        { t: "Friction, masque chirurgical mis avant d'entrer, je pose le plateau, je ressors, je retire le masque et je refais une friction ; la vaisselle suit le circuit normal.", cat: "ok", fb: "Le masque chirurgical se porte dès l'entrée dans une chambre en précautions gouttelettes, même pour un passage bref. La vaisselle ne nécessite pas de circuit particulier." },
        { t: "Pas de masque : je ne fais que poser le plateau, je ne touche pas Mme Petit.", cat: "risque", fb: "Les gouttelettes atteignent toute personne proche du résident qui tousse, soin ou pas. Le masque protège aussi l'agent, qui pourrait ensuite contaminer d'autres résidents." },
        { t: "Masque FFP2, surblouse et vaisselle jetable.", cat: "exces", fb: "Le FFP2 est réservé aux précautions Air et aux gestes à risque d'aérosols. La vaisselle suit le circuit normal." }
      ],
      refs: ["proc", "resp2013", "hiver2023"] }
  ]
}
);

/* ============================== MODULE 8 : IDE ============================== */
window.MODULES.push({
  id: "m8", num: 8, metier: "IDE", titre: "Infirmier", sous: "Soins techniques, prélèvements et prévention",
  pitch: "Une journée d'infirmière à l'aile des Glycines. Pansements, prise de sang, prélèvement, aspiration, vaccination : les gestes techniques où l'IDE protège à la fois le résident et l'équipe.",
  color: "ide",
  retenir: [
    "Les soins s'organisent du plus propre au plus septique : plaie propre d'abord, plaie infectée et résidents en précautions complémentaires en dernier.",
    "Le chariot de soins reste dans le couloir : seul le matériel nécessaire au soin entre dans la chambre, et ce qui y est entré n'en ressort pas vers le stock.",
    "Prévention des AES : collecteur à portée de main, élimination immédiate sans recapuchonner, matériel sécurisé activé, gants pour tout geste exposant au sang.",
    "Le FFP2 est réservé aux gestes qui produisent des aérosols, comme l'aspiration bronchique ; la recherche de C. difficile se fait uniquement sur selles non moulées, et jamais pour contrôler la guérison."
  ],
  decisions: [
    { id: "m8d1", titre: "La tournée des pansements", role: "IDE",
      ctx: "Ce matin, quatre pansements à refaire : la cicatrice propre de Mme Martin (exérèse cutanée), l'escarre non infectée du talon de M. Garnier, l'ulcère de jambe surinfecté de Mme Roux, et le pansement de M. Caron, en précautions contact C. difficile.",
      q: "Dans quel ordre faites-vous les pansements ?",
      type: "order", wrongCat: "risque",
      items: ["Cicatrice propre de Mme Martin", "Escarre non infectée de M. Garnier", "Ulcère surinfecté de Mme Roux", "Pansement de M. Caron (C. difficile)"],
      accept: [[0, 1, 2, 3]],
      fbOk: "Du plus propre au plus septique : la cicatrice propre d'abord, puis la plaie chronique non infectée, la plaie infectée, et le résident en précautions complémentaires en fin de tournée.",
      fbKo: "L'ordre attendu va du plus propre au plus septique : Mme Martin, M. Garnier, Mme Roux, puis M. Caron. Commencer par une plaie infectée expose les plaies propres suivantes, même avec une hygiène des mains correcte.",
      refs: ["proc", "ps2017"] },
    { id: "m8d2", titre: "Le chariot de soins", role: "IDE",
      ctx: "Vous préparez votre chariot pour la tournée des pansements et des injections.",
      q: "Quelles pratiques sont correctes ? Cochez toutes les bonnes réponses.",
      type: "multi", missCat: "risque",
      items: [
        { t: "Le chariot reste dans le couloir ; je n'entre dans la chambre qu'avec le matériel nécessaire au soin", need: true },
        { t: "Friction avant de préparer le matériel et avant de toucher le chariot en sortant de chaque chambre", need: true },
        { t: "Flacons multidoses datés à l'ouverture et réservés à un seul résident quand c'est possible", need: true },
        { t: "Le matériel non utilisé entré dans une chambre en précautions complémentaires n'est pas remis dans le stock", need: true },
        { t: "J'ouvre les sachets de compresses à l'avance pour gagner du temps pendant la tournée", need: false, cat: "risque", why: "Une compresse déballée à l'avance n'est plus stérile et se contamine au fil de la tournée. On ouvre au moment du soin." },
        { t: "Je pose le chariot dans la chambre, au pied du lit, pour avoir tout sous la main", need: false, cat: "risque", why: "Le chariot qui entre dans les chambres transporte les micro-organismes d'un résident à l'autre. Il reste à l'extérieur." }
      ],
      fbOk: "Chariot hors de la chambre, matériel au juste besoin, friction aux bons moments, multidoses datés : ce sont les précautions standard appliquées au circuit du matériel de soins.",
      refs: ["proc", "ps2017"] },
    { id: "m8d3", titre: "La prise de sang", role: "IDE",
      resident: { nom: "M. Dupont", age: 91, chambre: "G12", tag: "Bilan sanguin prescrit" },
      ctx: "Vous réalisez le bilan sanguin de M. Dupont, un peu agité ce matin.",
      q: "Quelles mesures de prévention des AES retenez-vous ? Cochez toutes les bonnes réponses.",
      type: "multi", missCat: "risque",
      items: [
        { t: "Collecteur à aiguilles posé à portée de main, à côté du lit", need: true },
        { t: "Aiguille éliminée immédiatement dans le collecteur, sans la recapuchonner ni la désadapter à la main", need: true },
        { t: "Dispositif de sécurité de l'aiguille activé dès le retrait", need: true },
        { t: "Gants pour le prélèvement", need: true },
        { t: "Je remplis le collecteur jusqu'en haut avant de le fermer, pour ne pas le gaspiller", need: false, cat: "risque", why: "Un collecteur trop plein expose à une piqûre lors de l'introduction suivante. On respecte la limite de remplissage, puis on le ferme définitivement." },
        { t: "Double paire de gants pour tous les prélèvements", need: false, cat: "exces", why: "Les précautions standard prévoient une paire de gants, changée entre deux résidents ou deux soins. La double paire n'est pas recommandée en routine." }
      ],
      fbOk: "Collecteur à portée de main, élimination immédiate sans recapuchonnage, sécurité activée, gants : c'est la prévention des AES des précautions standard. Si un AES survient malgré tout, le kit AES du poste de soins s'applique sans attendre.",
      refs: ["ps2017", "aes", "proc"] },
    { id: "m8d4", titre: "Le prélèvement de selles", role: "IDE",
      resident: { nom: "M. Caron", age: 82, chambre: "G10", tag: "PCC C. difficile, traitement en cours" },
      ctx: "M. Caron est traité pour une infection à C. difficile depuis cinq jours. Ses selles sont moulées depuis trois jours. Une collègue propose de refaire une recherche de toxine « pour être sûr de pouvoir lever ».",
      q: "Que faites-vous ?",
      type: "choice",
      options: [
        { t: "Je ne refais pas de recherche : elle n'est indiquée que sur des selles non moulées, et la guérison se juge sur la clinique. Je transmets au médecin l'évolution des selles pour décider de la levée selon les critères de la procédure.", cat: "ok", fb: "Le portage de spores et de toxine peut persister après la guérison : un test de contrôle n'a pas d'intérêt et entraîne des traitements ou un maintien des précautions injustifiés. La levée repose sur des critères cliniques, sur prescription." },
        { t: "Je fais le prélèvement sur une selle moulée et je maintiens les précautions jusqu'au résultat négatif.", cat: "exces", fb: "Un test de contrôle est inutile et le laboratoire ne doit analyser que des selles non moulées. Attendre un résultat négatif prolonge les précautions sans raison et peut ne jamais aboutir." },
        { t: "Je lève moi-même les précautions puisque les selles sont moulées.", cat: "ecart", fb: "La levée relève d'une prescription médicale, sur des critères cliniques définis par la procédure. L'IDE transmet l'évolution, le médecin décide." }
      ],
      refs: ["proc", "cdiff2006", "cdge2025"] },
    { id: "m8d5", titre: "L'aspiration de Mme Petit", role: "IDE",
      resident: { nom: "Mme Petit", age: 90, chambre: "G14", tag: "Grippe confirmée, PCG" },
      ctx: "Mme Petit, en précautions gouttelettes pour une grippe, est encombrée. Le médecin a prescrit une aspiration bronchique.",
      q: "Quel équipement portez-vous pour ce geste ?",
      type: "choice",
      options: [
        { t: "Masque FFP2 ajusté avec test d'étanchéité, lunettes de protection, tablier ou surblouse selon le risque de projection, gants, et friction après le retrait de l'équipement.", cat: "ok", fb: "L'aspiration bronchique produit des aérosols : c'est l'une des situations où le FFP2 remplace le masque chirurgical, même en précautions gouttelettes. Les lunettes protègent des projections." },
        { t: "Masque chirurgical, comme pour les autres soins en précautions gouttelettes.", cat: "risque", fb: "Le masque chirurgical ne protège pas suffisamment des aérosols produits par l'aspiration. Pour ce geste précis, le FFP2 est indiqué." },
        { t: "FFP2, et je passe Mme Petit en précautions Air jusqu'à la fin de son traitement.", cat: "exces", fb: "Le FFP2 est lié au geste, pas au résident : la grippe reste en précautions gouttelettes. Les précautions Air sont réservées à la tuberculose, à la rougeole et à la varicelle." }
      ],
      refs: ["resp2013", "proc", "hiver2023"] },
    { id: "m8d6", titre: "La campagne de vaccination", role: "IDE · IDEC",
      ctx: "Octobre. L'IDEC vous confie l'organisation de la campagne de vaccination contre la grippe dans l'aile des Glycines.",
      q: "Comment l'organisez-vous ?",
      type: "choice",
      options: [
        { t: "Je recense les résidents à vacciner sur prescription, je recueille leur consentement ou celui de leur représentant, je trace chaque vaccination dans le dossier, et je relaie l'offre de vaccination auprès de tous les professionnels de l'aile.", cat: "ok", fb: "La vaccination des résidents et des professionnels est une mesure clé de prévention des épidémies d'infections respiratoires en EHPAD. La couverture vaccinale des soignants protège aussi les résidents, chez qui le vaccin est moins efficace." },
        { t: "Je vaccine les résidents ; les professionnels sont jeunes et en bonne santé, la vaccination ne les concerne pas.", cat: "risque", fb: "Les professionnels peuvent transmettre la grippe avant même d'avoir des symptômes. Leur vaccination fait partie des mesures recommandées en EHPAD." },
        { t: "Je vaccine tous les résidents le même jour sans recueillir de consentement, pour gagner du temps.", cat: "ecart", fb: "La vaccination repose sur une prescription et sur le consentement du résident ou de son représentant, tracés dans le dossier." }
      ],
      refs: ["ira2012", "hiver2023"] },
    { id: "m8d7", titre: "Une consultation à l'hôpital", role: "IDE",
      resident: { nom: "Mme Fontaine", age: 81, chambre: "G06", tag: "Porteuse connue d'EPC (OXA-48)" },
      ctx: "Mme Fontaine part demain en consultation de cardiologie au centre hospitalier, en ambulance.",
      q: "Que préparez-vous ?",
      type: "choice",
      options: [
        { t: "J'indique son portage d'EPC dans le document de liaison et je préviens le service d'accueil ; c'est à l'hôpital de décider de son éventuel dépistage selon son propre protocole.", cat: "ok", fb: "Le HCSP demande d'informer l'établissement d'accueil du statut de porteur de BHRe (R21). Le dépistage n'est pas réalisé par l'EHPAD : il relève de l'établissement qui accueille le résident." },
        { t: "Je ne mentionne pas l'EPC pour éviter qu'on refuse ou retarde sa consultation.", cat: "risque", fb: "Sans information, l'hôpital ne peut pas appliquer les mesures adaptées et le risque de transmission à d'autres patients augmente. Le statut de porteur ne justifie aucun refus de soin." },
        { t: "Je réalise un écouvillonnage rectal la veille pour fournir un résultat récent.", cat: "exces", fb: "Le HCSP recommande de ne pas dépister les porteurs connus en EHPAD (R17, R52). Le statut connu suffit ; l'hôpital décidera selon son protocole." }
      ],
      refs: ["bhre2026", "proc"] },
    { id: "m8d8", titre: "Le pansement de Mme Fontaine", role: "IDE", div: true,
      resident: { nom: "Mme Fontaine", age: 81, chambre: "G06", tag: "Porteuse connue d'EPC (OXA-48)" },
      ctx: "Mme Fontaine a une escarre sacrée non infectée. Vous refaites son pansement.",
      q: "Comment organisez-vous ce soin ?",
      type: "choice",
      options: [
        { t: "Précautions contact : affiche et chariot devant la porte, tablier, gants, matériel dédié qui reste dans la chambre, déchets en sac jaune, pansement en fin de tournée.",
          cat: { loc: "ok", nat: "exces" },
          fb: { loc: "C'est la conduite de la procédure v03, qui place les porteurs de BHRe en précautions contact.", nat: "Le HCSP (R52) recommande de ne pas mettre en place de précautions contact pour un porteur de BHRe en EHPAD. Placer son pansement en fin de tournée reste une bonne pratique, mais affiche, matériel dédié et sac jaune ne sont plus indiqués." } },
        { t: "Précautions standard rigoureuses : friction, tablier, gants pour le soin, matériel désinfecté après usage, pansement placé en fin de tournée, sans affiche.",
          cat: { loc: "ecart", nat: "ok" },
          fb: { loc: "C'est la recommandation HCSP de juin 2026, plus récente que la procédure v03. Un projet de version 04 de la procédure est en cours de validation : suivez la procédure en vigueur et signalez la divergence à l'IDEC.", nat: "C'est la conduite HCSP 2026 (R52) : précautions standard appliquées sans relâche, l'EHPAD étant un lieu de vie. La place en fin de tournée limite le transport de la bactérie vers les autres plaies." } },
        { t: "Pansement sans tablier, avec gants seulement : la plaie n'est pas infectée.",
          cat: "risque",
          fb: "Lors d'un pansement d'escarre sacrée, la tenue est exposée aux selles et aux exsudats. Le tablier fait partie des précautions standard pour ce soin, quel que soit le référentiel." },
        { t: "Surblouse, masque, lunettes et double paire de gants.",
          cat: "exces",
          fb: "Aucun référentiel ne justifie cet équipement pour un portage digestif sans projection attendue." }
      ],
      refs: ["proc", "bhre2026", "idf2023"] }
  ]
});
