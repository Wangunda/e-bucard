import type { Dictionary } from "./en";

const fr: Dictionary = {
  nav: {
    myCard: "Ma carte",
    scan: "Scanner",
    connections: "Contacts",
    support: "Assistance",
    signIn: "Se connecter",
    signOut: "Se déconnecter",
    signingOut: "Déconnexion…",
    menu: "Menu",
    showQr: "Afficher mon code QR",
  },
  home: {
    title: "Votre carte de visite, sans le papier.",
    subtitle:
      "Cartes de visite virtuelles gratuites, open-source, par code QR — conçues pour l'Afrique. Créez votre carte numérique en quelques minutes, scannez celle de quelqu'un d'autre lors d'un événement, et gardez tout votre réseau pour toujours, sur n'importe quel appareil.",
    cta: "Créer votre carte",
    features: [
      {
        title: "Sans mot de passe",
        body: "Connectez-vous avec un code à 6 chiffres envoyé par e-mail. Rien à retenir, rien à divulguer.",
      },
      {
        title: "Scannez pour collecter",
        body: "Pointez votre caméra vers le code QR de quelqu'un lors d'un salon et sa carte est enregistrée sur votre compte pour toujours.",
      },
      {
        title: "Fonctionne partout",
        body: "Installable comme PWA. Pas d'App Store, pas de prix en dollars, fonctionne sur tout navigateur mobile moderne.",
      },
    ],
  },
  login: {
    back: "Retour",
    heading: "Connexion à e-bucard",
    subEmail: "Aucun mot de passe requis. Nous vous enverrons un code à 6 chiffres par e-mail.",
    subCodePrefix: "Entrez le code envoyé à",
    emailPlaceholder: "vous@exemple.com",
    consentPrefix: "J'accepte les",
    consentAnd: "et la",
    consentSuffix: "et je consens à l'utilisation de mes données conformément aux conditions décrites.",
    termsLabel: "Conditions générales",
    privacyLabel: "Politique de confidentialité",
    sendCode: "Envoyer le code",
    sendingCode: "Envoi du code…",
    codePlaceholder: "123456",
    verify: "Vérifier et se connecter",
    verifying: "Vérification…",
    useDifferentEmail: "Utiliser un autre e-mail",
  },
  dashboard: {
    title: "Ma carte",
    viewPublicCard: "Voir la carte publique →",
    save: "Enregistrer la carte",
    saving: "Enregistrement…",
    saved: "Enregistré",
    copyLink: "Copier le lien",
    copied: "Copié !",
    avatarChange: "Changer la photo",
    avatarUploading: "Téléchargement…",
    avatarRemove: "Retirer la photo",
    avatarInvalidType: "Veuillez choisir un fichier image.",
    avatarTooLarge: "L'image doit être inférieure à 5 Mo.",
    fields: {
      fullName: { label: "Nom complet", placeholder: "Jane Wanjiru" },
      title: { label: "Titre", placeholder: "Chef de produit" },
      company: { label: "Entreprise", placeholder: "Acme Ltd" },
      phone: {
        label: "Téléphone (WhatsApp / M-Pesa)",
        placeholder: "7xx xxx xxx",
      },
      email: { label: "E-mail", placeholder: "jane@acme.com" },
      website: { label: "Site web", placeholder: "https://acme.com" },
      linkedin: {
        label: "LinkedIn",
        placeholder: "https://linkedin.com/in/jane",
      },
      twitter: { label: "Twitter / X", placeholder: "https://x.com/jane" },
    },
  },
  card: {
    call: "Appeler",
    email: "E-mail",
    website: "Site web",
    linkedin: "LinkedIn",
    twitter: "Twitter / X",
    unnamed: "Contact sans nom",
    wantCardPrefix: "Vous voulez une carte comme celle-ci ?",
    cta: "Créez la vôtre sur e-bucard",
  },
  scan: {
    heading: "Scanner une carte",
    instructions:
      "Pointez votre caméra vers le code QR e-bucard de quelqu'un pour enregistrer sa carte.",
    lookingUp: "Recherche de la carte…",
    notFoundTitle: "Code invalide ou expiré",
    notFoundBody: "Cela ne ressemble pas à un code QR e-bucard.",
    errorTitle: "Impossible d'enregistrer cette carte",
    ownCardTitle: "C'est votre propre carte",
    ownCardBody: "Demandez à l'autre personne de scanner la vôtre, ou scannez le code de quelqu'un d'autre.",
    alreadySavedTitle: "Déjà enregistrée",
    alreadySavedBody: "Cette carte est déjà dans vos contacts.",
    savedTitle: "Carte enregistrée",
    savedBody: "Visible pour toujours dans vos cartes collectées.",
    viewConnections: "Voir les contacts",
    scanAnother: "Scanner une autre carte",
    scanAgain: "Scanner à nouveau",
    metAtLabel: "Où vous êtes-vous rencontrés ? (facultatif)",
    metAtPlaceholder: "World Health Expo 2026",
    noteLabel: "Note (facultatif)",
    notePlaceholder: "Relancer au sujet du partenariat",
    saveContact: "Enregistrer le contact",
    cancel: "Annuler",
  },
  connections: {
    title: "Mes cartes collectées",
    subtitle:
      "Toutes les personnes dont vous avez scanné la carte, enregistrées pour toujours sur votre compte.",
    searchPlaceholder: "Rechercher par nom, entreprise ou événement…",
    empty: "Aucune carte collectée pour le moment.",
    emptyCta: "Scannez le code QR de quelqu'un",
    emptyCtaSuffix: "pour enregistrer votre premier contact.",
    noMatchPrefix: "Aucun contact ne correspond à",
    view: "Voir",
    unnamed: "Contact sans nom",
  },
  footer: {
    rights: "e-bucard. Sous licence MIT.",
    privacy: "Politique de confidentialité",
    terms: "Conditions générales",
    support: "Assistance",
  },
  cookie: {
    messagePrefix: "Nous utilisons un cookie essentiel pour vous garder connecté. Consultez notre",
    messageSuffix: "pour en savoir plus.",
    decline: "Tout refuser",
    accept: "Tout accepter",
  },
  support: {
    heading: "Assistance",
    body: "Une question, un bug, ou besoin d'aide avec votre compte ? Contactez-nous, nous vous répondrons.",
    email: "E-mail",
    phone: "Téléphone",
  },
  privacy: {
    title: "Politique de confidentialité",
    updated: "Dernière mise à jour : 2026",
    sections: [
      {
        title: "Ce que nous collectons",
        body: "Lorsque vous créez une e-bucard, vous choisissez ce qui figure sur votre carte : votre nom, poste, entreprise, numéro de téléphone, e-mail, site web et liens sociaux. Nous stockons également votre adresse e-mail de connexion et la liste des cartes que vous avez scannées et enregistrées (qui, quand, et toute note ajoutée).",
      },
      {
        title: "Pourquoi nous les collectons",
        body: "Pour créer votre carte de visite virtuelle, vous permettre de la partager sous forme de code QR ou de lien, et garder un enregistrement permanent des cartes que vous collectez auprès d'autres personnes. Nous n'utilisons pas vos données à des fins publicitaires et ne les vendons à personne.",
      },
      {
        title: "Qui peut voir votre carte",
        body: "Votre carte est publique par conception — c'est le principe même d'une carte de visite. Toute personne disposant du lien ou du code QR de votre carte peut voir ce que vous y avez indiqué. Votre liste de contacts collectés, en revanche, est privée et visible uniquement par vous.",
      },
      {
        title: "Où sont stockées vos données",
        body: "Vos données sont stockées dans une base de données Supabase (PostgreSQL). e-bucard est open-source, et l'accès à vos propres données est protégé par des règles de sécurité au niveau des lignes (Row-Level Security) — vous seul pouvez modifier ou supprimer votre profil et vos contacts.",
      },
      {
        title: "Cookies",
        body: "Nous utilisons un seul cookie essentiel pour vous garder connecté. Nous n'utilisons pas de cookies de suivi, d'analyse ou de publicité.",
      },
      {
        title: "Vos choix",
        body: "Vous pouvez modifier ou supprimer à tout moment le contenu de votre carte depuis votre tableau de bord. Pour supprimer définitivement votre compte et toutes les données associées, contactez-nous en utilisant les coordonnées ci-dessous.",
      },
    ],
    contactTitle: "Contact",
    contactPrefix: "Des questions sur cette politique ou vos données ? Écrivez-nous à",
    disclaimer:
      "Ceci est un résumé en langage simple pour un produit en phase de démarrage, et ne remplace pas un avis juridique formel.",
  },
  terms: {
    title: "Conditions générales",
    updated: "Dernière mise à jour : 2026",
    introTitle: "Utilisation d'e-bucard",
    introPrefix:
      "e-bucard est un service gratuit et open-source de cartes de visite virtuelles. En créant un compte, vous acceptez ces conditions ainsi que notre",
    contactTitle: "Contact",
    sections: [
      {
        title: "Votre consentement",
        body: "En cochant la case de consentement lors de la connexion, vous confirmez fournir volontairement les informations figurant sur votre carte et consentir à ce que e-bucard capture, stocke et utilise ces informations comme décrit dans la politique de confidentialité — à savoir, afficher votre carte publiquement et permettre à d'autres utilisateurs de l'enregistrer dans leurs contacts.",
      },
      {
        title: "Vos responsabilités",
        body: "Vous êtes responsable de l'exactitude des informations figurant sur votre carte. N'usurpez pas l'identité d'autrui et n'utilisez pas e-bucard à des fins de spam, de harcèlement ou illégales.",
      },
      {
        title: "Cartes publiques",
        body: "Tout ce que vous mettez sur votre carte est visible par toute personne disposant du lien ou du code QR de votre carte. Ne mettez pas d'informations que vous ne souhaitez pas partager publiquement.",
      },
      {
        title: "Aucune garantie",
        body: "e-bucard est fourni gratuitement, « tel quel », sans garantie de disponibilité, de conservation des données ou d'adéquation à un usage particulier. Le code source est sous licence MIT et disponible pour inspection, auto-hébergement ou fork.",
      },
      {
        title: "Modifications",
        body: "Nous pouvons mettre à jour ces conditions à mesure que le produit évolue. Continuer à utiliser e-bucard après une modification signifie que vous acceptez les conditions mises à jour.",
      },
    ],
    contactPrefix: "Des questions sur ces conditions ? Écrivez-nous à",
    disclaimer:
      "Ceci est un résumé en langage simple pour un produit en phase de démarrage, et ne remplace pas un avis juridique formel.",
  },
};

export default fr;
