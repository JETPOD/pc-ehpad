/* Modules métier : aide-soignant diplômé (ASD) et agent de service hospitalier (ASH).
   Même format que data.js. Ces modules complètent le tronc commun (modules 1 à 5)
   et n'entrent pas dans l'événement « Parcours terminé ». */

Object.assign(window.SOURCES, {
  bion2022: { court: "CPias IdF, bionettoyage 2022", titre: "CPias Île-de-France. Bonnes pratiques de bionettoyage des locaux, 2022", url: "https://www.cpias-ile-de-france.fr/docprocom/ems/CPiasIdF-bionettoyage-2022.pdf" },
  bion2025: { court: "CPias Centre, bionettoyage 2025", titre: "CPias Centre-Val de Loire. Les basiques du bionettoyage quotidien en ES et EMS, 2025", url: "https://www.cpias-centre.fr/wp-content/uploads/2025/07/2025-CPIAS-ACTU-BIONETTOYAGE.pdf" },
  locaux2017: { court: "CPias Occitanie, entretien des locaux 2017", titre: "CPias Occitanie et Nouvelle-Aquitaine. Entretien des locaux dans les établissements de santé et établissements médico-sociaux, 2017", url: "https://www.cpias-ile-de-france.fr/docprocom/ems/CPiasOccNA_Entretien_Locaux_2017.pdf" },
  cdge2025: { court: "CPias Grand Est, C. difficile 2025", titre: "CPias Grand Est. Fiche prévention des infections à Clostridioides difficile, 2025", url: "https://cpias-grand-est.fr/wp-content/files/2025/09/Fiche-prevention-CLOSTRIDUM-DIFFICILE-2025.pdf" },
  cdiff2006: { court: "CTINILS, avis C. difficile 2006", titre: "Ministère de la Santé, CTINILS. Avis relatif à la maîtrise de la diffusion des infections à Clostridium difficile, 2006", url: "https://www.cpias.fr/nosobase/recommandations/Ministere_Sante/2006_avis_clostridium.pdf" },
  webi2026: { court: "CPias IdF, webinaire PS et PC 2026", titre: "CPias Île-de-France. Précautions standard, précautions complémentaires d'hygiène, webinaire du 20 janvier 2026", url: "https://www.cpias-ile-de-france.fr/formation/cpias/webi-pspc-200126.pdf" },
  ansesContenants: { court: "Anses, contenants des produits ménagers", titre: "Anses. Produits ménagers : les laisser dans leur contenant d'origine !", url: "https://www.anses.fr/fr/actualite/produits-menagers-laisser-leur-contenant-dorigine" },
  inrsContenants: { court: "INRS, ED 6075, p. 41", titre: "INRS. La restauration collective : prévention des risques liés aux produits d'entretien et au transvasement", url: "https://inrs.fr/dms/inrs/CataloguePapier/ED/TI-ED-6075/ed6075.pdf#page=43" },
  resp2024: { court: "SF2H, précautions respiratoires 2024", titre: "SF2H. Recommandations pour la prévention de la transmission par voie respiratoire, 2024", url: "https://www.sf2h.net/publications/guide-de-prevention-de-la-transmission-par-voie-respiratoire.html" },
  pcEsms2025: { court: "CPias Grand Est, précautions en ESMS 2025", titre: "CPias Grand Est. Précautions complémentaires en ESMS, version 4, 2025", url: "https://cpias-grand-est.fr/wp-content/files/2025/09/Tab_Precautions-complementaires-ESMS-2025.pdf" }
});

