/* ---------------------------------------------------------------
   Todo el contenido editable de la página está aquí.
   Para cambiar textos, links o fotos NO hace falta tocar el resto.
---------------------------------------------------------------- */
window.SITE = {
  name: "Briguitte",

  /* Playlists de Spotify: pega el link completo en `url`.
     Si `url` está vacío, la tarjeta aparece como "pronto". */
  playlists: [
    { title: "Playlist 1", note: "para el día",     url: "https://open.spotify.com/playlist/69EMQ02ntZR0Np5tMqYXN2", colors: ["#FFC2D4", "#FF7FAE"] },
    { title: "Playlist 2", note: "para la noche",   url: "https://open.spotify.com/playlist/6HHLCJPptHEAjG183ertk5", colors: ["#E9B6F0", "#B77BE0"] },
    { title: "Playlist 3", note: "para llorar bonito", url: "https://open.spotify.com/playlist/08qL3xU7ZdcTEIrNN1l0j1", colors: ["#FFD3C4", "#FF9C87"] }
  ],

  /* Universos. `photos` = lista de fotos (ej: "assets/photos/jungkook/1.jpg").
     Mientras esté vacía se muestran marcos de relleno. */
  universes: [
    {
      id: "jungkook", title: "Jungkook", mark: "JK", kanji: "정국",
      giant: "JUNGKOOK", tagline: "Golden maknae, voz de oro y corazón de conejito.",
      chips: ["BTS", "Golden", "Seven", "Standing Next to You"],
      bg1: "#F9B4CF", bg2: "#C9508F", ink: "#3C0F2A", accent: "#FFF0F6",
      /* `pos` = qué parte de la foto queda visible en el marco ("x% y%") */
      photos: [
        { src: "assets/photos/jungkook/1.jpg" },
        { src: "assets/photos/jungkook/2.jpg", pos: "50% 12%" },
        { src: "assets/photos/jungkook/3.jpg", pos: "50% 30%" },
        { src: "assets/photos/jungkook/4.jpg", pos: "50% 12%" }
      ]
    },
    {
      id: "humbe", title: "HUMBE", mark: "H", kanji: "♪",
      giant: "HUMBE", tagline: "Una voz que se queda dando vueltas en la cabeza.",
      chips: ["Cantante", "Canciones favoritas"],
      bg1: "#F4D2D8", bg2: "#D58EA2", ink: "#47182B", accent: "#FFF6EF",
      photos: [
        { src: "assets/photos/humbe/1.jpg", pos: "50% 35%" },
        { src: "assets/photos/humbe/2.jpg" },
        { src: "assets/photos/humbe/3.jpg", pos: "50% 20%" },
        { src: "assets/photos/humbe/4.jpg", pos: "50% 30%" }
      ]
    },
    {
      id: "koori", title: "Kōri no Jōheki", mark: "氷", kanji: "氷の城壁",
      giant: "HIELO", tagline: "Rompiendo el hielo: poco a poco, sin apuro.",
      chips: ["Anime", "Rompiendo el hielo"],
      bg1: "#DCEBFA", bg2: "#F2A9C6", ink: "#2B2350", accent: "#FFFFFF",
      photos: [
        { src: "assets/photos/koori/1.jpg", pos: "50% 30%" },
        { src: "assets/photos/koori/2.jpg", pos: "50% 30%" },
        { src: "assets/photos/koori/3.jpg", fit: "contain" },
        { src: "assets/photos/koori/4.jpg" }
      ]
    },
    {
      id: "kusuriya", title: "Kusuriya no Hitorigoto", mark: "薬", kanji: "薬屋のひとりごと",
      giant: "MAOMAO", tagline: "Los diarios de la boticaria. Mao Mao y sus misterios.",
      chips: ["Anime", "Mao Mao", "Los diarios de la boticaria"],
      bg1: "#EBC3C3", bg2: "#B9677E", ink: "#33121F", accent: "#EAF2DC",
      photos: [
        { src: "assets/photos/kusuriya/1.jpg" },
        { src: "assets/photos/kusuriya/2.jpg" },
        { src: "assets/photos/kusuriya/3.jpg", pos: "50% 25%" },
        { src: "assets/photos/kusuriya/4.jpg", pos: "50% 70%" }
      ]
    },
    {
      id: "todoke", title: "Kimi ni Todoke", mark: "君", kanji: "君に届け",
      giant: "TODOKE", tagline: "De mí para ti: lo que se siente, aunque cueste decirlo.",
      chips: ["Anime", "Sawako", "De mí para ti"],
      bg1: "#FFE3EC", bg2: "#F6A5BF", ink: "#4A1A33", accent: "#F4FFE8",
      photos: [
        { src: "assets/photos/todoke/1.jpg" },
        { src: "assets/photos/todoke/2.jpg" },
        { src: "assets/photos/todoke/3.jpg" },
        { src: "assets/photos/todoke/4.jpg", fit: "contain" }
      ]
    },
    {
      id: "ponyo", title: "Ponyo", mark: "🐟", kanji: "崖の上のポニョ",
      giant: "PONYO", tagline: "Ponyo en el acantilado: mar, jamón y magia.",
      chips: ["Studio Ghibli", "Película"],
      bg1: "#FFB9B3", bg2: "#6FB7E8", ink: "#2A1A3D", accent: "#FFF5E1",
      photos: [
        { src: "assets/photos/ponyo/1.jpg", pos: "50% 35%" },
        { src: "assets/photos/ponyo/2.jpg" },
        { src: "assets/photos/ponyo/3.jpg", fit: "contain" },
        { src: "assets/photos/ponyo/4.jpg" }
      ]
    },
    {
      id: "valorant", title: "Valorant", mark: "V", kanji: "VALORANT",
      giant: "VALORANT", tagline: "Dos Killjoy, dos nicknames y torretas por todos lados.",
      chips: ["Killjoy", "møchi#shy", "NEEA#ronea"],
      bg1: "#FF7C9C", bg2: "#1A2634", ink: "#FFF2F5", accent: "#FFE9EF", capInk: "#1A2634",
      photos: [],
      /* una pila de fotos por jugadora; el nickname aparece en el marco */
      players: [
        { name: "møchi#shy", agent: "Killjoy", photos: ["assets/photos/valorant/mochi-1.jpg", "assets/photos/valorant/mochi-2.jpg"] },
        { name: "NEEA#ronea", agent: "Killjoy", photos: ["assets/photos/valorant/neea-1.jpg", "assets/photos/valorant/neea-2.jpg"] }
      ]
    }
  ]
};
