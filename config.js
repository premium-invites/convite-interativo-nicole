/* ===========================================================================
   PREMIUM INVITES STUDIO — CONFIG.JS MESTRE v1.2 — EDITOR + PREVIEW WHATSAPP AUTOMÁTICO
   PARA NOVO CLIENTE: edite SOMENTE este config.js e substitua as artes.
   NÃO precisa editar o index.html e NÃO coloque nome do repositório aqui.

   Passos rápidos:
   1) Dados, links e WhatsApp.
   2) Ativar/desativar telas em funcionalidades.
   3) Trocar os arquivos da pasta assets/ (mesmos nomes).
   4) Se os botões já estiverem desenhados na arte, use estilo "invisivel".
   5) Para ajustar POSIÇÕES e APARÊNCIA, abra o site com ?editor=1.
   6) No editor, use "Somente área de clique" para botões já desenhados na arte.
   7) Copie os dois blocos (hotspots e aparenciaBotoes) gerados pelo editor.
   8) WhatsApp: só preencha nome, idade e troque assets/preview-whatsapp.jpeg.
      A GitHub Action gera automaticamente as metatags no HTML PUBLICADO.
   =========================================================================== */
window.CONFIG = {
  // 1. IDENTIDADE DO EVENTO
  nome: "Nicole",
  idade: "XV",
  dataEvento: "2027-07-03T19:30:00-03:00", // ISO com fuso do local do evento
  local: "Nome do espaço",

  // 2. CONTATOS E LINKS (substituir os exemplos, não reutilizar dados de clientes)
  whatsapp: {
    numero: "+557399079342", // DDI + DDD + número, APENAS DÍGITOS, ex.: 5588999999999
    mensagem: "Olá! Gostaria de confirmar minha presença no aniversário da Nicole."
  },
  mapa: "https://maps.google.com/maps?q=-17.567426681518555%2C-39.7431640625&z=17&hl=pt-BR", // URL completa do Google Maps
  contatoStudio: {
    numero: "+5588988692212", // WhatsApp do estúdio para o pop-up Info
    mensagem: "Olá! Vim pelo convite da Nicole e gostaria de conhecer os convites da Premium Invites."
  },
  album: {
    ativo: false, // true APENAS quando o álbum tiver sido contratado
    link: "album/" // caminho relativo: funciona em qualquer repositório GitHub Pages
  },

  // 3. ATIVAR OU DESATIVAR FUNÇÕES
  // INFO é SEMPRE ATIVO por padrão e não precisa estar aqui.
  funcionalidades: {
    carta: true,
    video: true,       // requer assets/video.mp4
    musica: true,      // requer assets/musica.mp3
    confirmar: true,
    localizacao: true,
    manual: true,
    dresscode: true,
    presentes: true,
    contagem: false,
    pix: true
  },

  // 4. ARQUIVOS DAS ARTES (troque-os preservando os nomes para facilitar)
  artes: {
    carta: "assets/carta.webp",
    principal: "assets/principal.webp",
    manual: "assets/manual.webp",
    dresscode: "assets/dresscode.webp",
    presentes: "assets/presentes.webp",
    info: "assets/info.webp",
    musica: "assets/musica.mp3",
    video: "assets/video.mp4",
    previewWhatsApp: "assets/preview-whatsapp.jpg" // arquivo para compartilhar como imagem
  },

  // 4B. PREVIA DO WHATSAPP: o GitHub Actions preenche o HTML automaticamente.
  // Deixe em branco para gerar título/descrição a partir de nome e idade.
  // imagem: deixe vazio para usar artes.previewWhatsApp.
  // urlBase: deixe vazio para calcular pelo nome do repositório no GitHub.
  preview: {
    titulo: "Nicole • XV | Convite Especial",      // opcional: ex. "Alice • XV | Convite Especial"
    descricao: "Você está convidado para uma noite especial!",   // opcional: ex. "Você está convidado para uma noite especial!"
    imagem: "https://premium-invites.github.io/convite-interativo-nicole/assets/preview-whatsapp.jpg",      // opcional: ex. "assets/preview-whatsapp.jpeg"
    urlBase: ""      // opcional: para domínio próprio (ex. https://convites.exemplo.com/)
  },

  // 5. APARÊNCIA — APENAS CORES E EFEITOS, ARTES SÃO LIVRES
  tema: {
    corFundo: "#0d1b35",
    corDestaque: "#d4adce",
    corTexto: "#ffffff",
    vidro: "rgba(255,255,255,.17)",
    bordaVidro: "rgba(255,255,255,.55)"
  },
  principal: {
    // "invisivel" = áreas clicáveis sobre botões desenhados na própria arte.
    // "glass" = mostra botões Liquid Glass gerados pelo index.html.
    estiloBotoes: "invisivel", // padrão do MASTER: botões já desenhados na arte
    // "automatico" organiza 3, 4 ou 5 botões; "manual" usa posições abaixo.
    layout: "manual", // obrigatório para posições arrastadas no ?editor=1
    mostrarRotulos: true,
    tamanhoGlass: 23, // % de largura; sempre quadrado visual
    topoGlass: 61,    // % de altura onde começa o grupo de botões
    infoEstilo: "invisivel" // botão i continua CLICÁVEL, mas só a arte é visível
  },

  // 6. CONTAGEM REGRESSIVA
  contagem: {
    textoFinal: "A festa começou!",
    corTexto: "#ffffff"
  },

  // 7. PIX (botão em tela de presentes ou na página principal)
  pix: {
    chave: "nicolesouzalima04@gmail.com", // somente se funcionalidade pix estiver ativa
    tela: "presentes", // "presentes" ou "principal"
    texto: "Copiar chave Pix"
  },

  // 8. MÚSICA E VÍDEO
  midia: {
    volume: 0.5,
    videoMudo: true,
    mostrarPularVideo: true
  },

  // 9. ÁREAS CLICÁVEIS - PORCENTAGEM DE 0 a 100 DA ARTE 9:16
  // Com layout automático, as posições principais são geradas conforme as
  // funcionalidades ativas. Com layout manual, vale o que está abaixo.
  // O editor ?editor=1 permite ARRASTAR e REDIMENSIONAR, depois COPIAR O CÓDIGO.
  // Nenhuma destas posições precisa ser alterada para os botões Glass automáticos.
  hotspots: {
  "confirm": {
    "left": 24.94,
    "top": 47.23,
    "width": 20.19,
    "height": 11.68
  },
  "map": {
    "left": 55.51,
    "top": 46.79,
    "width": 20.39,
    "height": 11.36
  },
  "gift": {
    "left": 92.74,
    "top": 91.76,
    "width": 5,
    "height": 4
  },
  "dress": {
    "left": 22.81,
    "top": 61.8,
    "width": 22.67,
    "height": 11.57
  },
  "manual": {
    "left": 55.09,
    "top": 62.55,
    "width": 21.14,
    "height": 11.79
  },
  "info": {
    "left": 43.81,
    "top": 85.11,
    "width": 12,
    "height": 6.75
  },
  "album": {
    "left": 38,
    "top": 80,
    "width": 24,
    "height": 13.5
  },
  "pix": {
    "left": 23,
    "top": 80,
    "width": 54,
    "height": 7
  },
  "voltarManual": {
    "left": 23.9,
    "top": 83.07,
    "width": 52.19,
    "height": 7
  },
  "voltarDress": {
    "left": 23.71,
    "top": 83.4,
    "width": 51.62,
    "height": 5.39
  },
  "voltarPresentes": {
    "left": 22,
    "top": 88,
    "width": 56,
    "height": 7
  },
  "contatoInfo": {
    "left": 38.17,
    "top": 68.42,
    "width": 54.89,
    "height": 8.96
  },
  "fecharInfo": {
    "left": 84,
    "top": 3,
    "width": 12,
    "height": 9
  },
  "contador": {
    "left": 20,
    "top": 46,
    "width": 60,
    "height": 9
  }
},

  // 10. COMO APARECEM BOTÕES DENTRO DAS ARTES (Voltar/Pix/Contato)
  // Se a arte já tiver "Voltar" desenhado, deixe falso.
  botoesNasArtes: {
    mostrarVoltar: false,
    mostrarPix: false,
    mostrarContatoInfo: false,
    mostrarFecharInfo: false
  },

  // 11. VISUAL INDIVIDUAL DE CADA BOTÃO (NÃO DESATIVA O CLIQUE)
  // "invisivel" = área clicável transparente sobre o botão pintado na arte.
  // "glass" = o navegador desenha o botão com efeito Liquid Glass.
  // "utilitario" = botão simples visível (bom para "Voltar" e "Copiar Pix").
  // Você pode alterar cada valor AQUI ou pelo editor ?editor=1.
  aparenciaBotoes: {
  "confirm": "invisivel",
  "map": "invisivel",
  "gift": "invisivel",
  "dress": "invisivel",
  "manual": "invisivel",
  "album": "invisivel",
  "info": "invisivel",
  "pix": "invisivel",
  "voltarManual": "invisivel",
  "voltarDress": "invisivel",
  "voltarPresentes": "invisivel",
  "contatoInfo": "invisivel",
  "fecharInfo": "glass"
},

  // 12. TEXTOS
  textos: {
    abrir: "Toque para abrir",
    confirmar: "Confirmar presença",
    localizacao: "Localização",
    manual: "Manual do convidado",
    dresscode: "Dress code",
    presentes: "Presentes",
    album: "Álbum digital",
    info: "Informações",
    voltar: "Voltar",
    pularVideo: "Pular vídeo"
  }
};
