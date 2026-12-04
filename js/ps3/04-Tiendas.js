const ps3Tiendas = [
  // Flash Player Store PS3
  {
    console: "PS3",
    name: "Flash Player Store PS3",
    image: "img/PS3/flash-player-store.jpg",

    description:
      "Pequeña colección de juegos Flash para PlayStation 3 accesibles desde una interfaz integrada.",

    website: "https://github.com/DropSonic0/Flash-Player-PS3-Store",

    downloads: [
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/DcAHCA4R#tvzwlRR1Y2USOddtNh-Obg",
      },
      {
        name: "GitHub Releases",
        url: "https://github.com/DropSonic0/Flash-Player-PS3-Store/releases",
      },
    ],

    guide: {
      function:
        "Permite acceder y ejecutar juegos Flash desde una interfaz preparada para PlayStation 3.",

      compatibility: {
        HEN: "✅ Compatible",
        CFW: "✅ Compatible",
        Internet: "✅ Recomendado",
      },

      requirements: [
        "PlayStation 3",
        "Flash Player Store PS3",
        "Navegador de PS3",
      ],

      installation: [
        "Copiar el PKG al USB.",
        "Abrir Administrador de archivos PKG.",
        "Instalar FGP3.",
        "Ejecutar la aplicación desde Juegos.",
      ],

      usage:
        "Abrir FGP3, acceder a la sección FLASH y seleccionar el juego deseado.",

      notes:
        "Los juegos se ejecutan utilizando el navegador integrado de PlayStation 3.",

      version: "Actual",
      author: "Comunidad PS3",

      details: [
        {
          title: "Instalación",
          description: "Preparación inicial.",
          items: [
            "Copiar el PKG al USB.",
            "Instalar desde Directorio estándar.",
            "Abrir FGP3.",
            "Acceder a FLASH.",
          ],
        },

        {
          title: "Catálogo de juegos",
          description: "Contenido disponible.",
          items: [
            "Juegos Flash clásicos.",
            "Selección integrada.",
            "Acceso desde una única interfaz.",
          ],
        },

        {
          title: "Carga de juegos",
          description: "Inicio de los títulos.",
          items: [
            "Seleccionar juego.",
            "Abrir desde el catálogo.",
            "Cargar en el navegador.",
            "Comenzar a jugar.",
          ],
        },

        {
          title: "Navegador PS3",
          description: "Método de ejecución.",
          items: [
            "Uso del navegador integrado.",
            "Sin aplicaciones adicionales.",
            "Interfaz sencilla.",
          ],
        },

        {
          title: "Ventajas",
          description: "Características principales.",
          items: [
            "Instalación rápida.",
            "Colección de juegos Flash.",
            "Fácil utilización.",
            "Compatible con PS3.",
          ],
        },

        {
          title: "Importante",
          description: "Aspectos a considerar.",
          items: [
            "La compatibilidad depende de cada juego.",
            "Algunos títulos pueden cargar más lento.",
            "La experiencia puede variar según el navegador de PS3.",
          ],
        },
      ],
    },
  },
  // PKGi
  {
    console: "PS3",
    name: "PKGi",
    image: "img/PS3/pkgi.jpg",

    description:
      "Gestor de descargas para PlayStation 3 que permite descargar e instalar contenido directamente desde la consola.",

    website: "https://github.com/bucanero/pkgi-ps3",

    downloads: [
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/rY5UnLoS#NomGm3D8AjZ6gx_NKls8OA",
      },
      {
        name: "GitHub Releases",
        url: "https://github.com/bucanero/pkgi-ps3/releases",
      },
    ],

    guide: {
      function:
        "Permite consultar una base de datos de contenido y descargar paquetes directamente desde la PlayStation 3.",

      compatibility: {
        HEN: "✅ Compatible",
        CFW: "✅ Compatible",
        Internet: "✅ Requerido",
      },

      requirements: [
        "PlayStation 3 con HEN o CFW",
        "Conexión a Internet",
        "PKGi",
        "Base de datos configurada",
      ],

      installation: [
        "Copiar PKGi.pkg al USB.",
        "Instalar desde Administrador de archivos PKG.",
        "Instalar Auto_DB_PKGi.pkg.",
        "Ejecutar PKGi desde el menú Red.",
      ],

      usage:
        "Permite navegar por la base de datos, buscar contenido y descargarlo directamente a la consola.",

      notes:
        "Para obtener los mejores resultados conviene mantener la base de datos actualizada mediante Auto_DB_PKGi.",

      version: "Actual",
      author: "bucanero",

      details: [
        {
          title: "Primer inicio",
          description: "Configuración básica.",
          items: [
            "Abrir PKGi.",
            "Esperar la carga de la base de datos.",
            "Verificar conexión a Internet.",
          ],
        },

        {
          title: "Biblioteca",
          description: "Contenido disponible.",
          items: ["Juegos.", "DLC.", "Temas.", "Avatares.", "Demos."],
        },

        {
          title: "Filtros",
          description: "Opciones de búsqueda.",
          items: [
            "Filtrar por categoría.",
            "Filtrar por región.",
            "Ordenar por nombre.",
            "Ordenar por tamaño.",
          ],
        },

        {
          title: "Regiones",
          description: "Filtrado por origen.",
          items: ["Europa.", "USA.", "Japón.", "Asia."],
        },

        {
          title: "Información rápida",
          description: "Datos básicos del contenido.",
          items: [
            "CUADRADO para ver detalles.",
            "Título.",
            "Tamaño.",
            "Información disponible.",
          ],
        },

        {
          title: "Juegos instalados",
          description: "Identificación rápida dentro de PKGi.",
          items: [
            "Los títulos con punto blanco ya están instalados en la consola.",
            "Permite evitar descargas duplicadas.",
          ],
        },

        {
          title: "Opciones",
          description: "Menú de configuración.",
          items: [
            "TRIÁNGULO para abrir opciones.",
            "Actualizar aplicación.",
            "Cambiar método de descarga.",
            "Configurar interfaz.",
          ],
        },

        {
          title: "Métodos de descarga",
          description: "Modos disponibles.",
          items: ["Direct DL.", "Back. DL.", "Gestor de descargas integrado."],
        },

        {
          title: "Direct DL",
          description: "Descarga e instalación directa.",
          items: [
            "Descarga automática.",
            "Instalación automática.",
            "Menos intervención del usuario.",
          ],
        },

        {
          title: "Back. DL",
          description: "Descarga mediante cola.",
          items: [
            "Descarga el paquete.",
            "Utiliza Download Manager.",
            "Instalación posterior.",
          ],
        },

        {
          title: "Instalar descargas",
          description: "Ubicación del contenido descargado.",
          items: [
            "Administrar archivos PKG.",
            "Contenido de PlayStation Network.",
            "Instalar individualmente.",
            "Eliminar paquetes descargados.",
          ],
        },

        {
          title: "Licencias",
          description: "Información mostrada en el catálogo.",
          items: [
            "RAP not Required.",
            "Contenido sin licencia adicional.",
            "Información mostrada antes de descargar.",
          ],
        },

        {
          title: "Actualizar Base de Datos",
          description: "Mantener los listados actualizados.",
          items: [
            "Instalar Auto_DB_PKGi.pkg.",
            "Actualizar información.",
            "Mejorar compatibilidad.",
            "Mantener el catálogo actualizado.",
          ],
        },

        {
          title: "Controles",
          description: "Accesos rápidos.",
          items: ["✕ Descargar.", "□ Información.", "△ Opciones.", "○ Salir."],
        },
      ],
    },
  },
  // VIDEOSTORE
  {
    console: "PS3",
    name: "VIDEOSTORE",
    image: "img/PS3/videostore.jpg",

    description:
      "Tienda para PlayStation 3 que permite acceder a juegos, aplicaciones, contenido retro y utilidades directamente desde la consola.",

    website: "https://github.com/Videogamesscz/videostore",

    downloads: [
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/fQYwWQ5S#7J14xtM1HNFcVH_TpsPsZw",
      },
      {
        name: "GitHub Releases",
        url: "https://github.com/Videogamesscz/videostore/releases",
      },
    ],

    guide: {
      function:
        "Permite navegar y acceder a diferentes categorías de contenido desde una única aplicación instalada en la PS3.",

      compatibility: {
        HEN: "✅ Compatible",
        CFW: "✅ Compatible",
        Internet: "✅ Requerido",
      },

      requirements: [
        "PlayStation 3",
        "Conexión a Internet",
        "VIDEOSTORE",
        "HEN activo (si corresponde)",
      ],

      installation: [
        "Copiar VIDEOSTORE.pkg al USB.",
        "Instalar desde Administrador de archivos PKG.",
        "Instalar FIX HEN si la versión lo requiere.",
        "Reiniciar la consola.",
      ],

      usage:
        "Abrir VIDEOSTORE desde el menú Juegos y navegar por las distintas categorías disponibles.",

      notes:
        "Es necesario activar HEN antes de utilizar la aplicación en sistemas compatibles.",

      version: "2.x",
      author: "Videogamesscz",

      details: [
        {
          title: "Instalación",
          description: "Preparar la aplicación.",
          items: [
            "Instalar VIDEOSTORE.",
            "Instalar FIX HEN.",
            "Reiniciar la consola.",
            "Activar HEN.",
          ],
        },

        {
          title: "Catálogo disponible",
          description: "Contenido accesible.",
          items: [
            "PlayStation 1",
            "PlayStation 2",
            "PlayStation 3",
            "PSP",
            "Retro",
            "Homebrew",
          ],
        },

        {
          title: "Aplicaciones",
          description: "Herramientas adicionales.",
          items: [
            "Homebrew PS3.",
            "Utilidades.",
            "Herramientas del sistema.",
            "Aplicaciones multimedia.",
          ],
        },

        {
          title: "Contenido retro",
          description: "Juegos clásicos.",
          items: [
            "Sistemas retro compatibles.",
            "Selección organizada.",
            "Acceso desde la aplicación.",
          ],
        },

        {
          title: "Uso diario",
          description: "Funcionamiento básico.",
          items: [
            "Abrir VIDEOSTORE.",
            "Seleccionar categoría.",
            "Explorar contenido.",
            "Elegir elemento disponible.",
          ],
        },

        {
          title: "Compatibilidad",
          description: "Modelos soportados.",
          items: [
            "PS3 FAT",
            "PS3 Slim",
            "PS3 Super Slim",
            "Compatible con HEN",
          ],
        },

        {
          title: "Ventajas",
          description: "Puntos fuertes.",
          items: [
            "Interfaz sencilla.",
            "Contenido organizado.",
            "Varias categorías disponibles.",
            "Instalación rápida.",
            "Compatible con HEN.",
          ],
        },

        {
          title: "Aplicaciones relacionadas",
          description: "Complementos recomendados.",
          items: [
            "PKGi",
            "webMAN MOD",
            "Apollo Save Tool",
            "RetroArch",
            "Movian",
          ],
        },
      ],
    },
  },
  // WebStore Comunidad (Obsoleto)
  {
    console: "PS3",
    name: "⚠️ WebStore Comunidad (Obsoleto)",
    image: "img/PS3/webstore-comunidad.jpg",

    description:
      "Tienda clásica para PlayStation 3 que permitía acceder a juegos, aplicaciones y contenido retro. Actualmente el proyecto ya no dispone de soporte oficial.",

    downloads: [
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/fJpg3ZSa#AZJ9cB3HFzhRd9Np__rCrQ",
      },
    ],

    guide: {
      function:
        "Permitía acceder a diferentes categorías de contenido directamente desde la consola.",

      compatibility: {
        HEN: "✅ Compatible",
        Internet: "✅ Requerido",
        Estado: "⚠️ Obsoleto",
      },

      requirements: [
        "PlayStation 3",
        "HEN activo",
        "Conexión a Internet",
        "WebStore Comunidad",
      ],

      installation: [
        "Copiar WebStore Comunidad.pkg al USB.",
        "Instalar desde Administrador de archivos PKG.",
        "Instalar el FIX HEN correspondiente.",
        "Reiniciar la consola.",
      ],

      usage:
        "Abrir la aplicación desde el menú Juegos y navegar por las categorías disponibles.",

      notes:
        "El proyecto ya no dispone de soporte activo, por lo que algunas funciones o enlaces pueden dejar de funcionar.",

      version: "Legacy",
      author: "Comunidad PS3",

      details: [
        {
          title: "Estado actual",
          description: "Situación del proyecto.",
          items: [
            "Proyecto sin soporte.",
            "Funcionamiento variable.",
            "Algunas funciones pueden no estar disponibles.",
            "Uso principalmente histórico.",
          ],
        },

        {
          title: "Instalación",
          description: "Proceso básico.",
          items: [
            "Instalar WebStore Comunidad.",
            "Instalar FIX HEN.",
            "Reiniciar la consola.",
            "Activar HEN.",
          ],
        },

        {
          title: "Contenido disponible",
          description: "Categorías incluidas.",
          items: [
            "PlayStation 1",
            "PlayStation 2",
            "PlayStation 3",
            "PSP",
            "Retro",
            "Homebrew",
          ],
        },

        {
          title: "Aplicaciones",
          description: "Herramientas y utilidades.",
          items: [
            "Homebrew.",
            "Aplicaciones multimedia.",
            "Herramientas PS3.",
            "Utilidades del sistema.",
          ],
        },

        {
          title: "Uso",
          description: "Funcionamiento general.",
          items: [
            "Abrir la aplicación.",
            "Entrar en una categoría.",
            "Explorar contenido.",
            "Seleccionar el elemento deseado.",
          ],
        },

        {
          title: "Alternativas actuales",
          description: "Opciones recomendadas actualmente.",
          items: ["PKGi", "VIDEOSTORE", "webMAN MOD", "RetroArch"],
        },

        {
          title: "Compatibilidad",
          description: "Consolas compatibles.",
          items: [
            "PS3 FAT",
            "PS3 Slim",
            "PS3 Super Slim",
            "Compatible con HEN.",
          ],
        },

        {
          title: "Advertencia",
          description: "Información importante.",
          items: [
            "No tiene mantenimiento activo.",
            "Algunos enlaces pueden estar caídos.",
            "El contenido disponible puede variar.",
            "Se recomienda utilizar alternativas modernas cuando sea posible.",
          ],
        },
      ],
    },
  },
