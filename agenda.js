/* =====================================================================
   STARTCAST — CONFIGURAÇÃO E AGENDA
   Este é o ÚNICO arquivo que você precisa editar no dia a dia.
   Para adicionar um episódio no calendário, copie uma linha da lista
   "agenda" e mude a data (formato AAAA-MM-DD) e o título.
   Datas que já passaram somem sozinhas da lista de próximos episódios.
   ===================================================================== */

window.STARTCAST = {
  // Link do canal (usado nos botões "Assistir no YouTube")
  canal: "https://www.youtube.com/@startpdcst",
  canalId: "UCEbVRrRQ_Jdgo2o-5bHdUaA",

  // Horário padrão das publicações e fuso (Brasília = -03:00)
  horarioPadrao: "18:30",
  fuso: "-03:00",

  // Esconder vídeos curtos (Shorts/cortes) da lista de episódios.
  // 0 = mostrar tudo. Ex.: 10 = só vídeos com 10 minutos ou mais.
  duracaoMinimaMin: 0,

  // Links das outras plataformas (deixe "" para não mostrar o botão)
  plataformas: {
    spotify: "https://open.spotify.com/show/2qyN9QB80qHKOor0IYktAv",
    instagram: "https://www.instagram.com/start.pdcst/",
    deezer: "",
    apple: ""
  },

  // Formulário "Fale conosco". Cole aqui o endereço do seu formulário no
  // Formspree (gratuito), algo como "https://formspree.io/f/abcdwxyz".
  // Enquanto estiver vazio, o formulário aparece mas ainda não envia.
  contato: {
    endpoint: "https://formspree.io/f/xrpkqylv"
  },

  // ---------------------------------------------------------------
  // AGENDA DE PUBLICAÇÕES
  // data:     AAAA-MM-DD
  // titulo:   nome do episódio ou convidado (opcional)
  // hora:     só preencha se for diferente do horário padrão (ex.: "20:00")
  // especial: true para destacar com uma etiqueta (ex.: Natal)
  // tema:     "natal" (neve e enfeites) ou "anonovo" (fogos de artifício) — efeito ao passar o mouse / tocar.
  //           Se o título tiver "Natal" ou "Ano Novo", o tema é aplicado sozinho.
  // video:    (opcional) link ou código do vídeo no YouTube, quando ele já estiver agendado lá.
  //           A página mostra "Em breve" até a data e horário desta linha e depois "Mais recente".
  //           Normalmente não precisa: a página já percebe sozinha vídeos agendados no YouTube.
  // ---------------------------------------------------------------
  agenda: [
    { data: "2026-12-19", titulo: "Bate-papo com missionário da janela 10/40" },
    { data: "2026-12-25", titulo: "Especial de Natal", especial: true, tema: "natal" },
    { data: "2027-01-01", titulo: "Especial de Ano Novo", especial: true, tema: "anonovo" }
  ]
};
