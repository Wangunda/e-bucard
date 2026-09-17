const en = {
  nav: {
    myCard: "My card",
    scan: "Scan",
    connections: "Connections",
    support: "Support",
    signIn: "Sign in",
    signOut: "Sign out",
    signingOut: "Signing out…",
    menu: "Menu",
    showQr: "Show my QR code",
  },
  home: {
    title: "Your business card, without the paper.",
    subtitle:
      "Free, open-source, QR-code virtual business cards — built for Africa. Create a digital card in minutes, scan anyone else's at an event, and keep your whole network forever, on any device.",
    cta: "Create your card",
    features: [
      {
        title: "No password",
        body: "Sign in with a 6-digit code sent to your email. Nothing to remember, nothing to leak.",
      },
      {
        title: "Scan to collect",
        body: "Point your camera at someone's QR code at an expo and their card is saved to your account forever.",
      },
      {
        title: "Works everywhere",
        body: "Installable as a PWA. No app store, no dollar pricing, works on any modern phone browser.",
      },
    ],
  },
  login: {
    back: "Back",
    heading: "Sign in to e-bucard",
    subEmail: "No password needed. We'll email you a 6-digit code.",
    subCodePrefix: "Enter the code sent to",
    emailPlaceholder: "you@example.com",
    consentPrefix: "I agree to the",
    consentAnd: "and",
    consentSuffix: "and consent to Terms and conditions used as described.",
    termsLabel: "Terms",
    privacyLabel: "Privacy Policy",
    sendCode: "Send code",
    sendingCode: "Sending code…",
    codePlaceholder: "123456",
    verify: "Verify and sign in",
    verifying: "Verifying…",
    useDifferentEmail: "Use a different email",
  },
  dashboard: {
    title: "My card",
    viewPublicCard: "View public card →",
    save: "Save card",
    saving: "Saving…",
    saved: "Saved",
    copyLink: "Copy link",
    copied: "Copied!",
    avatarChange: "Change photo",
    avatarUploading: "Uploading…",
    avatarRemove: "Remove photo",
    avatarInvalidType: "Please choose an image file.",
    avatarTooLarge: "Image must be smaller than 5MB.",
    fields: {
      fullName: { label: "Full name", placeholder: "Jane Wanjiru" },
      title: { label: "Title", placeholder: "Product Manager" },
      company: { label: "Company", placeholder: "Acme Ltd" },
      phone: {
        label: "Phone (WhatsApp or call)",
        placeholder: "7xx xxx xxx",
      },
      email: { label: "Email", placeholder: "jane@acme.com" },
      website: { label: "Website", placeholder: "https://acme.com" },
      linkedin: {
        label: "LinkedIn",
        placeholder: "https://linkedin.com/in/jane",
      },
      twitter: { label: "Twitter / X", placeholder: "https://x.com/jane" },
    },
  },
  card: {
    call: "Call",
    email: "Email",
    website: "Website",
    linkedin: "LinkedIn",
    twitter: "Twitter / X",
    unnamed: "Unnamed contact",
    wantCardPrefix: "Want a card like this?",
    cta: "Create your own on e-bucard",
  },
  scan: {
    heading: "Scan a card",
    instructions:
      "Point your camera at someone's e-bucard QR code to save their card.",
    lookingUp: "Looking up card…",
    notFoundTitle: "Invalid or expired code",
    notFoundBody: "That doesn't look like an e-bucard QR code.",
    errorTitle: "Couldn't save that card",
    ownCardTitle: "That's your own card",
    ownCardBody: "Ask the other person to scan yours, or scan someone else's code.",
    alreadySavedTitle: "Already saved",
    alreadySavedBody: "This card is already in your connections.",
    savedTitle: "Card saved",
    savedBody: "Visible forever in your collected cards.",
    viewConnections: "View connections",
    scanAnother: "Scan another",
    scanAgain: "Scan again",
    metAtLabel: "Where did you meet? (optional)",
    metAtPlaceholder: "World Health Expo 2026",
    noteLabel: "Note (optional)",
    notePlaceholder: "Follow up about partnership",
    saveContact: "Save contact",
    cancel: "Cancel",
  },
  connections: {
    title: "My collected cards",
    subtitle:
      "Everyone whose card you've scanned, saved forever to your account.",
    searchPlaceholder: "Search by name, company, or event…",
    empty: "No cards collected yet.",
    emptyCta: "Scan someone's QR code",
    emptyCtaSuffix: "to save your first contact.",
    noMatchPrefix: "No connections match",
    view: "View",
    unnamed: "Unnamed contact",
  },
  footer: {
    rights: "e-bucard. MIT licensed.",
    privacy: "Privacy Policy",
    terms: "Terms",
    support: "Support",
  },
  cookie: {
    messagePrefix: "We use essential cookies to keep you signed in. See our",
    messageSuffix: "for details.",
    decline: "Decline All",
    accept: "Accept All",
  },
  support: {
    heading: "Support",
    body: "Have a question, found a bug, or need help with your account? Reach out and we'll get back to you.",
    email: "Email",
    phone: "Phone",
  },
  privacy: {
    title: "Privacy Policy",
    updated: "Last updated: 2026",
    sections: [
      {
        title: "What we collect",
        body: "When you create an e-bucard, you choose what to put on your card: your name, job title, company, phone number, email, website, and social links. We also store your sign-in email address and the list of cards you've scanned and saved (who, when, and any note you add).",
      },
      {
        title: "Why we collect it",
        body: "To create your virtual business card, let you share it as a QR code or link, and let you keep a permanent record of the cards you collect from other people. We don't use your data for advertising, and we don't sell it to anyone.",
      },
      {
        title: "Who can see your card",
        body: "Your card is public by design — that's the point of a business card. Anyone with your card's link or QR code can view what you've put on it. Your list of collected connections, on the other hand, is private and visible only to you.",
      },
      {
        title: "Where it's stored",
        body: "Your data is stored in a Supabase (PostgreSQL) database. e-bucard is open-source, and access to your own data is protected by database-level Row-Level Security rules — only you can edit or delete your own profile and connections.",
      },
      {
        title: "Cookies",
        body: "We use one essential cookie to keep you signed in. We don't use tracking, analytics, or advertising cookies.",
      },
      {
        title: "Your choices",
        body: "You can edit or remove anything on your card at any time from your dashboard. To permanently delete your account and all associated data, contact us using the details below.",
      },
    ],
    contactTitle: "Contact",
    contactPrefix: "Questions about this policy or your data? Email us at",
    disclaimer:
      "This is a plain-language summary for an early-stage product, not a substitute for formal legal advice.",
  },
  terms: {
    title: "Terms and Conditions",
    updated: "Last updated: 2026",
    introTitle: "Using e-bucard",
    introPrefix:
      "e-bucard is a free, open-source virtual business card service. By creating an account, you agree to these terms and to our",
    contactTitle: "Contact",
    sections: [
      {
        title: "Your consent",
        body: "By checking the consent box when signing in, you confirm that you are voluntarily providing the information on your card and that you consent to e-bucard capturing, storing, and using that information as described in the Privacy Policy — namely, to display your card publicly and to let other users save it to their connections.",
      },
      {
        title: "Your responsibilities",
        body: "You're responsible for the accuracy of the information on your card. Don't impersonate someone else, and don't use e-bucard for spam, harassment, or unlawful purposes.",
      },
      {
        title: "Public cards",
        body: "Anything you put on your card is visible to anyone who has your card's link or QR code. Don't put information on your card that you don't want shared publicly.",
      },
      {
        title: "No warranty",
        body: "e-bucard is provided free of charge, on an \"as is\" basis, with no guarantee of uptime, data retention, or fitness for a particular purpose. The source code is MIT licensed and available for anyone to inspect, self-host, or fork.",
      },
      {
        title: "Changes",
        body: "We may update these terms as the product evolves. Continued use of e-bucard after a change means you accept the updated terms.",
      },
    ],
    contactPrefix: "Questions about these terms? Email us at",
    disclaimer:
      "This is a plain-language summary for an early-stage product, not a substitute for formal legal advice.",
  },
};

export default en;
export type Dictionary = typeof en;