// PS3 WIKISTORE
{
  console: "PS3",
  name: "PS3 WIKISTORE",
  image: "img/PS3/wikistore.jpg",

  description:
    "Tienda para PlayStation 3 que permite descargar juegos de PS1, PS2, PSP, PS3, contenido PSN, homebrew y aplicaciones directamente desde la consola.",

  website: "https://github.com/TheWizWikii/WIKISTORE-PSN-EDITION",

  downloads: [
    {
      name: "Mirror MEGA",
      url: "TU_LINK_MEGA",
    },
    {
      name: "Github Releases",
      url: "https://github.com/TheWizWikii/WIKISTORE-PSN-EDITION",
    },
  ],

  guide: {
    function:
      "Permite descargar juegos, aplicaciones, homebrew y contenido retro directamente desde la consola PS3.",

    compatibility: {
      HEN: "✅ Compatible",
      CFW: "✅ Compatible",
      Internet: "✅ Requerido",
    },

    requirements: [
      "PlayStation 3",
      "HEN o CFW",
      "Conexión a Internet",
      "PS3 WIKISTORE",
    ],

    installation: [
      "Copiar el archivo PKG a un USB en formato FAT32.",
      "Instalar el PKG desde 'Administrar archivos PKG'.",
      "Instalar cualquier FIX incluido en el paquete si es requerido.",
      "Reiniciar la consola.",
      "Activar HEN si corresponde.",
    ],

    usage:
      "Abrir PS3 WIKISTORE desde el menú Juegos y navegar por las distintas categorías para descargar contenido directamente desde la consola.",

    notes:
      "Algunas funciones y contenidos disponibles pueden variar según la versión del proyecto y la disponibilidad de los servidores.",

    author: "TheWizWikii",

    details: [
      {
        title: "Contenido disponible",
        description: "Biblioteca principal de la aplicación.",
        items: [
          "Juegos de PlayStation 1",
          "Juegos de PlayStation 2",
          "Juegos de PSP",
          "Juegos de PlayStation 3",
          "Contenido PSN",
          "Homebrew",
          "Aplicaciones",
          "Contenido retro",
        ],
      },

      {
        title: "Instalación",
        description: "Proceso básico.",
        items: [
          "Copiar PKG al USB.",
          "Instalar desde Administrador de archivos PKG.",
          "Instalar FIX si es necesario.",
          "Reiniciar la consola.",
        ],
      },

      {
        title: "Uso",
        description: "Funcionamiento general.",
        items: [
          "Activar HEN si corresponde.",
          "Abrir PS3 WIKISTORE.",
          "Explorar categorías.",
          "Descargar contenido directamente.",
        ],
      },

      {
        title: "Categorías",
        description: "Secciones disponibles dentro de la aplicación.",
        items: [
          "PS1",
          "PS2",
          "PSP",
          "PS3",
          "PSN",
          "Retro",
          "Homebrew",
          "Aplicaciones",
        ],
      },

      {
        title: "Ventajas",
        description: "Características principales.",
        items: [
          "Descarga directa desde la consola.",
          "Interfaz sencilla.",
          "Amplio catálogo de contenido.",
          "Compatible con HEN y CFW.",
        ],
      },

      {
        title: "Compatibilidad",
        description: "Modelos compatibles.",
        items: [
          "PS3 FAT",
          "PS3 Slim",
          "PS3 Super Slim",
          "Compatible con HEN",
          "Compatible con CFW",
        ],
      },

      {
        title: "Requisitos",
        description: "Elementos necesarios.",
        items: [
          "Conexión a Internet.",
          "HEN o CFW.",
          "Espacio libre en disco.",
          "PKG de instalación.",
        ],
      },

      {
        title: "Notas",
        description: "Información adicional.",
        items: [
          "Puede requerir reiniciar la consola tras la instalación.",
          "La velocidad de descarga depende de la conexión.",
          "El contenido disponible puede actualizarse.",
          "Algunas categorías pueden cambiar con futuras versiones.",
        ],
      },
    ],
  },
},
  // ZukoStore
  {
    console: "PS3",
    name: "ZukoStore",
    image: "img/PS3/zukostore.jpg",

    description:
      "Tienda todo en uno para PlayStation 3 que permite acceder a juegos, aplicaciones, utilidades y contenido adicional directamente desde la consola.",

    website: "https://thezukostore.com/",

    downloads: [
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/zQogUaQS#li4NYPdF56k84wXMBOcJiQ",
      },
    ],

    guide: {
      function:
        "Permite navegar por distintas categorías de contenido y acceder a recursos para PlayStation 3 desde una interfaz integrada.",

      compatibility: {
        HEN: "✅ Compatible",
        Internet: "✅ Requerido",
      },

      requirements: [
        "PlayStation 3",
        "Conexión a Internet",
        "ZukoStore instalado",
        "HEN activo",
      ],

      installation: [
        "Copiar ZukoStore.pkg al USB.",
        "Abrir Administrador de archivos PKG.",
        "Instalar la aplicación.",
        "Reiniciar la consola si es necesario.",
        "Activar HEN.",
      ],

      usage:
        "Abrir ZukoStore desde el menú Juegos y navegar por las categorías disponibles.",

      notes:
        "El contenido disponible puede variar según la versión de la tienda y las actualizaciones recibidas.",

      version: "Actual",
      author: "ZukoStore Team",

      details: [
        {
          title: "Primer inicio",
          description: "Configuración básica.",
          items: [
            "Abrir ZukoStore.",
            "Esperar la carga inicial.",
            "Verificar conexión a Internet.",
            "Actualizar si existe una nueva versión.",
          ],
        },

        {
          title: "Juegos",
          description: "Contenido principal.",
          items: ["PlayStation 1", "PlayStation 2", "PlayStation 3", "PSP"],
        },

        {
          title: "Homebrew",
          description: "Aplicaciones disponibles.",
          items: [
            "Herramientas del sistema.",
            "Multimedia.",
            "Gestores de archivos.",
            "Emuladores.",
          ],
        },

        {
          title: "Utilidades",
          description: "Funciones adicionales.",
          items: [
            "Aplicaciones para HEN.",
            "Herramientas de mantenimiento.",
            "Personalización del sistema.",
            "Recursos para usuarios avanzados.",
          ],
        },

        {
          title: "Navegación",
          description: "Uso de la interfaz.",
          items: [
            "Moverse por categorías.",
            "Abrir detalles del contenido.",
            "Consultar información disponible.",
            "Acceder rápidamente a recursos.",
          ],
        },

        {
          title: "Compatibilidad",
          description: "Sistemas compatibles.",
          items: [
            "PS3 FAT",
            "PS3 Slim",
            "PS3 Super Slim",
            "Compatible con HEN",
          ],
        },

        {
          title: "Ventajas",
          description: "Características destacadas.",
          items: [
            "Interfaz sencilla.",
            "Contenido organizado.",
            "Acceso rápido.",
            "Instalación simple.",
            "Compatible con PlayStation 3.",
          ],
        },

        {
          title: "Aplicaciones relacionadas",
          description: "Complementos recomendados.",
          items: ["webMAN MOD", "PKGi", "VIDEOSTORE", "WIKISTORE", "RetroArch"],
        },

        {
          title: "Recomendaciones",
          description: "Buenas prácticas.",
          items: [
            "Mantener espacio libre en el HDD.",
            "Usar una conexión estable.",
            "Mantener HEN actualizado.",
            "Revisar actualizaciones de la tienda.",
          ],
        },
      ],
    },
  },
]