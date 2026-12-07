/* =====================================================================
   CONTENU DU SITE DE L'AMICALE ST93
   Ce fichier est mis à jour par la page de rédaction (admin-amicalest93.html).
   Il peut aussi être modifié à la main : garde bien les guillemets "..."
   et les virgules entre les éléments. La mise en page est dans index.html.
   ===================================================================== */

// Réglages généraux : titre, images, affichage des news, bouton de contact, mentions légales.
const REGLAGES = {
  titre: "Amicale ST93",
  adresseSite: "https://amicalest93.fr/",
  dispositionHaut: "bandeau",
  banniere: "images/logo_topsite.jpeg",
  banniereMobile: "",
  fondEcran: "",
  decorSaison: "auto",
  piedDePage: "Amicale ST93",
  newsParPage: 10,
  newsLignesMax: 7,
  newsLignesMin: 5,
  epinglesMax: 3,
  joursNouveau: 7,
  degradeNoirGauche: 60,
  degradeNoirDroite: 0,
  degradeTeinte: 14,
  couleursEtiquettes: {"MARCHÉ DE NOËL":"rouge","PJ93":"vert","BOUTIQUE":"bleu","SITE":"orange"},
  contact: { icone: "✉️", texte: "Contacter le bureau", description: "", action: "Écrire", url: "https://tally.so/r/Nq7pRQ" },
  mentions: { association: "Amicale ST93", forme: "Association régie par la loi du 1er juillet 1901", siege: "45 rue Carency 93000 Bobigny, Seine-Saint-Denis, France", rna: "", telephone: "", directeur: "", hebergeur: "GitHub Inc", hebergeurAdresse: "88 Colin P.Kelly Jr. Street San Francisco, CA 94107 Etats-Unis", hebergeurTel: "+1415-448-6673", hebergeurSite: "https://github.com" }
};

// Cartes de la boutique : "icone", "texte", "description" et "action" s'affichent sur la carte.
// style: "" = bleu, "alt" = rouge. "image" (facultatif) : photo affichée à la place de l'icône.
const LIENS = [
  { icone: "👕", texte: "Textiles", description: "Sweat, T-shirt", action: "Commander", url: "https://tally.so/r/OQ7Qkg", style: "" },
  { icone: "🎁", texte: "Goodies", description: "Les goodies de l'Amicale", action: "Commander", url: "https://tally.so/r/RWDxNl", style: "" },
  { icone: "🎫", texte: "Évènements", description: "Réserve ta place", action: "Réserver", url: "https://tally.so/r/EqxqgX", style: "alt" }
];

// Évènements : date au format AAAA-MM-JJ. Les dates passées disparaissent toutes seules.
// "couleur" (facultatif) : "or", "rouge", "bleu", "vert", "blanc", "violet", "turquoise" ou "orange" (sinon : le prochain en or, les autres en rouge).
const EVENEMENTS = [
  { date: "2026-12-11", titre: "Marché de Noël", details: "H.D Bobigny" },
  { date: "2026-12-25", titre: "Noël", details: "Hey! C'est Noël! HoHoHo!" },
  { date: "2026-12-31", titre: "Nouvel An!", details: "" }
// { date: "2027-03-17", titre: "Soirée Saint-Patrick", details: "Date à confirmer" },
];

