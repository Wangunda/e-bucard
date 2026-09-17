import type { Dictionary } from "./en";

const pt: Dictionary = {
  nav: {
    myCard: "Meu cartão",
    scan: "Digitalizar",
    connections: "Contactos",
    support: "Suporte",
    signIn: "Entrar",
    signOut: "Sair",
    signingOut: "A sair…",
    menu: "Menu",
    showQr: "Mostrar o meu código QR",
  },
  home: {
    title: "O seu cartão de visita, sem papel.",
    subtitle:
      "Cartões de visita digitais gratuitos e de código aberto, por código QR — criados para a África. Crie o seu cartão digital em minutos, digitalize o de outra pessoa num evento, e mantenha toda a sua rede para sempre, em qualquer dispositivo.",
    cta: "Criar o seu cartão",
    features: [
      {
        title: "Sem senha",
        body: "Entre com um código de 6 dígitos enviado para o seu e-mail. Nada para memorizar, nada para vazar.",
      },
      {
        title: "Digitalize para guardar",
        body: "Aponte a câmara para o código QR de alguém num evento e o cartão dessa pessoa é guardado na sua conta para sempre.",
      },
      {
        title: "Funciona em qualquer lugar",
        body: "Pode ser instalado como PWA. Sem loja de aplicativos, sem preços em dólares, funciona em qualquer navegador de telemóvel moderno.",
      },
    ],
  },
  login: {
    back: "Voltar",
    heading: "Entrar no e-bucard",
    subEmail: "Não é preciso senha. Enviaremos um código de 6 dígitos para o seu e-mail.",
    subCodePrefix: "Introduza o código enviado para",
    emailPlaceholder: "voce@exemplo.com",
    consentPrefix: "Concordo com os",
    consentAnd: "e a",
    consentSuffix: "e consinto que os meus dados sejam usados conforme descrito.",
    termsLabel: "Termos",
    privacyLabel: "Política de Privacidade",
    sendCode: "Enviar código",
    sendingCode: "A enviar código…",
    codePlaceholder: "123456",
    verify: "Verificar e entrar",
    verifying: "A verificar…",
    useDifferentEmail: "Usar outro e-mail",
  },
  dashboard: {
    title: "Meu cartão",
    viewPublicCard: "Ver cartão público →",
    save: "Guardar cartão",
    saving: "A guardar…",
    saved: "Guardado",
    copyLink: "Copiar link",
    copied: "Copiado!",
    avatarChange: "Alterar foto",
    avatarUploading: "A enviar…",
    avatarRemove: "Remover foto",
    avatarInvalidType: "Escolha um ficheiro de imagem.",
    avatarTooLarge: "A imagem deve ter menos de 5MB.",
    fields: {
      fullName: { label: "Nome completo", placeholder: "Jane Wanjiru" },
      title: { label: "Cargo", placeholder: "Gestor de Produto" },
      company: { label: "Empresa", placeholder: "Acme Ltd" },
      phone: {
        label: "Telefone (WhatsApp / M-Pesa)",
        placeholder: "7xx xxx xxx",
      },
      email: { label: "E-mail", placeholder: "jane@acme.com" },
      website: { label: "Site", placeholder: "https://acme.com" },
      linkedin: {
        label: "LinkedIn",
        placeholder: "https://linkedin.com/in/jane",
      },
      twitter: { label: "Twitter / X", placeholder: "https://x.com/jane" },
    },
  },
  card: {
    call: "Ligar",
    email: "E-mail",
    website: "Site",
    linkedin: "LinkedIn",
    twitter: "Twitter / X",
    unnamed: "Contacto sem nome",
    wantCardPrefix: "Quer um cartão como este?",
    cta: "Crie o seu no e-bucard",
  },
  scan: {
    heading: "Digitalizar um cartão",
    instructions: "Aponte a câmara para o código QR e-bucard de alguém para guardar o cartão dessa pessoa.",
    lookingUp: "A procurar cartão…",
    notFoundTitle: "Código inválido ou expirado",
    notFoundBody: "Isso não parece um código QR do e-bucard.",
    errorTitle: "Não foi possível guardar este cartão",
    ownCardTitle: "Este é o seu próprio cartão",
    ownCardBody: "Peça à outra pessoa para digitalizar o seu, ou digitalize o código de outra pessoa.",
    alreadySavedTitle: "Já guardado",
    alreadySavedBody: "Este cartão já está nos seus contactos.",
    savedTitle: "Cartão guardado",
    savedBody: "Visível para sempre nos seus cartões recolhidos.",
    viewConnections: "Ver contactos",
    scanAnother: "Digitalizar outro",
    scanAgain: "Digitalizar novamente",
    metAtLabel: "Onde se conheceram? (opcional)",
    metAtPlaceholder: "World Health Expo 2026",
    noteLabel: "Nota (opcional)",
    notePlaceholder: "Seguir sobre a parceria",
    saveContact: "Guardar contacto",
    cancel: "Cancelar",
  },
  connections: {
    title: "Meus cartões recolhidos",
    subtitle: "Todas as pessoas cujo cartão digitalizou, guardadas para sempre na sua conta.",
    searchPlaceholder: "Pesquisar por nome, empresa ou evento…",
    empty: "Ainda não há cartões recolhidos.",
    emptyCta: "Digitalize o código QR de alguém",
    emptyCtaSuffix: "para guardar o seu primeiro contacto.",
    noMatchPrefix: "Nenhum contacto corresponde a",
    view: "Ver",
    unnamed: "Contacto sem nome",
  },
  footer: {
    rights: "e-bucard. Licenciado sob MIT.",
    privacy: "Política de Privacidade",
    terms: "Termos",
    support: "Suporte",
  },
  cookie: {
    messagePrefix: "Usamos um cookie essencial para o manter autenticado. Veja a nossa",
    messageSuffix: "para mais detalhes.",
    decline: "Rejeitar Todos",
    accept: "Aceitar Todos",
  },
  support: {
    heading: "Suporte",
    body: "Tem uma pergunta, encontrou um erro, ou precisa de ajuda com a sua conta? Contacte-nos e responderemos.",
    email: "E-mail",
    phone: "Telefone",
  },
  privacy: {
    title: "Política de Privacidade",
    updated: "Última atualização: 2026",
    sections: [
      {
        title: "O que recolhemos",
        body: "Ao criar um e-bucard, escolhe o que colocar no seu cartão: nome, cargo, empresa, número de telefone, e-mail, site e redes sociais. Também guardamos o seu e-mail de acesso e a lista de cartões que digitalizou e guardou (quem, quando, e qualquer nota que adicione).",
      },
      {
        title: "Porque as recolhemos",
        body: "Para criar o seu cartão de visita digital, permitir que o partilhe como código QR ou link, e manter um registo permanente dos cartões que recolhe de outras pessoas. Não usamos os seus dados para publicidade, nem os vendemos a ninguém.",
      },
      {
        title: "Quem pode ver o seu cartão",
        body: "O seu cartão é público por definição — esse é o propósito de um cartão de visita. Qualquer pessoa com o link ou código QR do seu cartão pode ver o que colocou nele. Por outro lado, a sua lista de contactos recolhidos é privada e visível apenas para si.",
      },
      {
        title: "Onde é armazenado",
        body: "Os seus dados são armazenados numa base de dados Supabase (PostgreSQL). O e-bucard é de código aberto, e o acesso aos seus próprios dados é protegido por regras de segurança ao nível da linha (Row-Level Security) — só você pode editar ou eliminar o seu perfil e contactos.",
      },
      {
        title: "Cookies",
        body: "Usamos apenas um cookie essencial para o manter autenticado. Não usamos cookies de rastreio, análise ou publicidade.",
      },
      {
        title: "As suas escolhas",
        body: "Pode editar ou remover qualquer coisa do seu cartão em qualquer momento a partir do seu painel. Para eliminar permanentemente a sua conta e todos os dados associados, contacte-nos usando os detalhes abaixo.",
      },
    ],
    contactTitle: "Contacto",
    contactPrefix: "Perguntas sobre esta política ou os seus dados? Escreva-nos para",
    disclaimer:
      "Este é um resumo em linguagem simples para um produto em fase inicial, e não substitui aconselhamento jurídico formal.",
  },
  terms: {
    title: "Termos e Condições",
    updated: "Última atualização: 2026",
    introTitle: "Usar o e-bucard",
    introPrefix:
      "O e-bucard é um serviço gratuito e de código aberto de cartões de visita digitais. Ao criar uma conta, concorda com estes termos e com a nossa",
    contactTitle: "Contacto",
    sections: [
      {
        title: "O seu consentimento",
        body: "Ao marcar a caixa de consentimento ao entrar, confirma que está a fornecer voluntariamente as informações do seu cartão e que consente que o e-bucard recolha, armazene e use essas informações conforme descrito na Política de Privacidade — nomeadamente, exibir o seu cartão publicamente e permitir que outros utilizadores o guardem nos seus contactos.",
      },
      {
        title: "As suas responsabilidades",
        body: "É responsável pela exatidão das informações no seu cartão. Não se faça passar por outra pessoa, e não use o e-bucard para spam, assédio ou fins ilegais.",
      },
      {
        title: "Cartões públicos",
        body: "Tudo o que colocar no seu cartão é visível para qualquer pessoa com o link ou código QR do seu cartão. Não coloque informações que não queira partilhar publicamente.",
      },
      {
        title: "Sem garantia",
        body: "O e-bucard é fornecido gratuitamente, \"tal como está\", sem garantia de disponibilidade, retenção de dados ou adequação a um fim específico. O código-fonte tem licença MIT e está disponível para qualquer pessoa inspecionar, auto-hospedar ou criar um fork.",
      },
      {
        title: "Alterações",
        body: "Podemos atualizar estes termos à medida que o produto evolui. Continuar a usar o e-bucard após uma alteração significa que aceita os termos atualizados.",
      },
    ],
    contactPrefix: "Perguntas sobre estes termos? Escreva-nos para",
    disclaimer:
      "Este é um resumo em linguagem simples para um produto em fase inicial, e não substitui aconselhamento jurídico formal.",
  },
};

export default pt;
