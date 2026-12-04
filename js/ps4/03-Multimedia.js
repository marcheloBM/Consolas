const ps4Multimedia = [
// Plataformas Streaming
{
  console: "PS4",
  name: "Plataformas Streaming",
  image: "img/PS4/plataformas-streaming.jpg",

  description:
    "Colección de aplicaciones multimedia para PlayStation 4 que permiten acceder a servicios de vídeo, series y streaming desde la consola.",

  website: null,

  downloads: [
    {
      name: "Mirror MEGA",
      url: "https://mega.nz/folder/GEgmwZ5J#PXLsE7kwb0H6P7ZUuELWwQ",
    },
  ],

  guide: {
    function:
      "Permite instalar aplicaciones multimedia compatibles para visualizar películas, series y contenido en streaming.",

    compatibility: {
      GoldHEN: "✅ Compatible",
      PS4: "✅ Compatible",
      Streaming: "✅ Compatible",
      Internet: "✅ Requerido",
    },

    requirements: [
      "PlayStation 4 con GoldHEN",
      "Conexión a Internet",
      "USB ExFAT",
    ],

    installation: [
      "Copiar los PKG al USB.",
      "Abrir GoldHEN.",
      "Entrar en Debug Settings.",
      "Abrir Package Installer.",
      "Instalar las aplicaciones deseadas.",
    ],

    usage:
      "Permite utilizar diferentes plataformas multimedia directamente desde la consola.",

    notes:
      "Algunas aplicaciones pueden requerir configuraciones específicas de red para funcionar correctamente. 【1-2835a9】",

    version: "Pack",
    author: "MarcheBMPC",

    details: [
      {
        title: "Aplicaciones Incluidas",
        description:
          "Servicios disponibles.",

        items: [
          "Amazon Prime Video",
          "Netflix",
          "Crunchyroll",
          "Plex",
          "YouTube",
          "Hulu",
        ],
      },

      {
        title: "Instalación",
        description:
          "Proceso de instalación.",

        items: [
          "Seleccionar PKG.",
          "Instalar aplicación.",
          "Esperar finalización.",
          "Abrir desde el menú principal.",
        ],
      },

      {
        title: "Aplicaciones con DNS",
        description:
          "Configuración especial.",

        items: [
          "Hulu",
          "Configuración DNS requerida.",
          "Acceso mediante red configurada.",
        ],
      },

      {
        title: "Aplicaciones Sin DNS",
        description:
          "Instalación estándar.",

        items: [
          "Amazon Prime Video",
          "Netflix",
          "Crunchyroll",
          "Plex",
          "YouTube",
        ],
      },

      {
        title: "Aplicaciones De Plataformas",
        description:
          "Servicios incluidos en el paquete.",

        items: [
          "Amazon Prime Video",
          "Netflix",
          "Crunchyroll",
          "Plex",
          "YouTube",
          "Pluto TV",
          "Hulu",
          "WiiMC",
          "PS4 Media Player",
          "PS4 Player",
        ],
      },

      {
        title: "Multimedia",
        description:
          "Uso principal.",

        items: [
          "Películas.",
          "Series.",
          "Anime.",
          "Vídeos online.",
          "Bibliotecas multimedia.",
        ],
      },

      {
        title: "Ventajas",
        description:
          "Beneficios principales.",

        items: [
          "Todo en un solo paquete.",
          "Fácil instalación.",
          "Compatible con PS4.",
          "Amplia variedad de servicios.",
        ],
      },

      {
        title: "Aplicaciones Relacionadas",
        description:
          "Herramientas multimedia.",

        items: [
          "Plex",
          "YouTube",
          "Homebrew Store",
          "PS4 Xplorer",
        ],
      },
    ],
  },
},
// pPlay
{
  console: "PS4",
  name: "pPlay",
  image: "img/PS4/pplay.jpg",

  description:
    "Reproductor multimedia para PlayStation 4 con soporte para múltiples formatos de vídeo, subtítulos y reproducción mediante streaming HTTP.",

  website: "https://github.com/Cpasjuste/pplay",

  downloads: [
    {
      name: "Mirror MEGA",
      url: "https://mega.nz/folder/TQhCGLiZ#QShhZeCqqXKq_Ot-F49Cxg",
    },
    {
      name: "Github Releases",
      url: "https://github.com/Cpasjuste/pplay/releases",
    },
  ],

  guide: {
    function:
      "Permite reproducir vídeos almacenados localmente o mediante streaming desde una interfaz optimizada para PlayStation 4.",

    compatibility: {
      GoldHEN: "✅ Compatible",
      PS4: "✅ Compatible",
      Video: "✅ Compatible",
      HTTP: "✅ Compatible",
      Subtitulos: "✅ Compatible",
    },

    requirements: [
      "PlayStation 4 con GoldHEN",
      "pPlay",
      "PS4 Xplorer o FTP",
      "USB ExFAT",
    ],

    installation: [
      "Instalar pPlay desde Package Installer.",
      "Copiar la carpeta DATA.",
      "Transferir la carpeta a /data.",
      "Abrir la aplicación.",
    ],

    usage:
      "Permite explorar el almacenamiento de la consola y reproducir vídeos compatibles desde USB, almacenamiento interno o streaming.",

    notes:
      "La carpeta DATA debe copiarse previamente a la ruta /data para garantizar el funcionamiento correcto de la aplicación. 【1-6189fe】",

    version: "Actual",
    author: "Cpasjuste",

    details: [
      {
        title: "Formatos Multimedia",
        description:
          "Compatibilidad de reproducción.",

        items: [
          "Vídeos.",
          "Subtítulos integrados.",
          "Streaming HTTP.",
          "Múltiples formatos compatibles.",
        ],
      },

      {
        title: "Preparación Inicial",
        description:
          "Configuración requerida.",

        items: [
          "Copiar carpeta DATA.",
          "Transferir a /data.",
          "Usar FTP o PS4 Xplorer.",
          "Reiniciar aplicación.",
        ],
      },

      {
        title: "PS4 Xplorer",
        description:
          "Método recomendado.",

        items: [
          "Abrir PS4 Xplorer.",
          "Localizar USB.",
          "Copiar carpeta DATA.",
          "Pegar en /data.",
        ],
      },

      {
        title: "FTP",
        description:
          "Método alternativo.",

        items: [
          "Conectar mediante FTP.",
          "Acceder a /data.",
          "Transferir carpeta DATA.",
          "Verificar contenido.",
        ],
      },

      {
        title: "Explorador Integrado",
        description:
          "Acceso a archivos.",

        items: [
          "Navegar directorios.",
          "Acceder a la raíz.",
          "Seleccionar vídeos.",
          "Reproducir contenido.",
        ],
      },

      {
        title: "Streaming",
        description:
          "Reproducción remota.",

        items: [
          "Servidor HTTP.",
          "Contenido remoto.",
          "Acceso directo.",
          "Visualización en PS4.",
        ],
      },

      {
        title: "Ventajas",
        description:
          "Beneficios principales.",

        items: [
          "Compatible con subtítulos.",
          "Múltiples formatos.",
          "Streaming integrado.",
          "Interfaz sencilla.",
        ],
      },

      {
        title: "Aplicaciones Relacionadas",
        description:
          "Herramientas multimedia.",

        items: [
          "Plataformas Streaming",
          "Plex",
          "YouTube",
          "PS4 Xplorer",
          "ezRemote Client",
        ],
      },
    ],
  },
},
// Media Player
{
  console: "PS4",
  name: "Media Player",
  image: "img/PS4/media-player.jpg",

  description:
    "Reproductor multimedia para PlayStation 4 que permite reproducir vídeos, música e imágenes desde dispositivos USB compatibles.",

  website: "https://pkg-zone.com/details/CUSA02012",

  downloads: [
    {
      name: "Mirror MEGA",
      url: "https://mega.nz/folder/yFhQiCaK#RunmCNZTDaQ2mpU7JLTHlQ",
    },
  ],

  guide: {
    function:
      "Permite reproducir contenido multimedia directamente desde la consola utilizando almacenamiento externo.",

    compatibility: {
      GoldHEN: "✅ Compatible",
      PS4: "✅ Compatible",
      USB: "✅ Compatible",
      Video: "✅ Compatible",
      Musica: "✅ Compatible",
      Imagenes: "✅ Compatible",
    },

    requirements: [
      "PlayStation 4 con GoldHEN",
      "USB ExFAT",
      "Media Player",
    ],

    installation: [
      "Copiar el PKG al USB.",
      "Abrir GoldHEN.",
      "Entrar en Debug Settings.",
      "Abrir Package Installer.",
      "Instalar Media Player.",
    ],

    usage:
      "Permite explorar dispositivos USB y reproducir archivos multimedia compatibles desde la consola.",

    notes:
      "Ideal para visualizar vídeos, escuchar música o ver fotografías sin necesidad de aplicaciones externas. 【1-e8e4ae】",

    version: "Actual",
    author: "Sony",

    details: [
      {
        title: "Contenido Multimedia",
        description:
          "Archivos compatibles.",

        items: [
          "Vídeos.",
          "Música.",
          "Fotografías.",
          "Contenido multimedia local.",
        ],
      },

      {
        title: "Almacenamiento USB",
        description:
          "Soporte externo.",

        items: [
          "USB ExFAT.",
          "Exploración automática.",
          "Acceso rápido.",
          "Detección sencilla.",
        ],
      },

      {
        title: "Biblioteca Multimedia",
        description:
          "Acceso al contenido.",

        items: [
          "Organización de archivos.",
          "Navegación intuitiva.",
          "Selección sencilla.",
          "Reproducción rápida.",
        ],
      },

      {
        title: "Vídeos",
        description:
          "Reproducción de películas y clips.",

        items: [
          "Contenido local.",
          "Reproducción directa.",
          "Control desde el mando.",
          "Visualización a pantalla completa.",
        ],
      },

      {
        title: "Música",
        description:
          "Biblioteca sonora.",

        items: [
          "Canciones.",
          "Álbumes.",
          "Listas de reproducción.",
          "Reproducción continua.",
        ],
      },

      {
        title: "Ventajas",
        description:
          "Beneficios principales.",

        items: [
          "Aplicación ligera.",
          "Interfaz sencilla.",
          "Compatible con USB.",
          "Uso inmediato.",
        ],
      },

      {
        title: "Aplicaciones Relacionadas",
        description:
          "Herramientas multimedia.",

        items: [
          "pPlay",
          "Plataformas Streaming",
          "Plex",
          "YouTube",
          "PS4 Xplorer",
        ],
      },
    ],
  },
},
// PS4 Player
{
  console: "PS4",
  name: "PS4 Player",
  image: "img/PS4/ps4-player.jpg",

  description:
    "Reproductor multimedia para PlayStation 4 desarrollado por @Lapy, diseñado para reproducir contenido de vídeo y multimedia directamente desde la consola.",

  website: "https://github.com/Cpasjuste/pplay",

  downloads: [
    {
      name: "Mirror MEGA",
      url: "https://mega.nz/folder/LIIThBrD#XUkiajJUrtafEVK7br3iQQ",
    },
    {
      name: "Github Releases",
      url: "https://github.com/Cpasjuste/pplay/releases",
    },
  ],

  guide: {
    function:
      "Permite reproducir contenido multimedia desde dispositivos USB y almacenamiento compatible en PlayStation 4.",

    compatibility: {
      GoldHEN: "✅ Compatible",
      PS4: "✅ Compatible",
      USB: "✅ Compatible",
      Multimedia: "✅ Compatible",
    },

    requirements: [
      "PlayStation 4 con GoldHEN",
      "PS4 Player",
      "USB ExFAT",
    ],

    installation: [
      "Copiar el PKG al USB.",
      "Abrir GoldHEN.",
      "Entrar en Debug Settings.",
      "Abrir Package Installer.",
      "Instalar PS4 Player.",
    ],

    usage:
      "Permite explorar y reproducir contenido multimedia desde la propia consola.",

    notes:
      "Diseñado para ofrecer una alternativa sencilla para la reproducción de contenido multimedia en PS4. 【1-bc8aff】",

    version: "Actual",
    author: "@Lapy",

    details: [
      {
        title: "Multimedia",
        description:
          "Funciones principales.",

        items: [
          "Reproducción de vídeo.",
          "Exploración multimedia.",
          "Acceso desde PS4.",
          "Interfaz sencilla.",
        ],
      },

      {
        title: "Almacenamiento USB",
        description:
          "Contenido externo.",

        items: [
          "USB ExFAT.",
          "Detección automática.",
          "Acceso rápido.",
          "Reproducción directa.",
        ],
      },

      {
        title: "Biblioteca",
        description:
          "Gestión de archivos.",

        items: [
          "Archivos multimedia.",
          "Exploración de carpetas.",
          "Selección sencilla.",
          "Navegación rápida.",
        ],
      },

      {
        title: "Reproducción",
        description:
          "Uso principal.",

        items: [
          "Vídeos.",
          "Contenido multimedia.",
          "Visualización en pantalla completa.",
          "Control mediante DualShock 4.",
        ],
      },

      {
        title: "Interfaz",
        description:
          "Experiencia de usuario.",

        items: [
          "Diseño ligero.",
          "Navegación intuitiva.",
          "Acceso rápido.",
          "Fácil utilización.",
        ],
      },

      {
        title: "Ventajas",
        description:
          "Beneficios principales.",

        items: [
          "Ligero.",
          "Fácil de usar.",
          "Compatible con GoldHEN.",
          "Compatible con USB ExFAT.",
        ],
      },

      {
        title: "Aplicaciones Relacionadas",
        description:
          "Herramientas multimedia.",

        items: [
          "Media Player",
          "pPlay",
          "Plataformas Streaming",
          "Plex",
          "PS4 Xplorer",
        ],
      },
    ],
  },
},
// Pluto TV
{
  console: "PS4",
  name: "Pluto TV",
  image: "img/PS4/pluto-tv.jpg",

  description:
    "Aplicación multimedia para PlayStation 4 que permite acceder a canales de televisión en directo y contenido gratuito mediante Internet.",

  website: "https://pkg-zone.com/details/CUSA04688",

  downloads: [
    {
      name: "Mirror MEGA",
      url: "https://mega.nz/folder/CNRyQAAD#ot_Yd97EgbmtRnd6blHAWA",
    },
  ],

  guide: {
    function:
      "Permite visualizar canales de televisión y contenido multimedia gratuito directamente desde la consola.",

    compatibility: {
      GoldHEN: "✅ Compatible",
      PS4: "✅ Compatible",
      Streaming: "✅ Compatible",
      Internet: "✅ Requerido",
    },

    requirements: [
      "PlayStation 4 con GoldHEN",
      "Conexión a Internet",
      "Pluto TV",
    ],

    installation: [
      "Copiar el PKG al USB.",
      "Abrir GoldHEN.",
      "Entrar en Debug Settings.",
      "Abrir Package Installer.",
      "Instalar Pluto TV.",
    ],

    usage:
      "Permite acceder a canales en directo y contenido bajo demanda desde una interfaz optimizada para PS4.",

    notes:
      "Se requiere conexión a Internet para acceder al catálogo y canales disponibles. 【1-f2942c】",

    version: "Actual",
    author: "Pluto TV",

    details: [
      {
        title: "Televisión en Directo",
        description:
          "Canales disponibles.",

        items: [
          "Canales en vivo.",
          "Programación continua.",
          "Contenido gratuito.",
          "Acceso rápido.",
        ],
      },

      {
        title: "Contenido Bajo Demanda",
        description:
          "Visualización flexible.",

        items: [
          "Series.",
          "Películas.",
          "Programas.",
          "Contenido variado.",
        ],
      },

      {
        title: "Primer Inicio",
        description:
          "Configuración básica.",

        items: [
          "Abrir Pluto TV.",
          "Conectar a Internet.",
          "Explorar categorías.",
          "Seleccionar contenido.",
        ],
      },

      {
        title: "Canales",
        description:
          "Contenido disponible.",

        items: [
          "Noticias.",
          "Entretenimiento.",
          "Deportes.",
          "Películas.",
        ],
      },

      {
        title: "Interfaz",
        description:
          "Navegación sencilla.",

        items: [
          "Guía de canales.",
          "Exploración rápida.",
          "Acceso inmediato.",
          "Diseño intuitivo.",
        ],
      },

      {
        title: "Ventajas",
        description:
          "Beneficios principales.",

        items: [
          "Contenido gratuito.",
          "Canales en directo.",
          "Instalación sencilla.",
          "Compatible con PS4.",
        ],
      },

      {
        title: "Aplicaciones Relacionadas",
        description:
          "Herramientas multimedia.",

        items: [
          "Plataformas Streaming",
          "Media Player",
          "pPlay",
          "PS4 Player",
          "Plex",
        ],
      },
    ],
  },
},
];