// News : la plus récente en premier. "image", "galerie" (autres photos), "lien", "texteLien" et "couleur" sont facultatifs.
// Une étiquette entre crochets en tête du titre ([MARCHÉ DE NOËL] …) s'affiche en pastille.
// Dans "texte" : **gras**, *italique*, __souligné__, et \n pour un retour à la ligne.
// "masque": true cache la news sur le site. "epingle": true affiche un rappel en haut de la page,
// "epingleJusquau": "AAAA-MM-JJ" retire l'épingle toute seule après cette date.
const NEWS = [
  {
    date: "2026-12-02",
    titre: "[MARCHÉ DE NOËL] Vendredi 11 décembre 🎄",
    texte: "L'Amicale ST 93 et l'Amicale PJ 93 ont le plaisir de vous inviter à leur Marché de Noël le vendredi 11 décembre, de 10h00 à 17h00, à la salle Hervé Devis à Bobigny !\n\nVenez préparer vos cadeaux de fin d'année dans une ambiance chaleureuse et festive, avec de nombreux exposants :\n\n🦆 Gourmandises du terroir : foie gras de canard et plats cuisinés de La Ferme de Cro-Magnon (Périgueux), saucissons de La Boutique des Saucissons en direct du producteur, miel toutes fleurs de Franck et ses Abeilles\n🍺 Bières artisanales avec Les Bières Gustave\n💐 Parfums à prix promotionnels avec PromoParfum.fr\n💎 Bijoux fantaisie et accessoires faits main par Créa-chris'elle\n🧵 Créations cousues avec amour par Cœur de Douceur\n👮 Le stand Fraternité Police\n...et bien d'autres surprises !\n\n📚 Vente des livres de Rémy Borel, dont son dernier polar, Trois flics, un magistrat et un cadavre : une idée cadeau parfaite à glisser sous le sapin !\n\n☕ Sur place : crêpes, vin chaud et jus d'orange chaud pour se réchauffer entre deux achats.\n\nVenez nombreux, entre collègues, amis ou en famille : on vous attend pour partager un moment convivial avant les fêtes ! 🎅✨",
    couleur: "rouge",
    epingle: true,
    epingleJusquau: "2026-12-11",
    image: "images_news/noel_marche-3.jpg"
  },
  {
    date: "2026-11-28",
    titre: "[MARCHÉ DE NOËL] Parenthèse détente avec Corinne et Loïs ✨",
    texte: "À l'occasion de notre Marché de Noël du vendredi 11 décembre 2026, Corinne et Loïs vous proposent un moment d'apaisement et de sérénité où le temps s'arrête 🕯️🌸\n\n💆‍♀️ Massage détente\n⏱️ Durée : 20 minutes\n💶 Tarif : 25 €\n\n📅 Réservation : 📩 Contacter un membre du bureau grâce au formulaire de contact situé tout en bas de cette page web !",
    couleur: "violet",
    epingle: true,
    epingleJusquau: "2026-12-11",
    image: "images_news/noel_massage.jpg",
    lien: "https://amst93-noel-massage.netlify.app/",
    texteLien: "Planning disponible ici"
  },
  {
    date: "2026-11-27",
    titre: "[MARCHÉ DE NOËL] Préparez vos cadeaux uniques et personnalisés 🎁",
    texte: "La magie de Noël approche à grands pas, et nous sommes ravis de vous annoncer notre présence en tant que partenaire au Marché de Noël ! 🎅🎪\n\nPour être sûr(e) de glisser la surprise parfaite sous le sapin, les pré-commandes sont désormais ouvertes ! C'est l'occasion idéale de réserver vos créations préférées et de les personnaliser pour vos proches. 🧵👇\n\n🎨 Nos jolies créations à offrir (ou à s’offrir !) :\n\n    *🎒 Lunch Box – Pratique et stylée (25 €)\n    *👝 Trousse de toilette – À emporter partout (20 €)\n    *👜 Banane – Tendance et ultra-confort (20 €)\n    *🧦 Chaussette de Noël – Traditionnelle et festive, broderie \"Joyeux Noël\" incluse ! (15 €)\n\n✨ Le petit plus qui fait toute la différence ? La personnalisation !\nAjoutez un prénom ou un mot doux brodé avec amour :\n\n    De 1 à 5 lettres : 5 €\n\n    De 6 à 10 lettres : 10 €\n\n    11 lettres et + : 15 €\n    ⚠️ Attention : les tarifs indiqués sur les articles (hors chaussette) s'entendent hors broderie.\n\n📦 Comment ça marche ?\n1️⃣ Choisissez votre article et vos couleurs/motifs préférés.\n2️⃣ Indiquez-nous la broderie souhaitée.\n3️⃣ Passez votre pré-commande dès maintenant pour être tranquille et venez la récupérer directement sur notre stand au Marché de Noël ! 🎄\n\n💌 Pour commander ou poser vos questions, envoyez-nous un petit message privé via le formulaire de contact en bas de page !\n\nFaites vite, les places sous le sapin se préparent dès aujourd'hui ! 😉👇",
    couleur: "orange",
    epingle: true,
    epingleJusquau: "2026-12-11",
    image: "images_news/noel_preco_broderie.jpg"
  },
  {
    date: "2026-11-27",
    titre: "[PJ93] Les fêtes de fin d'année approchent… et la gourmandise aussi ! 🎄",
    texte: "Cette année, faites-vous plaisir et profitez pleinement de vos moments de partage !\n\nNous vous proposons de découvrir nos plateaux de petits fours prêts à poser ainsi que nos magnifiques plateaux de fruits frais, soigneusement préparés et joliment présentés pour sublimer vos tables de fêtes. 🥰\n\n🥪 Petits fours salés, bouchées gourmandes et assortiments variés.\n\n🍓 Plateaux de fruits frais, colorés et généreux.\n\n✨ Une présentation soignée, un maximum de gourmandise et surtout… zéro préparation pour vous !\n\n🎁 Les commandes sont dès à présent ouvertes - date limite de réservation le 9 DÉCEMBRE 2026\nRetrait des plateaux au service\n\nN'attendez pas le dernier moment pour réserver vos plateaux.\n\nOffrez-vous la gourmandise, on s'occupe du reste ! ❤️\n\n**Un coup de cœur ? 💖 Passez par le formulaire de contact de la page, on vous transmet les infos de la personne qui gère les commandes ! 😉**",
    couleur: "vert",
    image: "images_news/noel_pj93-2.jpg"
  },
  {
    date: "2026-11-23",
    titre: "[BOUTIQUE] Lancement de la fabrication de t-shirts aux couleurs de la Sûreté 👕",
    texte: "Bientôt disponible à la vente!\nIl a été négocié auprès de notre fournisseur principal une fréquence de commande d'une par trimestre nous permettant de réduire les quantités minimums nécessaires initialement. Nous vous tiendrons informé pour la prochaine commande à venir!",
    image: "images_news/t-shirt_amicalest93.jpeg"
  },
  {
    date: "2026-11-23",
    titre: "[SITE] Nouvelle version de la page web de l'amicale 🚧",
    texte: "N'hésitez pas à signaler s'il y a des petits dysfonctionnement!",
    couleur: "rouge",
    image: "images/logo_maintenance.jpg"
  },
  {
    date: "2026-11-20",
    titre: "[MARCHÉ DE NOËL] Massages et exposants le 11 décembre 🎁",
    texte: "Des séances de massage de 20 min seront proposées entre 10h et 14h par deux masseuses. Pour réserver, fais signe à un membre du bureau. Des exposants seront présents dans nos murs pour proposer leurs produits!",
    image: "images/logo_noel.jpeg",
    lien: "https://amst93-noel-massage.netlify.app/",
    texteLien: "Voir le planning des massages"
  }
];