window.MODULES.push(
/* ============================== MODULE 6 : ASD ============================== */
{
  id: "m6", num: 6, metier: "ASD", titre: "Aide-soignant", sous: "Les gestes de l'ASD, du repas à la toilette",
  pitch: "Une journée d'aide-soignante à l'aile des Glycines. Repas, toilettes, constantes, transmissions : à chaque geste, le choix de la bonne protection, sans en faire trop.",
  color: "gale",
  retenir: [
    "L'ASD est souvent la première à repérer un signe d'alerte (diarrhée, toux, démangeaisons) : elle prévient l'IDE sans attendre et applique les précautions standard (PS) ; les précautions complémentaires restent prescrites.",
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
        { t: "Je préviens l'IDE tout de suite, je réalise le change avec tablier et gants, j'élimine les protections dans la chambre, je fais une friction en sortant et je note les selles dans les transmissions.", cat: "ok", fb: "Le repérage précoce est le rôle clé de l'ASD. Les précautions standard (PS) s'appliquent immédiatement ; l'IDE fait évaluer la situation pour que les précautions contact soient prescrites. Chaque cas compte pour repérer des cas groupés." },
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
      ctx: "Mme Fontaine, porteuse digestive d'entérobactérie productrice de carbapénémase (EPC), sans symptôme et continente, vous attend pour sa toilette au lavabo.",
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
      resident: { nom: "M. Leroy", age: 85, chambre: "G04", tag: "Précautions contact gastro-entérite" },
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
    "Du plus propre au plus sale et du haut vers le bas : la chambre avant la salle de bains, le sol en dernier. Prioriser la chambre du résident protégé et suivre le circuit défini avec l'équipe d'hygiène.",
    "Le chariot reste dans le couloir ; déchets et linge sale sortent avant de commencer ; une lavette par passage, pliée en quatre, jamais retrempée. Aucun produit d'entretien dans un contenant alimentaire.",
    "Pour l'entretien courant, changer de gants adaptés et de tablier à usage unique entre les chambres et pratiquer l'hygiène des mains avant de les enfiler et après leur retrait.",
    "C. difficile : détergence, rinçage, puis eau de Javel à environ 0,5 % de chlore actif selon le protocole (10 minutes de contact et rinçage des surfaces métalliques) ou détergent-désinfectant sporicide validé. Après le retrait des protections, laver les mains au savon, les sécher puis réaliser une friction hydro-alcoolique."
  ],
  decisions: [
    { id: "m7d1", titre: "L'ordre dans la chambre", role: "ASH",
      ctx: "Vous faites le bionettoyage quotidien de la chambre de M. Dupont, avant sa salle de bains.",
      q: "Remettez les étapes dans l'ordre prévu pour cette chambre.",
      type: "order",
      // Évacuation du sale avant l'essuyage et sol après les surfaces hautes.
      riskPairs: [
        [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6],
        [1, 6], [2, 6], [3, 6], [4, 6], [5, 6]
      ],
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
      fbKo: "Dans cette chambre, l'ordre attendu est : déchets et linge, bandeau lumineux, chevet et adaptable, fauteuil, lit, poignées, puis sol. Évacuer le sale en cours d'essuyage ou faire le sol avant les surfaces expose à resalir les zones traitées.",
      refs: ["bion2022", "bion2025"] },
    { id: "m7d2", titre: "L'ordre de la tournée", role: "ASH",
      ctx: "Ce matin, vous entretenez : le poste de soins, la chambre de Mme Girard (environnement protégé), la chambre de M. Dupont (précautions standard), la chambre de M. Caron (contact C. difficile) et le local lave-bassin. Vous organisez une seule tournée selon le circuit de cette aile.",
      q: "Dans quel ordre organisez-vous votre circuit ?",
      type: "order",
      // Priorité au résident protégé et séparation des étapes propres et à risque.
      riskPairs: [[1, 2], [0, 3], [0, 4], [1, 3], [1, 4], [2, 3], [2, 4]],
      items: ["Poste de soins", "Chambre de Mme Girard (environnement protégé)", "Chambre de M. Dupont (standard)", "Chambre de M. Caron (C. difficile)", "Local lave-bassin"],
      accept: [[0, 1, 2, 3, 4], [1, 0, 2, 3, 4]],
      fbOk: "Dans cette aile, on commence par le poste de soins et la chambre du résident protégé (dans l'un ou l'autre ordre), puis la chambre standard. On termine par la chambre C. difficile puis le local lave-bassin.",
      fbKo: "Suivez le circuit de cette aile : poste de soins et chambre protégée avant la chambre standard, puis chambre C. difficile et local lave-bassin. Revenir d'une zone à risque vers une zone propre favorise la contamination croisée.",
      refs: ["proc", "bion2022", "bion2025"] },
    { id: "m7d3", titre: "Gants de ménage", role: "ASH",
      ctx: "Votre collègue de nuit vous laisse ses gants de ménage en caoutchouc, rincés, sur le chariot : « Ils servent pour toutes les chambres, c'est plus pratique. »",
      q: "Quelle protection portez-vous pour le bionettoyage des chambres ?",
      type: "choice",
      options: [
        { t: "Des gants à usage unique adaptés au produit et un tablier à usage unique, changés entre chaque chambre, avec une friction avant de les enfiler et après leur retrait.", cat: "ok", fb: "Choisissez des gants adaptés au risque chimique selon la fiche de données de sécurité. Changez les protections à usage unique entre les chambres. Des gants de ménage partagés et simplement rincés peuvent transférer des micro-organismes." },
        { t: "Les gants de ménage, rincés à l'eau entre deux chambres.", cat: "risque", fb: "Un rinçage à l'eau ne désinfecte pas. Les gants deviennent un relais de transmission entre toutes les chambres de la tournée." },
        { t: "Pas de gants : je me frictionne les mains après chaque chambre.", cat: "risque", fb: "Les gants protègent aussi l'agent des produits chimiques et des liquides biologiques. La friction se fait après leur retrait, pas à leur place." }
      ],
      refs: ["bion2022", "bion2025", "ps2017"] },
    { id: "m7d4", titre: "La lavette", role: "ASH",
      ctx: "Le protocole de cette chambre prévoit un détergent-désinfectant en pulvérisateur, sans rinçage, pour les surfaces hautes.",
      q: "Quelles techniques sont correctes ? Cochez toutes les bonnes réponses.",
      type: "multi", missCat: "ecart",
      items: [
        { t: "Pulvériser le produit sur la lavette, pas sur la surface", need: true },
        { t: "Plier la lavette en quatre et changer de face au fur et à mesure", need: true },
        { t: "Essuyer en un seul passage, sans va-et-vient", need: true },
        { t: "Respecter le temps de contact indiqué, puis laisser sécher sans rincer ni essuyer à sec", need: true, missCat: "risque" },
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
        { t: "Flacons adaptés, identifiés et fermés ; durée d'utilisation des solutions diluées conforme à la fiche technique et au protocole", need: true },
        { t: "Chariot et accessoires nettoyés chaque jour avant de retourner au local ménage", need: true },
        { t: "Transvaser le détergent dans une bouteille d'eau minérale étiquetée", need: false, cat: "risque", why: "Même étiquetée, une bouteille d'eau peut être prise pour une boisson. Gardez le produit dans son contenant d'origine ou utilisez un contenant dédié, compatible et identifié, prévu par le protocole." },
        { t: "Augmenter légèrement la concentration prévue pour améliorer le nettoyage", need: false, cat: "ecart", why: "Respectez la dilution du fabricant. Un surdosage peut augmenter l'exposition chimique et laisser des résidus. Signalez tout problème de réglage de la centrale sans la modifier vous-même." }
      ],
      fbOk: "Gardez le chariot hors de la chambre, séparez le propre du sale et entretenez-le chaque jour. Utilisez des flacons adaptés et identifiés, dans la durée d'utilisation prescrite après dilution.",
      refs: ["bion2022", "bion2025", "ansesContenants", "inrsContenants"] },
    { id: "m7d6", titre: "La chambre de M. Caron", role: "ASH",
      resident: { nom: "M. Caron", age: 82, chambre: "G10", tag: "Précautions contact C. difficile" },
      ctx: "Vous faites l'entretien quotidien de la chambre de M. Caron, en précautions C. difficile. L'établissement utilise l'eau de Javel pour ce protocole.",
      q: "Comment procédez-vous ?",
      type: "choice",
      options: [
        { t: "Nettoyage avec le détergent, rinçage, séchage, puis désinfection à l'eau de Javel à environ 0,5 % de chlore actif (1 litre de Javel à 2,6 % pour 4 litres d'eau froide), 10 minutes de contact, puis rinçage des surfaces métalliques. J'utilise des lavettes à usage unique.", cat: "ok", fb: "Un sporicide s'applique selon le protocole retenu. Ici, on applique la Javel après nettoyage et rinçage. Après avoir retiré les protections, lavez vos mains au savon, séchez-les puis réalisez une friction hydro-alcoolique." },
        { t: "Le détergent-désinfectant habituel, sans activité sporicide.", cat: "risque", fb: "Pour cette chambre, il faut une désinfection avec un produit actif sur les spores de C. difficile." },
        { t: "Je mélange Javel et détergent dans le même seau pour gagner une étape.", cat: "risque", fb: "Appliquez la Javel seule, après détergence et rinçage. Mélangée à un autre produit, elle peut perdre en efficacité ou dégager des gaz dangereux selon le produit." },
        { t: "Javel non diluée sur toutes les surfaces, sans nettoyage préalable.", cat: "risque", fb: "Cette pratique cumule une concentration excessive et l'absence de nettoyage. Les matières organiques réduisent l'action de la Javel et une concentration excessive peut exposer l'agent et dégrader les surfaces." }
      ],
      refs: ["proc", "locaux2017", "cdge2025", "cdiff2006"] },
    { id: "m7d7", titre: "La chambre de Mme Fontaine", role: "ASH", div: true,
      resident: { nom: "Mme Fontaine", age: 81, chambre: "G06", tag: "Porteuse connue d'EPC (OXA-48)" },
      ctx: "Mme Fontaine est porteuse digestive d'entérobactérie productrice de carbapénémase (EPC), sans symptôme. Vous organisez l'entretien de sa chambre.",
      q: "Quelle organisation retenez-vous ?",
      type: "choice",
      options: [
        { t: "Précautions contact : chambre faite en fin de circuit, lavettes à usage unique, déchets en sac jaune, matériel de ménage dédié.",
          cat: { loc: "ok", nat: "exces" },
          fb: { loc: "C'est la conduite de la procédure v03, qui place les porteurs de BHRe en précautions contact.", nat: "En EHPAD, le HCSP recommande un bionettoyage quotidien (R51) et l'absence de précautions contact du seul fait du portage (R52). Le portage seul ne justifie ni le sac jaune ni le matériel dédié." } },
        { t: "Bionettoyage quotidien soigneux de l'environnement proche et des sanitaires avec le détergent-désinfectant, lavettes changées, gants et tablier changés en sortant, friction ; filière de déchets habituelle.",
          cat: { loc: "ecart", nat: "ok" },
          fb: { loc: "Cette réponse suit le HCSP 2026 (R51, R52). Dans le référentiel procédure v03, appliquez la procédure en vigueur et signalez la divergence à l'IDEC.", nat: "Le HCSP recommande un bionettoyage quotidien de l'environnement du résident porteur (R51) et des précautions standard (R52). Le produit et le circuit suivent le protocole d'entretien et de tri de l'établissement." } },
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
      ctx: "Vous apportez le plateau-repas de Mme Petit, en précautions respiratoires pour une grippe, puis vous reviendrez le débarrasser. Les deux passages sont brefs et aucun geste générant des aérosols n'est prévu.",
      q: "Comment procédez-vous ?",
      type: "choice",
      options: [
        { t: "À chaque passage, friction et masque chirurgical avant l'entrée, puis hygiène des mains à la sortie et après retrait du masque. La vaisselle suit le circuit habituel.", cat: "ok", fb: "Le masque chirurgical est adapté à ces passages brefs. Les mêmes précautions s'appliquent au débarrassage du plateau. La vaisselle suit le circuit habituel." },
        { t: "Pas de masque : je ne fais que poser le plateau, je ne touche pas Mme Petit.", cat: "risque", fb: "La grippe se transmet par voie respiratoire, même sans contact physique. Portez le masque dès l'entrée." },
        { t: "Masque FFP2, surblouse et vaisselle jetable.", cat: "exces", fb: "Pour ces passages brefs, le masque chirurgical suffit. Un FFP2 peut être indiqué si l'évaluation du risque le justifie, par exemple lors d'un geste générant des aérosols. La vaisselle suit le circuit habituel." }
      ],
      refs: ["proc", "resp2024", "pcEsms2025"] }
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
      resident: { nom: "M. Caron", age: 82, chambre: "G10", tag: "Précautions contact C. difficile, traitement en cours" },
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
        { t: "J'indique son portage d'entérobactérie productrice de carbapénémase (EPC) dans le document de liaison et je préviens le service d'accueil ; c'est à l'hôpital de décider de son éventuel dépistage selon son propre protocole.", cat: "ok", fb: "Le HCSP demande d'informer l'établissement d'accueil du statut de porteur de BHRe (R21). Le dépistage n'est pas réalisé par l'EHPAD : il relève de l'établissement qui accueille le résident." },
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

/* ---------------- Module 9 : médecin coordonnateur ---------------- */
Object.assign(window.SOURCES, {
  has2014atb: { court: "HAS, principes de prescription des antibiotiques 2014", titre: "HAS. Fiche mémo : principes généraux et conseils de prescription des antibiotiques en premier recours, 2014", url: "https://www.has-sante.fr/upload/docs/application/pdf/2014-02/fiche_memo_conseils_prescription_antibiotiques.pdf" },
  iuehpad2013: { court: "CCLIN/ARLIN, antibiotiques et infection urinaire en EHPAD", titre: "CCLIN/ARLIN. Bon usage des antibiotiques en EHPAD : infection urinaire, fiche 2013", url: "https://www.cpias.fr/nosobase/recommandations/cclin_arlin/EHPAD/V2013/ATB_InfUrinaire_VDef.pdf" },
  iuas2015: { court: "SF2H/SPILF, infections urinaires associées aux soins 2015", titre: "SF2H, SPILF, AFU. Recommandations de bonne pratique pour la prise en charge et la prévention des infections urinaires associées aux soins de l'adulte, 2015", url: "https://www.sf2h.net/k-stock/data/uploads/2015/05/recommandations_bonne-pratique-pour-la-prise-en-charge-et-la-prevention-des-infections-urinaires-associees-aux-soins-de-l-adulte-2015.pdf" },
  omedit2026: { court: "OMéDIT ARA, antibiothérapie en EHPAD 2026", titre: "OMéDIT Auvergne-Rhône-Alpes. Antibiothérapie en EHPAD, brochure 2026", url: "https://www.omedit-auvergne-rhone-alpes.ars.sante.fr/system/files/2026-04/2026_AntibioEhpad_Brochure_1.pdf" },
  grippeav2018: { court: "HCSP, antiviraux et grippe 2018", titre: "HCSP. Avis relatif à la prescription d'antiviraux en cas de grippe saisonnière, 16 mars 2018", url: "https://www.hcsp.fr/Explore.cgi/Telecharger?NomFichier=hcspa20180316_prescridantiviretgrippesaisonn.pdf" },
  tb2013: { court: "HCSP, enquête autour d'un cas de tuberculose 2013", titre: "HCSP. Enquête autour d'un cas de tuberculose : recommandations pratiques, 25 octobre 2013", url: "https://www.hcsp.fr/Explore.cgi/Telecharger?NomFichier=hcspr20131025_enquetecastuberculoserecoprat.pdf" },
  damri2026: { court: "CPias Occitanie, démarche DAMRI 2026", titre: "CPias Occitanie. Document d'aide à la mise en place de la démarche d'analyse et de maîtrise du risque infectieux (DAMRI), mise à jour 2026", url: "https://cpias-occitanie.fr/wp-content/uploads/2026/08/DAMRI-Document-daide-a-la-mise-en-place-de-la-demarche-dAnalyse-et-de-Maitrise-du-Risque-Infectieux-1-2.pdf" },
  hcsp2023ira: { court: "HCSP, infections respiratoires virales 2023", titre: "HCSP. Avis relatif à la prévention des infections respiratoires virales, 2023", url: "https://hal.science/hal-04234782v1/document" },
  damrioutil: { court: "Outil DAMRI en ligne", titre: "CHU de Besançon, réseau des CPias. Outil d'auto-évaluation DAMRI", url: "https://damri.chu-besancon.fr/" }
});

window.MODULES.push({
  id: "m9", num: 9, metier: "MEDEC", titre: "Médecin coordonnateur", sous: "Antibiotiques, alertes et pilotage du risque infectieux",
  pitch: "Une semaine de médecin coordonnateur à l'aile des Glycines. Un ECBU inattendu, une antibiothérapie à réévaluer, une grippe, une tuberculose, une admission de porteur de BHRe et le plan DAMRI : les décisions qui fixent le cadre pour toute l'équipe.",
  color: "medec",
  retenir: [
    "Une bactérie dans les urines n'est pas une infection : pas d'antibiotique ni d'ECBU de contrôle pour une bactériurie asymptomatique, y compris à BMR et sur sonde.",
    "Toute antibiothérapie se réévalue entre 48 et 72 heures, pour la durée la plus courte possible ; les antibiotiques les plus sélectionnants favorisent C. difficile et les BMR.",
    "Grippe : traitement antiviral des cas et prophylaxie des résidents contacts dans les 48 heures, sans attendre la confirmation ni tenir compte du statut vaccinal. Tuberculose : signalement sans délai à l'ARS, enquête pilotée par le CLAT.",
    "Le portage d'une BMR ou d'une BHRe ne justifie aucun refus d'admission. Le médecin coordonnateur porte la démarche DAMRI avec la direction, l'IDEC et l'EMH : peu de priorités par an, suivies par des indicateurs."
  ],
  decisions: [
    { id: "m9d1", titre: "L'ECBU de M. Henry", role: "Médecin coordonnateur",
      resident: { nom: "M. Henry", age: 83, chambre: "G11", tag: "Porteur connu d'E. coli BLSE" },
      ctx: "Une IDE de nuit a trouvé les urines de M. Henry « troubles et malodorantes » et a fait une bandelette, positive, puis un ECBU : E. coli BLSE à 10⁵ UFC/ml. M. Henry n'a ni fièvre, ni brûlure, ni douleur, ni changement de comportement.",
      q: "Que décidez-vous ?",
      type: "choice",
      options: [
        { t: "Pas d'antibiotique ni d'ECBU de contrôle. Je note « bactériurie asymptomatique » dans le dossier et je rappelle à l'équipe qu'odeur et aspect des urines ne justifient ni bandelette ni ECBU ; on surveille les signes cliniques.", cat: "ok", fb: "Une bactériurie asymptomatique n'est pas une indication d'antibiothérapie, y compris pour une BMR. Chez la personne âgée, une confusion ou une chute isolée doit conduire à rechercher d'autres causes et à réévaluer le résident. Un ECBU positif ne suffit pas à établir le diagnostic d'infection urinaire." },
        { t: "Je prescris un antibiotique adapté à l'antibiogramme pendant 7 jours pour éliminer la BLSE.", cat: "risque", fb: "Traiter une colonisation n'éradique pas durablement la BLSE, expose aux effets indésirables, sélectionne des résistances et favorise C. difficile. La HAS rappelle qu'il n'y a pas lieu de traiter une bactériurie asymptomatique." },
        { t: "Pas de traitement, mais un ECBU de contrôle chaque semaine jusqu'à négativation.", cat: "exces", fb: "Un ECBU de contrôle n'est indiqué qu'en cas d'évolution défavorable d'une infection traitée ou de certaines infections compliquées. Chez un porteur, il ne fera que retrouver la colonisation et poussera à traiter." }
      ],
      refs: ["has2014atb", "iuehpad2013", "iuas2015"] },
    { id: "m9d2", titre: "La réévaluation de Mme Martin", role: "Médecin coordonnateur",
      resident: { nom: "Mme Martin", age: 86, chambre: "G08", tag: "Pneumonie traitée depuis 72 heures" },
      ctx: "Son médecin traitant a débuté il y a trois jours une antibiothérapie probabiliste pour pneumonie, sans date de fin. Mme Martin est apyrétique, mange à nouveau, sa saturation est normale. Il vous demande votre avis par messagerie.",
      q: "Que lui proposez-vous ?",
      type: "choice",
      options: [
        { t: "Réévaluer maintenant : confirmer le diagnostic, simplifier si possible le traitement, et fixer une durée courte conforme aux recommandations, inscrite dans la prescription.", cat: "ok", fb: "La HAS demande d'évaluer l'efficacité entre 48 et 72 heures et de retenir la durée la plus courte possible pour limiter la sélection de souches résistantes. Une date de fin écrite évite les traitements prolongés par défaut." },
        { t: "Poursuivre 14 jours par précaution, vu son âge.", cat: "exces", fb: "L'âge seul ne justifie pas un traitement long. Chaque jour inutile augmente le risque de C. difficile, de BMR et d'effets indésirables." },
        { t: "Laisser le traitement jusqu'à la fin de la boîte, sans autre réévaluation.", cat: "ecart", fb: "La durée ne doit pas dépendre du conditionnement. Sans réévaluation tracée, on s'écarte du bon usage des antibiotiques attendu en EHPAD." }
      ],
      refs: ["has2014atb", "omedit2026"] },
    { id: "m9d3", titre: "Deux grippes aux Glycines", role: "Médecin coordonnateur",
      resident: { nom: "Mme Petit", age: 90, chambre: "G14", tag: "Grippe A confirmée" },
      ctx: "Mme Petit a une grippe A confirmée par test rapide depuis ce matin. Hier soir, Mme Bernard (G05), qui partage sa table, a commencé à tousser avec 38,5 °C, sans test encore. Quatre autres résidents ont déjeuné à la même table hier. Tous sont vaccinés.",
      q: "Quelle prescription d'antiviraux retenez-vous ?",
      type: "choice",
      options: [
        { t: "Oseltamivir curatif pour Mme Petit et Mme Bernard sans attendre son test, et prophylaxie post-exposition pour les quatre résidents contacts, exposés depuis moins de 48 heures, malgré leur vaccination. Doses adaptées à la fonction rénale.", cat: "ok", fb: "Le HCSP recommande le traitement des cas, y compris probables, et la prophylaxie des résidents contacts en collectivité de personnes âgées dans les 48 heures suivant le contact, quel que soit leur statut vaccinal. L'élargissement à toute l'unité se discute en cas de cas groupés." },
        { t: "Aucun antiviral pour les contacts : ils sont vaccinés.", cat: "risque", fb: "La protection vaccinale est incomplète chez les plus âgés. Le HCSP recommande la prophylaxie des contacts quel que soit leur statut vaccinal." },
        { t: "Oseltamivir pour tous les résidents de l'EHPAD et pour l'ensemble du personnel, dès aujourd'hui.", cat: "exces", fb: "À ce stade, il s'agit de contacts identifiés et non d'une épidémie étendue. La prophylaxie cible les contacts à risque ; le personnel sans facteur de risque n'en relève pas, il applique les précautions gouttelettes et se fait vacciner." }
      ],
      refs: ["grippeav2018", "ira2012", "hiver2023"] },
    { id: "m9d4", titre: "La toux de M. Moreau", role: "Médecin coordonnateur",
      resident: { nom: "M. Moreau", age: 78, chambre: "G13", tag: "Tuberculose pulmonaire, examen direct positif" },
      ctx: "M. Moreau, hospitalisé pour altération de l'état général, revient avec un diagnostic de tuberculose pulmonaire bacillifère, traitement débuté. Il a vécu trois semaines à l'aile des Glycines en toussant, avant son hospitalisation.",
      q: "Quelles actions engagez-vous ? Cochez toutes les bonnes réponses.",
      type: "multi", missCat: "risque",
      items: [
        { t: "Je m'assure que la déclaration obligatoire est faite et que l'ARS et le CLAT sont informés sans délai", need: true },
        { t: "Je prépare avec l'IDEC la liste des contacts (résidents, personnel, visiteurs réguliers) et la durée d'exposition pour le CLAT", need: true },
        { t: "J'informe la médecine du travail, qui organise le suivi du personnel avec le CLAT", need: true },
        { t: "Je prescris les précautions air (FFP2 pour le personnel, porte fermée) à son retour, jusqu'à décision médicale de levée, après évaluation de la contagiosité et de l'efficacité du traitement, en lien avec le service hospitalier et le CLAT", need: true },
        { t: "Je fais réaliser dès demain un test IGRA à tous les résidents et à tout le personnel", need: false, cat: "exces", why: "C'est le CLAT qui définit les contacts à dépister et le calendrier : un test trop précoce peut être faussement négatif et un dépistage de tous n'a pas d'intérêt." },
        { t: "Je prescris une antibioprophylaxie antituberculeuse à tous les résidents de l'aile", need: false, cat: "exces", why: "Le traitement d'une infection tuberculeuse latente se décide au cas par cas après le dépistage, dans le cadre de l'enquête du CLAT." }
      ],
      fbOk: "La tuberculose est une maladie à déclaration obligatoire : le HCSP demande un signalement rapide à l'ARS et au CLAT, qui pilote l'enquête autour du cas. L'EHPAD fournit la liste des contacts et la médecine du travail suit les professionnels.",
      refs: ["tb2013", "proc", "resp2013"] },
    { id: "m9d5", titre: "La demande d'admission de M. Perrin", role: "Médecin coordonnateur", div: true,
      resident: { nom: "M. Perrin", age: 84, chambre: "G16", tag: "Porteur d'ERG, sortant de court séjour" },
      ctx: "Le centre hospitalier demande l'admission de M. Perrin, porteur d'entérocoque résistant aux glycopeptides (ERG), autonome, continent. La direction vous demande votre avis.",
      q: "Quel avis rendez-vous ?",
      type: "choice",
      options: [
        { t: "Admission acceptée, en chambre individuelle, avec précautions contact prescrites et information de l'équipe.",
          cat: { loc: "ok", nat: "exces" },
          fb: { loc: "C'est la conduite de la procédure v03, qui place les porteurs de BHRe en précautions contact.", nat: "Le HCSP 2026 recommande d'admettre les porteurs de BHRe en EHPAD sans condition liée au portage et sans précautions contact systématiques (R52), avec des précautions standard rigoureuses. Les précautions contact ne sont plus indiquées." } },
        { t: "Admission acceptée sans condition, en précautions standard rigoureuses, avec information de l'équipe et du médecin traitant.",
          cat: { loc: "ecart", nat: "ok" },
          fb: { loc: "C'est la recommandation HCSP de juin 2026, plus récente que la procédure v03. Le projet de version 04 est en cours de validation : suivez la procédure en vigueur et signalez la divergence.", nat: "C'est la conduite HCSP 2026 (R52 pour les précautions en EHPAD) : le portage ne conditionne pas l'admission, et l'EHPAD est un lieu de vie où les précautions standard suffisent." } },
        { t: "Admission subordonnée à trois dépistages rectaux négatifs.",
          cat: "exces",
          fb: "Aucun référentiel ne conditionne l'admission à la négativation : le portage digestif peut durer des mois, ce qui revient à bloquer la sortie du patient." },
        { t: "Refus d'admission, pour protéger les autres résidents.",
          cat: "ecart",
          fb: "Le portage d'une BMR ou d'une BHRe ne justifie pas un refus d'admission. Ce refus prolonge l'hospitalisation, entraîne une perte de chance et ne protège pas mieux les résidents que l'hygiène des mains." }
      ],
      refs: ["bhre2026", "proc"] },
    { id: "m9d6", titre: "Le plan DAMRI", role: "Médecin coordonnateur",
      ctx: "La directrice souhaite relancer la démarche d'analyse et de maîtrise du risque infectieux (DAMRI), qui n'a pas été actualisée depuis trois ans.",
      q: "Comment organisez-vous la démarche ?",
      type: "choice",
      options: [
        { t: "Un comité de suivi avec la direction, l'IDEC et l'équipe mobile d'hygiène ; auto-évaluation avec l'outil DAMRI ; deux ou trois actions prioritaires par an, suivies par des indicateurs comme la consommation de produit hydro-alcoolique par résident et par jour.", cat: "ok", fb: "C'est la démarche proposée par le réseau des CPias : un pilotage pluriprofessionnel, une auto-évaluation, puis un plan d'actions resserré et évalué. Le médecin coordonnateur fait partie du comité de suivi." },
        { t: "Je remplis seul le questionnaire d'auto-évaluation et je transmets le score à l'ARS.", cat: "ecart", fb: "L'auto-évaluation n'est qu'une étape : sans comité, plan d'actions et suivi, la démarche ne change rien sur le terrain." },
        { t: "Un plan de trente actions couvrant tous les chapitres, à réaliser dans l'année.", cat: "ecart", fb: "Un plan trop large s'essouffle vite. Le guide recommande de prioriser un petit nombre d'actions réalistes et de les mener jusqu'à l'évaluation." }
      ],
      refs: ["damri2026", "damrioutil"] },
    { id: "m9d7", titre: "La nouvelle infection de M. Caron", role: "Médecin coordonnateur",
      resident: { nom: "M. Caron", age: 82, chambre: "G10", tag: "Antécédent récent de C. difficile" },
      ctx: "M. Caron, guéri de son infection à C. difficile il y a un mois, présente une infection cutanée qui nécessite un antibiotique. Son médecin traitant vous demande conseil.",
      q: "Quelle recommandation lui faites-vous ?",
      type: "choice",
      options: [
        { t: "Choisir l'antibiotique le moins sélectionnant possible, en évitant si possible clindamycine, fluoroquinolones, céphalosporines et amoxicilline-acide clavulanique ; durée courte ; alerter l'équipe sur toute nouvelle diarrhée.", cat: "ok", fb: "Ces antibiotiques sont particulièrement associés au risque de C. difficile. En cas de nouvelle diarrhée, rechercher une récidive et instaurer les précautions spécifiques dès la suspicion. Réévaluer l'antibiothérapie et, si possible, arrêter ou substituer l'antibiotique en cause selon son indication clinique." },
        { t: "Le placer en précautions contact C. difficile pendant toute la durée de l'antibiotique, même sans diarrhée.", cat: "exces", fb: "Les précautions complémentaires contact spécifiques sont instaurées dès la suspicion d'une infection à C. difficile et maintenues au minimum 48 h après les dernières diarrhées, avec levée sur prescription médicale selon le protocole applicable. Certains référentiels retiennent 72 h. Un antécédent guéri ne justifie pas leur remise en place systématique. Toute nouvelle diarrhée impose une réévaluation clinique." },
        { t: "Reprendre la clindamycine, qui avait bien marché lors d'une infection cutanée l'an dernier.", cat: "risque", fb: "La clindamycine fait partie des antibiotiques les plus à risque de C. difficile. Après un premier épisode, la récidive est fréquente : le choix de l'antibiotique est déterminant." }
      ],
      refs: ["cdiff2006", "cdge2025", "has2014atb"] },
    { id: "m9d8", titre: "La politique vaccinale de l'automne", role: "Médecin coordonnateur",
      ctx: "Vous préparez avec l'IDEC la campagne vaccinale de l'automne pour les résidents et le personnel.",
      q: "Que mettez-vous en place ? Cochez toutes les bonnes réponses.",
      type: "multi", missCat: "ecart",
      items: [
        { t: "Proposition de la vaccination antigrippale à tous les résidents et à tout le personnel, avec recueil du consentement", need: true },
        { t: "Rappel COVID-19 proposé aux résidents à l'automne, et au printemps selon les recommandations en vigueur", need: true },
        { t: "Vérification et mise à jour du statut vaccinal contre le pneumocoque de chaque résident", need: true },
        { t: "Suivi du taux de couverture vaccinale des résidents et du personnel, restitué aux équipes", need: true },
        { t: "Report de la campagne de grippe à l'apparition des premiers cas dans l'EHPAD", need: false, cat: "risque", why: "La protection vaccinale demande environ deux semaines : il faut vacciner avant la circulation du virus." },
        { t: "Suspension des précautions gouttelettes chez un résident grippé dès lors qu'il était vacciné", need: false, cat: "risque", why: "La vaccination ne dispense pas des précautions gouttelettes chez un résident malade." }
      ],
      fbOk: "La vaccination des résidents et des professionnels est un levier majeur de prévention des infections respiratoires en EHPAD. Le calendrier vaccinal 2026 prévoit une vaccination COVID-19 à l'automne et une dose supplémentaire au printemps pour les résidents d'EHPAD, selon les intervalles recommandés. La vaccination antipneumococcique est recommandée à partir de 65 ans. La couverture vaccinale fait partie des indicateurs à suivre.",
      refs: ["hiver2023", "hcsp2023ira", "ira2012"] }
  ]
});
