/* Contenu du questionnaire de cadrage.
   Types : single, multi, text, long, fields, matrix, theme.
   extra  : champ texte affiché quand une option de "on" est choisie (ou "always").
   upload : zone de dépôt de fichiers (même logique "on").
   widget : aperçu animé à droite (name, radar, progress, headline). */

window.SECTIONS = [
  {
    id: "projet",
    title: "Le projet en bref",
    intro: "Vérifions ensemble que nous avons bien compris votre vision.",
    questions: [
      {
        id: "q1_1", n: "1.1", type: "single",
        title: "Est-ce bien votre projet ?",
        recap: [
          ["Objectif", "Aider les entreprises algériennes de l’agroalimentaire à savoir si leur produit est prêt pour l’export, vers quels marchés l’exporter, et quoi faire pour y arriver."],
          ["Cible", "Les entreprises qui veulent exporter, avec deux profils : celles qui exportent déjà et celles qui n’ont jamais exporté."],
          ["Parcours", "Inscription, diagnostic du produit, résultat, marchés adaptés, puis plan d’action."],
          ["Modules", "Page d’accueil, espace entreprise, diagnostic, plan d’action, veille marchés, mise en relation B2B, administration."],
          ["Première étape", "Un prototype fonctionnel. L’intelligence artificielle viendra plus tard, sur la base de vos règles."]
        ],
        options: ["Oui, c’est exactement ça", "Oui, avec quelques précisions", "Non, il faut corriger"],
        extra: { on: ["Oui, avec quelques précisions", "Non, il faut corriger"], label: "Vos précisions ou corrections" }
      },
      {
        id: "q1_2", n: "1.2", type: "text", widget: "name",
        title: "Quel est le nom de la plateforme ?",
        help: "Un nom définitif ou des pistes. Il apparaîtra en direct dans votre espace.",
        placeholder: "Ex. ExportReady DZ"
      },
      {
        id: "q1_3", n: "1.3", type: "text",
        title: "Qui sera notre interlocuteur principal pour valider les étapes ?",
        help: "Maquette, contenus, tests. Nom, fonction et téléphone.",
        placeholder: "Nom, fonction, téléphone"
      }
    ]
  },
  {
    id: "diagnostic",
    title: "Le diagnostic export",
    intro: "Le cœur de la plateforme : votre grille d’évaluation, mise en ligne.",
    questions: [
      {
        id: "q2_1", n: "2.1", type: "single",
        title: "Pouvez-vous nous transmettre votre grille d’évaluation ?",
        help: "Votre grille d’évaluation, c’est la liste de vos critères et de vos questions, avec le poids de chacun dans le score final. Excel, Word ou PDF.",
        options: ["Oui, je la joins maintenant", "Elle n’est pas encore prête"],
        upload: { on: ["Oui, je la joins maintenant"], label: "Déposez votre grille ici" }
      },
      {
        id: "q2_2", n: "2.2", type: "long",
        title: "En quels grands thèmes vos questions sont-elles regroupées ?",
        help: "Exemples : entreprise et statut export, produit, qualité et conformité (HACCP, ISO 22000, Halal…), emballage et étiquetage, logistique, finance et prix, marketing. Chaque thème deviendra une étape du questionnaire et un score dans le résultat.",
        placeholder: "Listez vos thèmes"
      },
      {
        id: "q2_3", n: "2.3", type: "single",
        title: "Combien de questions environ au total ?",
        options: ["Moins de 20", "20 à 50", "50 à 100", "Plus de 100"]
      },
      {
        id: "q2_4", n: "2.4", type: "single",
        title: "Un diagnostic par entreprise, ou un diagnostic par produit ?",
        help: "Exemple : un producteur de jus qui veut exporter deux gammes remplit-il un seul diagnostic, ou un par gamme ?",
        options: ["Un par entreprise", "Un par produit", "Les deux"],
        extra: { on: ["Les deux"], label: "Décrivez comment vous l’imaginez" }
      },
      {
        id: "q2_5", n: "2.5", type: "single",
        title: "Les questions changent-elles selon le profil de l’entreprise ?",
        help: "Déjà exportatrice, ou n’a jamais exporté.",
        options: ["Oui, certaines questions changent", "Non, mêmes questions pour tous"],
        extra: { on: ["Oui, certaines questions changent"], label: "Lesquelles, en quelques mots ?" }
      },
      {
        id: "q2_6", n: "2.6", type: "single",
        title: "Le pays visé change-t-il les questions ou le résultat ?",
        help: "Les exigences de l’Union européenne ne sont pas celles de l’Afrique de l’Ouest ou des pays du Golfe.",
        options: ["Oui, les questions changent", "Oui, seul le résultat change", "Non"],
        extra: { on: ["Oui, les questions changent", "Oui, seul le résultat change"], label: "Précisez si besoin" }
      },
      {
        id: "q2_7", n: "2.7", type: "single",
        title: "La plateforme doit-elle aussi indiquer vers quels marchés exporter ?",
        help: "Par exemple : « Pour votre produit, les marchés les plus accessibles sont la Mauritanie, le Sénégal et la France », avec les raisons.",
        options: ["Oui, elle recommande des marchés", "Non, l’entreprise choisit son marché", "Les deux : l’entreprise choisit, la plateforme propose d’autres options"],
        extra: { on: ["Oui, elle recommande des marchés", "Les deux : l’entreprise choisit, la plateforme propose d’autres options"], label: "Sur quelles informations vous basez-vous pour recommander un marché ?" }
      },
      {
        id: "q2_8", n: "2.8", type: "multi",
        title: "Quels types de réponses utilisez-vous ?",
        help: "Plusieurs choix possibles.",
        options: ["Oui / Non", "Choix unique", "Choix multiples", "Chiffres (capacité, volumes…)", "Texte libre", "Pièces jointes (certificats…)"]
      },
      {
        id: "q2_9", n: "2.9", type: "multi", widget: "radar",
        title: "À quoi doit ressembler le résultat ?",
        help: "Plusieurs choix possibles. Un exemple de résultat s’affiche à côté.",
        options: ["Un score global", "Un score par thème", "Un niveau (Prêt, Presque prêt, Pas encore prêt)", "Les marchés recommandés", "Un commentaire de vos experts"],
        extra: { on: ["Un niveau (Prêt, Presque prêt, Pas encore prêt)"], label: "Quels niveaux, et à partir de quel score ?" }
      },
      {
        id: "q2_10", n: "2.10", type: "single",
        title: "Combien de temps une entreprise doit-elle passer sur le diagnostic ?",
        help: "S’il est long, l’entreprise pourra l’enregistrer et le reprendre plus tard.",
        options: ["Moins de 10 minutes", "10 à 30 minutes", "Plus de 30 minutes"]
      },
      {
        id: "q2_11", n: "2.11", type: "single",
        title: "Une entreprise peut-elle refaire le diagnostic pour mesurer sa progression ?",
        options: ["Oui, avec l’historique des scores", "Non, un seul diagnostic", "À définir ensemble"]
      }
    ]
  },
  {
    id: "plan",
    title: "Le plan d’action",
    intro: "Ce que l’entreprise reçoit après son diagnostic : les étapes concrètes pour être prête à exporter.",
    questions: [
      {
        id: "q3_1", n: "3.1", type: "single",
        title: "Comment le plan d’action est-il produit ?",
        options: ["Automatiquement, à partir de vos règles", "Manuellement, par un expert", "Les deux : généré, puis vérifié par un expert"],
        note: "Notre recommandation pour le prototype : des règles simples (ex. « pas de certificat HACCP + cible UE → obtenir le HACCP »), avec validation par un expert en option. Une IA pourra ensuite personnaliser les plans, sans jamais inventer de normes."
      },
      {
        id: "q3_2", n: "3.2", type: "multi",
        title: "Pour chaque étape du plan, quelles informations afficher ?",
        help: "Plusieurs choix possibles.",
        options: ["Titre", "Description", "Priorité", "Délai estimé", "Organisme à contacter", "Documents nécessaires", "Coût estimé", "Lien vers un guide"],
        extra: { on: "always", label: "Avez-vous déjà une liste d’étapes types ? (facultatif)" }
      },
      {
        id: "q3_3", n: "3.3", type: "single", widget: "progress",
        title: "Une fois le plan reçu, l’entreprise le lit, ou le suit sur la plateforme ?",
        help: "Avec le suivi, chaque étape a un statut et le tableau de bord affiche l’avancement. L’entreprise revient régulièrement, et vous voyez qui est bloqué pour lui proposer votre accompagnement.",
        options: ["Lecture seule, comme un rapport", "Suivi étape par étape, avec avancement"]
      },
      {
        id: "q3_4", n: "3.4", type: "single",
        title: "Le plan doit-il pouvoir être téléchargé en PDF ?",
        options: ["Oui", "Non", "Plus tard"]
      },
      {
        id: "q3_5", n: "3.5", type: "single",
        title: "Faut-il des rappels par e-mail ?",
        help: "Par exemple : « Il vous reste 3 étapes avant d’être prêt. »",
        options: ["Oui", "Non", "Plus tard"]
      }
    ]
  },
  {
    id: "comptes",
    title: "Comptes et accès",
    intro: "Qui entre sur la plateforme, et comment.",
    questions: [
      {
        id: "q4_1", n: "4.1", type: "single",
        title: "Une entreprise inscrite accède-t-elle directement à la plateforme ?",
        options: ["Oui, accès direct", "Non, après validation par votre équipe"]
      },
      {
        id: "q4_2", n: "4.2", type: "multi",
        title: "Quelles informations demander à l’inscription ?",
        help: "Plusieurs choix possibles.",
        options: ["Raison sociale", "Registre de commerce / NIF", "Wilaya", "Secteur / filière", "Taille (effectif)", "Contact (nom, fonction, téléphone)", "A déjà exporté (oui / non)", "Pays déjà servis"],
        extra: { on: "always", label: "Autre chose ? (facultatif)" }
      },
      {
        id: "q4_3", n: "4.3", type: "single",
        title: "Plusieurs personnes d’une même entreprise peuvent-elles avoir leur propre compte ?",
        options: ["Oui", "Non, un compte par entreprise", "Plus tard"]
      },
      {
        id: "q4_4", n: "4.4", type: "single",
        title: "Un seul compte administrateur partagé vous convient-il pour le prototype ?",
        help: "Les deux porteurs du projet utilisent le même accès, avec tous les droits. Des comptes séparés pourront être ajoutés plus tard sans refaire la plateforme.",
        options: ["Oui", "Non"],
        extra: { on: ["Non"], label: "Précisez ce dont vous avez besoin" }
      }
    ]
  },
  {
    id: "modele",
    title: "Modèle économique",
    intro: "La plateforme est payante. Définissons ce qui est gratuit et ce qui ne l’est pas.",
    questions: [
      {
        id: "q5_1", n: "5.1", type: "multi",
        title: "Qu’est-ce qui est payant ?",
        help: "Plusieurs choix possibles.",
        options: ["Le diagnostic", "Le résultat détaillé", "Le plan d’action", "L’accompagnement par vos experts", "L’accès à la veille marchés", "Les demandes de mise en relation"]
      },
      {
        id: "q5_2", n: "5.2", type: "multi",
        title: "Quelle formule ?",
        help: "Plusieurs choix possibles.",
        options: ["Paiement unique par diagnostic", "Abonnement mensuel ou annuel", "Plusieurs offres (ex. Essentiel, Pro, Accompagnement)", "Sur devis"],
        extra: { on: "always", label: "Vos idées de prix ou d’offres (facultatif)" }
      },
      {
        id: "q5_3", n: "5.3", type: "multi",
        title: "Souhaitez-vous un accès gratuit pour attirer les entreprises ?",
        options: ["Un mini-test gratuit sur la page d’accueil", "Un essai gratuit limité dans le temps", "Le diagnostic gratuit, le plan d’action payant", "Rien de gratuit"]
      },
      {
        id: "q5_4", n: "5.4", type: "single",
        title: "Comment les entreprises vous paieront-elles ?",
        help: "Pour le prototype, le paiement peut se faire hors plateforme : virement, puis activation du compte par vous. Le paiement CIB / Edahabia pourra être ajouté ensuite.",
        options: ["Virement ou chèque, activation manuelle", "Paiement en ligne CIB / Edahabia", "À définir"]
      }
    ]
  },
  {
    id: "veille",
    title: "Veille marchés",
    intro: "Une rubrique d’actualités utiles aux exportateurs : nouvelles réglementations, évolution des prix, salons, opportunités par pays.",
    questions: [
      {
        id: "q6_1", n: "6.1", type: "text",
        title: "Qui rédigera les articles, et à quel rythme ?",
        placeholder: "Ex. nous deux, un article par semaine"
      },
      {
        id: "q6_2", n: "6.2", type: "text",
        title: "Combien d’articles seront prêts pour le lancement ?",
        help: "Nous recommandons au moins 5 articles pour que la rubrique ne paraisse pas vide.",
        placeholder: "Ex. 5"
      },
      {
        id: "q6_3", n: "6.3", type: "multi",
        title: "Comment classer les articles ?",
        options: ["Par marché / pays", "Par filière (dattes, huile d’olive, boissons…)", "Par type (réglementation, prix, salons, opportunités)"]
      },
      {
        id: "q6_4", n: "6.4", type: "single",
        title: "Les articles sont-ils publics, ou réservés aux inscrits ?",
        help: "Publics, ils sont visibles sur Google et attirent de nouvelles entreprises.",
        options: ["Publics", "Réservés aux inscrits", "Un mélange des deux"]
      }
    ]
  },
  {
    id: "b2b",
    title: "Mise en relation B2B",
    intro: "Connecter les entreprises algériennes avec des acheteurs à l’étranger.",
    questions: [
      {
        id: "q7_1", n: "7.1", type: "single",
        title: "Pour le prototype, une demande traitée par votre équipe vous convient-elle ?",
        help: "L’entreprise envoie une demande depuis son espace (« Je souhaite rencontrer des acheteurs en France pour mes dattes ») et votre équipe la traite depuis l’administration. Un vrai espace acheteurs pourra venir ensuite.",
        options: ["Oui", "Non"],
        extra: { on: ["Non"], label: "Comment l’imaginez-vous ?" }
      },
      {
        id: "q7_2", n: "7.2", type: "long",
        title: "Avez-vous déjà un réseau d’acheteurs ou d’importateurs à l’étranger ?",
        help: "Dans quels pays, et pour quels produits ?",
        placeholder: "Votre réponse"
      },
      {
        id: "q7_3", n: "7.3", type: "single",
        title: "Faut-il un score minimum au diagnostic pour demander une mise en relation ?",
        options: ["Oui", "Non"],
        extra: { on: ["Oui"], label: "Quel score minimum ?" }
      }
    ]
  },
  {
    id: "accueil",
    title: "La page d’accueil",
    intro: "La première impression de votre plateforme. Vos réponses nous permettent de lancer le design.",
    questions: [
      {
        id: "q8_1", n: "8.1", type: "single",
        title: "Quelle est l’action principale qu’un visiteur doit faire ?",
        help: "Une page efficace a un seul bouton principal, répété plusieurs fois.",
        options: ["Créer un compte", "Commencer le diagnostic", "Demander une démo", "Vous contacter"]
      },
      {
        id: "q8_2", n: "8.2", type: "single", widget: "headline",
        title: "En une phrase, que promettez-vous à une entreprise ?",
        help: "Choisissez une direction : l’aperçu se met à jour en direct.",
        options: [
          { v: "Question", label: "« Votre produit est-il prêt pour l’export ? »", h: "Votre produit est-il prêt pour l’export ?" },
          { v: "Résultat", label: "« Un plan d’action export sur mesure pour votre produit. »", h: "Un plan d’action export sur mesure pour votre produit." },
          { v: "Expertise", label: "« Notre expertise export, désormais en ligne. »", h: "Notre expertise export, désormais en ligne." },
          { v: "Ma propre phrase", label: "Ma propre phrase" }
        ],
        extra: { on: ["Ma propre phrase"], label: "Votre phrase", short: true }
      },
      {
        id: "q8_3", n: "8.3", type: "single",
        title: "Quel ton souhaitez-vous ?",
        options: ["Expert et institutionnel : sérieux, rassurant", "Moderne et accessible : simple, direct"]
      },
      {
        id: "q8_4", n: "8.4", type: "multi",
        title: "Dans quelles langues ?",
        help: "L’arabe demande une mise en page de droite à gauche : prévue dès le prototype ou ajoutée ensuite.",
        options: ["Français", "Arabe", "Anglais"]
      },
      {
        id: "q8_5", n: "8.5", type: "multi",
        title: "Qui visite la page en priorité ?",
        options: ["Gérant / directeur général", "Responsable export", "Responsable qualité", "Autre"],
        extra: { on: ["Autre"], label: "Qui ?", short: true }
      },
      {
        id: "q8_6", n: "8.6", type: "multi",
        title: "Quelle taille d’entreprise visez-vous en priorité ?",
        options: ["Petits producteurs", "PME", "Grands groupes", "Toutes"]
      },
      {
        id: "q8_7", n: "8.7", type: "single",
        title: "La page doit-elle parler séparément aux deux profils ?",
        help: "« Je n’ai jamais exporté » et « J’exporte déjà ».",
        options: ["Oui", "Non"]
      },
      {
        id: "q8_8", n: "8.8", type: "matrix",
        title: "Quelles sections voulez-vous sur la page ?",
        help: "Pour chaque section, indiquez si vous la voulez et si vous avez déjà le contenu.",
        rows: [
          { label: "En-tête", desc: "Titre, phrase, bouton principal, visuel", tag: "Indispensable", kind: "req" },
          { label: "Le problème", desc: "Pourquoi peu de produits agroalimentaires algériens arrivent à l’export", tag: "Recommandé", kind: "rec" },
          { label: "Comment ça marche", desc: "Le parcours en 3 ou 4 étapes", tag: "Indispensable", kind: "req" },
          { label: "Aperçu d’un résultat", desc: "Exemple de score et de plan d’action", tag: "Fortement recommandé", kind: "req" },
          { label: "Les deux profils", desc: "Primo-exportateur et exportateur confirmé", tag: "Recommandé", kind: "rec" },
          { label: "Les thèmes du diagnostic", desc: "Ce que le diagnostic évalue", tag: "Recommandé", kind: "rec" },
          { label: "Qui sommes-nous", desc: "Les experts, leur parcours, leurs photos", tag: "Indispensable", kind: "req" },
          { label: "Partenaires", desc: "Institutions, chambres de commerce, assureurs…", tag: "Si existants", kind: "opt" },
          { label: "Tarifs", desc: "Selon la question 8.9", tag: "Au choix", kind: "opt" },
          { label: "Derniers articles", desc: "Aperçu de la veille marchés", tag: "Recommandé", kind: "rec" },
          { label: "Questions fréquentes", desc: "FAQ", tag: "Recommandé", kind: "rec" },
          { label: "Appel final et contact", desc: "Dernier bouton et coordonnées", tag: "Indispensable", kind: "req" }
        ]
      },
      {
        id: "q8_9", n: "8.9", type: "single",
        title: "Comment afficher les tarifs ?",
        options: ["Prix complets", "« À partir de… »", "« Sur demande »", "Pas de tarifs sur la page"]
      },
      {
        id: "q8_10", n: "8.10", type: "single",
        title: "Souhaitez-vous un mini-test gratuit sur la page d’accueil ?",
        help: "5 questions sans inscription, qui donnent un premier niveau de préparation, puis invitent l’entreprise à s’inscrire. C’est le meilleur moyen d’obtenir des contacts qualifiés.",
        options: ["Oui", "Non", "Plus tard"],
        extra: { on: ["Oui"], label: "Quelles seraient ces 5 questions ?" }
      },
      {
        id: "q8_11", n: "8.11", type: "multi",
        title: "Avez-vous déjà une identité visuelle ?",
        options: ["Logo", "Couleurs", "Typographies", "Charte graphique complète", "Rien encore"],
        upload: { on: ["Logo", "Couleurs", "Typographies", "Charte graphique complète"], label: "Déposez votre logo ou votre charte" }
      },
      {
        id: "q8_12", n: "8.12", type: "theme",
        title: "Quelle direction visuelle vous parle le plus ?",
        help: "Cliquez sur une direction : l’interface prend ses couleurs en direct.",
        options: [
          { v: "A. Plateforme moderne", theme: "a", desc: "Fond clair, une couleur forte, captures de l’interface. Clair et professionnel, comme un logiciel.", sw: ["#f4faf7", "#0f7a5f", "#0d241d"], rec: true },
          { v: "B. Cabinet premium", theme: "b", desc: "Bleu nuit et or, titres élégants. L’image d’un cabinet de conseil haut de gamme.", sw: ["#13233f", "#b8964d", "#f4f1ea"] },
          { v: "C. Terroir agroalimentaire", theme: "c", desc: "Olive, terre cuite, sable. Photos de vrais produits : dattes, huile d’olive, jus.", sw: ["#6b7a3a", "#c0643f", "#efe6d6"] }
        ],
        note: "Notre recommandation : la direction A comme base, avec des photos de produits de la direction C."
      },
      {
        id: "q8_13", n: "8.13", type: "long",
        title: "En termes de design, quels sites aimez-vous ?",
        help: "2 ou 3 sites que vous aimez, et 1 que vous n’aimez pas, avec la raison.",
        placeholder: "Liens et raisons"
      },
      {
        id: "q8_14", n: "8.14", type: "multi",
        title: "Quels visuels utiliser ?",
        options: ["Vraies photos : équipe, produits, sites", "Photos de banque d’images", "Illustrations ou 3D"]
      },
      {
        id: "q8_15", n: "8.15", type: "single",
        title: "Quelle place pour l’identité algérienne ?",
        options: ["Discrète : couleurs, motif", "Marquée : carte, produits du terroir, lieux"]
      },
      {
        id: "q8_16", n: "8.16", type: "single",
        title: "Et pour les animations ?",
        options: ["Sobres et discrètes", "Dynamiques"]
      },
      {
        id: "q8_17", n: "8.17", type: "fields",
        title: "Quelles coordonnées afficher sur la plateforme ?",
        help: "Nous nous occupons du nom de domaine et de l’hébergement.",
        fields: [
          { k: "email", label: "E-mail", ph: "contact@…", type: "email" },
          { k: "phone", label: "Téléphone", ph: "+213 …", type: "tel" },
          { k: "whatsapp", label: "WhatsApp", ph: "+213 …", type: "tel" }
        ]
      },
      {
        id: "q8_18", n: "8.18", type: "single",
        title: "Souhaitez-vous une inscription à une newsletter ?",
        help: "Pour envoyer la veille marchés par e-mail.",
        options: ["Oui", "Non"]
      },
      {
        id: "q8_19", n: "8.19", type: "text",
        title: "Sur quels mots-clés voulez-vous être trouvé sur Google ?",
        help: "Ex. « export agroalimentaire Algérie », « diagnostic export », « exporter des dattes ».",
        placeholder: "Vos mots-clés"
      },
      {
        id: "q8_20", n: "8.20", type: "long",
        title: "Informations pour les mentions légales",
        help: "Raison sociale, forme juridique, registre de commerce, NIF, adresse, responsable de la publication.",
        placeholder: "Vos informations"
      }
    ]
  },
  {
    id: "documents",
    title: "Vos documents",
    intro: "Les éléments à nous transmettre. Joignez ce que vous avez déjà, le reste pourra suivre.",
    questions: [
      {
        id: "q9_1", n: "9.1", type: "multi",
        title: "Que pouvez-vous nous transmettre dès maintenant ?",
        help: "Cochez ce que vous joignez, puis déposez les fichiers ci-dessous.",
        options: ["La grille d’évaluation", "Les niveaux de résultat et leurs seuils", "La liste des étapes types du plan d’action", "Les règles « réponse → étape »", "Le logo (AI, SVG ou PDF)", "La charte graphique", "Les photos et la présentation de l’équipe", "Les textes de présentation", "Les premiers articles de veille", "Les logos des partenaires", "Les questions de la FAQ et leurs réponses", "Les informations légales"],
        upload: { on: "always", label: "Déposez vos fichiers ici" }
      }
    ]
  }
];
