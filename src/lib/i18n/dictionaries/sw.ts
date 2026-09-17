import type { Dictionary } from "./en";

const sw: Dictionary = {
  nav: {
    myCard: "Kadi yangu",
    scan: "Skani",
    connections: "Miunganisho",
    support: "Msaada",
    signIn: "Ingia",
    signOut: "Toka",
    signingOut: "Inatoka…",
    menu: "Menyu",
    showQr: "Onyesha msimbo wangu wa QR",
  },
  home: {
    title: "Kadi yako ya biashara, bila karatasi.",
    subtitle:
      "Kadi za biashara za kidijitali za bure na chanzo huria, kwa msimbo wa QR — zilizojengwa kwa Afrika. Tengeneza kadi yako ya kidijitali kwa dakika chache, skani ya mtu mwingine kwenye tukio, na uhifadhi mtandao wako wote milele, kwenye kifaa chochote.",
    cta: "Tengeneza kadi yako",
    features: [
      {
        title: "Bila nenosiri",
        body: "Ingia kwa msimbo wa tarakimu 6 unaotumwa kwa barua pepe yako. Hakuna cha kukumbuka, hakuna cha kuvuja.",
      },
      {
        title: "Skani ili kukusanya",
        body: "Elekeza kamera yako kwenye msimbo wa QR wa mtu kwenye tukio na kadi yake itahifadhiwa kwenye akaunti yako milele.",
      },
      {
        title: "Inafanya kazi kila mahali",
        body: "Inaweza kusakinishwa kama PWA. Hakuna duka la programu, hakuna bei ya dola, inafanya kazi kwenye kivinjari chochote cha simu cha kisasa.",
      },
    ],
  },
  login: {
    back: "Rudi",
    heading: "Ingia kwenye e-bucard",
    subEmail: "Hakuna nenosiri linalohitajika. Tutakutumia msimbo wa tarakimu 6 kwa barua pepe.",
    subCodePrefix: "Weka msimbo uliotumwa kwa",
    emailPlaceholder: "wewe@mfano.com",
    consentPrefix: "Nakubaliana na",
    consentAnd: "na",
    consentSuffix: "na ninakubali data yangu kutumika kama ilivyoelezwa.",
    termsLabel: "Sheria na Masharti",
    privacyLabel: "Sera ya Faragha",
    sendCode: "Tuma msimbo",
    sendingCode: "Inatuma msimbo…",
    codePlaceholder: "123456",
    verify: "Thibitisha na uingie",
    verifying: "Inathibitisha…",
    useDifferentEmail: "Tumia barua pepe nyingine",
  },
  dashboard: {
    title: "Kadi yangu",
    viewPublicCard: "Tazama kadi ya umma →",
    save: "Hifadhi kadi",
    saving: "Inahifadhi…",
    saved: "Imehifadhiwa",
    copyLink: "Nakili kiungo",
    copied: "Imenakiliwa!",
    avatarChange: "Badilisha picha",
    avatarUploading: "Inapakia…",
    avatarRemove: "Ondoa picha",
    avatarInvalidType: "Tafadhali chagua faili la picha.",
    avatarTooLarge: "Picha inapaswa kuwa chini ya 5MB.",
    fields: {
      fullName: { label: "Jina kamili", placeholder: "Jane Wanjiru" },
      title: { label: "Cheo", placeholder: "Meneja wa Bidhaa" },
      company: { label: "Kampuni", placeholder: "Acme Ltd" },
      phone: {
        label: "Simu (WhatsApp / M-Pesa)",
        placeholder: "7xx xxx xxx",
      },
      email: { label: "Barua pepe", placeholder: "jane@acme.com" },
      website: { label: "Tovuti", placeholder: "https://acme.com" },
      linkedin: {
        label: "LinkedIn",
        placeholder: "https://linkedin.com/in/jane",
      },
      twitter: { label: "Twitter / X", placeholder: "https://x.com/jane" },
    },
  },
  card: {
    call: "Piga simu",
    email: "Barua pepe",
    website: "Tovuti",
    linkedin: "LinkedIn",
    twitter: "Twitter / X",
    unnamed: "Mawasiliano yasiyo na jina",
    wantCardPrefix: "Unataka kadi kama hii?",
    cta: "Tengeneza yako kwenye e-bucard",
  },
  scan: {
    heading: "Skani kadi",
    instructions: "Elekeza kamera yako kwenye msimbo wa QR wa e-bucard wa mtu ili kuhifadhi kadi yake.",
    lookingUp: "Inatafuta kadi…",
    notFoundTitle: "Msimbo batili au uliopitwa na wakati",
    notFoundBody: "Hii haionekani kama msimbo wa QR wa e-bucard.",
    errorTitle: "Imeshindwa kuhifadhi kadi hii",
    ownCardTitle: "Hii ni kadi yako mwenyewe",
    ownCardBody: "Muombe mtu mwingine askani kadi yako, au skani msimbo wa mtu mwingine.",
    alreadySavedTitle: "Imehifadhiwa tayari",
    alreadySavedBody: "Kadi hii tayari iko kwenye miunganisho yako.",
    savedTitle: "Kadi imehifadhiwa",
    savedBody: "Itaonekana milele kwenye kadi zako zilizokusanywa.",
    viewConnections: "Tazama miunganisho",
    scanAnother: "Skani nyingine",
    scanAgain: "Skani tena",
    metAtLabel: "Mlikutana wapi? (si lazima)",
    metAtPlaceholder: "World Health Expo 2026",
    noteLabel: "Ujumbe (si lazima)",
    notePlaceholder: "Fuatilia kuhusu ushirikiano",
    saveContact: "Hifadhi mawasiliano",
    cancel: "Ghairi",
  },
  connections: {
    title: "Kadi zangu zilizokusanywa",
    subtitle: "Kila mtu ambaye umeskani kadi yake, aliyehifadhiwa milele kwenye akaunti yako.",
    searchPlaceholder: "Tafuta kwa jina, kampuni, au tukio…",
    empty: "Hakuna kadi zilizokusanywa bado.",
    emptyCta: "Skani msimbo wa QR wa mtu",
    emptyCtaSuffix: "ili kuhifadhi mawasiliano yako ya kwanza.",
    noMatchPrefix: "Hakuna miunganisho inayolingana na",
    view: "Tazama",
    unnamed: "Mawasiliano yasiyo na jina",
  },
  footer: {
    rights: "e-bucard. Ina leseni ya MIT.",
    privacy: "Sera ya Faragha",
    terms: "Sheria na Masharti",
    support: "Msaada",
  },
  cookie: {
    messagePrefix: "Tunatumia kuki muhimu moja ili kukuweka umeingia. Angalia",
    messageSuffix: "yetu kwa maelezo zaidi.",
    decline: "Kataa Zote",
    accept: "Kubali Zote",
  },
  support: {
    heading: "Msaada",
    body: "Una swali, umepata hitilafu, au unahitaji msaada na akaunti yako? Wasiliana nasi na tutakujibu.",
    email: "Barua pepe",
    phone: "Simu",
  },
  privacy: {
    title: "Sera ya Faragha",
    updated: "Ilisasishwa mwisho: 2026",
    sections: [
      {
        title: "Tunachokusanya",
        body: "Unapotengeneza e-bucard, unachagua kitakachokuwa kwenye kadi yako: jina lako, cheo, kampuni, nambari ya simu, barua pepe, tovuti, na viungo vya mitandao ya kijamii. Pia tunahifadhi barua pepe yako ya kuingia na orodha ya kadi ambazo umeskani na kuhifadhi (nani, lini, na ujumbe wowote unaoongeza).",
      },
      {
        title: "Kwa nini tunazikusanya",
        body: "Ili kutengeneza kadi yako ya biashara ya kidijitali, kukuwezesha kuishiriki kama msimbo wa QR au kiungo, na kukuwezesha kuhifadhi kumbukumbu ya kudumu ya kadi unazokusanya kutoka kwa watu wengine. Hatutumii data yako kwa matangazo, na hatuuzii mtu yeyote.",
      },
      {
        title: "Nani anaweza kuona kadi yako",
        body: "Kadi yako ni ya umma kwa muundo — hilo ndilo lengo la kadi ya biashara. Mtu yeyote aliye na kiungo au msimbo wa QR wa kadi yako anaweza kuona uliyoweka. Orodha yako ya miunganisho iliyokusanywa, kwa upande mwingine, ni ya siri na inaonekana kwako pekee.",
      },
      {
        title: "Data yako inahifadhiwa wapi",
        body: "Data yako inahifadhiwa kwenye hifadhidata ya Supabase (PostgreSQL). e-bucard ni chanzo huria, na ufikiaji wa data yako mwenyewe unalindwa na sheria za usalama za kiwango cha safu (Row-Level Security) — wewe pekee unaweza kubadilisha au kufuta wasifu wako na miunganisho yako.",
      },
      {
        title: "Kuki",
        body: "Tunatumia kuki muhimu moja pekee ili kukuweka umeingia. Hatutumii kuki za ufuatiliaji, uchambuzi, au matangazo.",
      },
      {
        title: "Chaguo zako",
        body: "Unaweza kubadilisha au kuondoa kitu chochote kwenye kadi yako wakati wowote kutoka kwenye dashibodi yako. Ili kufuta akaunti yako kabisa pamoja na data zote zinazohusiana, wasiliana nasi kwa kutumia maelezo hapa chini.",
      },
    ],
    contactTitle: "Wasiliana Nasi",
    contactPrefix: "Maswali kuhusu sera hii au data yako? Tutumie barua pepe kwa",
    disclaimer:
      "Huu ni muhtasari wa lugha rahisi kwa bidhaa iliyo katika hatua za mwanzo, na si mbadala wa ushauri rasmi wa kisheria.",
  },
  terms: {
    title: "Sheria na Masharti",
    updated: "Ilisasishwa mwisho: 2026",
    introTitle: "Kutumia e-bucard",
    introPrefix:
      "e-bucard ni huduma ya bure na chanzo huria ya kadi za biashara za kidijitali. Kwa kutengeneza akaunti, unakubaliana na masharti haya na",
    contactTitle: "Wasiliana Nasi",
    sections: [
      {
        title: "Idhini yako",
        body: "Kwa kuweka alama kwenye kisanduku cha idhini wakati wa kuingia, unathibitisha kuwa unatoa taarifa zilizo kwenye kadi yako kwa hiari, na unakubali e-bucard kukusanya, kuhifadhi, na kutumia taarifa hizo kama ilivyoelezwa katika Sera ya Faragha — yaani, kuonyesha kadi yako kwa umma na kuwaruhusu watumiaji wengine kuihifadhi kwenye miunganisho yao.",
      },
      {
        title: "Wajibu wako",
        body: "Unawajibika kwa usahihi wa taarifa zilizo kwenye kadi yako. Usijifanye mtu mwingine, na usitumie e-bucard kwa barua taka, unyanyasaji, au madhumuni haramu.",
      },
      {
        title: "Kadi za umma",
        body: "Kila kitu unachoweka kwenye kadi yako kinaonekana kwa mtu yeyote aliye na kiungo au msimbo wa QR wa kadi yako. Usiweke taarifa ambazo hutaki zishirikiwe hadharani.",
      },
      {
        title: "Hakuna dhamana",
        body: "e-bucard inatolewa bila malipo, \"kama ilivyo\", bila dhamana ya muda wa utendaji, uhifadhi wa data, au ufaafu kwa madhumuni maalum. Msimbo wa chanzo una leseni ya MIT na unapatikana kwa mtu yeyote kukagua, kujihudumia, au kuunda tawi lake.",
      },
      {
        title: "Mabadiliko",
        body: "Tunaweza kusasisha masharti haya bidhaa ikiendelea kukua. Kuendelea kutumia e-bucard baada ya mabadiliko kunamaanisha unakubali masharti yaliyosasishwa.",
      },
    ],
    contactPrefix: "Maswali kuhusu masharti haya? Tutumie barua pepe kwa",
    disclaimer:
      "Huu ni muhtasari wa lugha rahisi kwa bidhaa iliyo katika hatua za mwanzo, na si mbadala wa ushauri rasmi wa kisheria.",
  },
};

export default sw;
