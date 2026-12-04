const ps3Retro = [
  // Convertir ISO de PS2 sin PC
  {
    console: "PS3",
    name: "Convertir ISO de PS2 sin PC",
    image: "img/PS3/convertir-iso-ps2.jpg",

    description:
      "Convierte juegos de PlayStation 2 directamente desde la PS3 sin utilizar ordenador, permitiendo ejecutarlos mediante el emulador PS2 Classics.",

    downloads: [
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/ecZlTRhI#0CfQLINlOFqNL2dfyjTKkA",
      },
      {
        name: "Compatibility",
        url: "https://www.psdevwiki.com/ps3/PS2_Classics_Emulator_Compatibility_List",
      },
    ],

    guide: {
      function:
        "Permite convertir imágenes ISO de PlayStation 2 al formato compatible con PS2 Classics directamente en la consola.",

      compatibility: {
        HEN: "✅ Compatible",
        PS2ISO: "✅ Compatible",
        webMAN: "✅ Recomendado",
        multiMAN: "✅ Requerido",
      },

      requirements: [
        "Consola con HEN",
        "Juego PS2 en formato ISO",
        "multiMAN",
        "webMAN MOD",
        "PS2 Classics Manager",
      ],

      installation: [
        "Instalar PS2 Classics Manager.",
        "Instalar PS2 Classics Launcher.",
        "Instalar licencias exdata necesarias.",
        "Verificar que webMAN MOD esté funcionando.",
      ],

      usage:
        "Permite convertir una ISO de PS2 a BIN.ENC directamente desde la PS3 para su ejecución mediante PS2 Classics.",

      notes:
        "Antes de convertir un juego se recomienda revisar la lista de compatibilidad del emulador PS2 Classics.",

      version: "Actual",
      author: "PS3 Homebrew Community",

      details: [
        {
          title: "Compatibilidad",
          description: "Comprobar antes de comenzar.",
          items: [
            "Revisar lista de compatibilidad PS2 Classics.",
            "Algunos juegos funcionan mejor que otros.",
            "No todos los títulos son compatibles.",
          ],
        },

        {
          title: "Copiar ISO al HDD",
          description: "Transferir el juego a la consola.",
          items: [
            "Abrir multiMAN.",
            "Entrar en PS3 Root.",
            "Copiar la ISO desde el USB.",
            "Moverla a dev_hdd0/PS2ISO.",
          ],
        },

        {
          title: "Convertir la ISO",
          description: "Proceso de cifrado.",
          items: [
            "Abrir PS2 Classics Manager.",
            "Entrar en PS2 GAME LIST.",
            "Seleccionar el juego.",
            "Abrir Extended Menu.",
            "Usar ENCRYPT PS2 ISO/BIN.",
          ],
        },

        {
          title: "Crear Memory Card PS2",
          description: "Preparar guardados.",
          items: [
            "Abrir Herramienta Memory Card.",
            "Crear nueva Memory Card interna.",
            "Seleccionar tipo PS2.",
            "Guardar la configuración.",
          ],
        },

        {
          title: "Mover BIN.ENC",
          description: "Preparar el juego convertido.",
          items: [
            "Abrir multiMAN.",
            "Entrar en dev_hdd0/PS2ISO.",
            "Localizar ISO.BIN.ENC.",
            "Mover el archivo a la carpeta principal.",
            "Renombrarlo si es necesario.",
          ],
        },

        {
          title: "Actualizar webMAN",
          description: "Mostrar el juego convertido.",
          items: [
            "Abrir Configuración de webMAN.",
            "Actualizar juegos y XMB.",
            "Esperar el refresco.",
            "Buscar el juego en PLAYSTATION2.",
          ],
        },

        {
          title: "Ejecutar el juego",
          description: "Inicio desde PS3.",
          items: [
            "Montar el juego desde webMAN.",
            "Abrir PS2 Classics Launcher.",
            "Esperar la carga.",
            "Jugar normalmente.",
          ],
        },

        {
          title: "Aplicaciones necesarias",
          description: "Herramientas utilizadas.",
          items: [
            "multiMAN",
            "webMAN MOD",
            "PS2 Classics Manager",
            "PS2 Classics Launcher",
          ],
        },

        {
          title: "Consejos",
          description: "Buenas prácticas.",
          items: [
            "Usar juegos comprobados.",
            "Crear Memory Card PS2 antes de jugar.",
            "Mantener webMAN actualizado.",
            "Guardar copia de la ISO original.",
          ],
        },
      ],
    },
  },
  // PSP Launcher
  {
    console: "PS3",
    name: "PSP Launcher",
    image: "img/PS3/psp-launcher.jpg",

    description:
      "Permite ejecutar juegos de PSP compatibles en PlayStation 3 utilizando el lanzador PSP Remaster o Cobra PSP Launcher.",

    downloads: [
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/6ZRG2aBa#oVMhGPEKx92fVlLGITqHIA",
      },
    ],

    guide: {
      function:
        "Lanzar juegos de PSP compatibles cargados mediante webMAN MOD.",

      compatibility: {
        HEN: "✅ Compatible",
        CFW: "✅ Compatible",
        PSPISO: "✅ Compatible",
        webMAN: "✅ Requerido",
      },

      requirements: [
        "PlayStation 3 con HEN o CFW",
        "webMAN MOD",
        "Juego PSP compatible",
        "PSP Launcher",
      ],

      installation: [
        "Copiar el PKG al USB.",
        "Abrir Administrador de archivos PKG.",
        "Instalar una de las aplicaciones PSP Launcher.",
        "Verificar que aparezca en el menú Juegos.",
      ],

      usage:
        "Montar el juego PSP desde webMAN MOD y ejecutar PSP Launcher para iniciar el título.",

      notes:
        "La compatibilidad depende del juego. No todos los títulos de PSP funcionan correctamente en PS3.",

      version: "Actual",
      author: "Scene PS3",

      details: [
        {
          title: "Lanzadores compatibles",
          description: "Aplicaciones incluidas en el tutorial.",
          items: ["Cobra USB PSP Launcher v2.0", "PSP Remaster Launcher Fixed"],
        },

        {
          title: "Instalación",
          description: "Preparar la consola.",
          items: [
            "Instalar el PKG.",
            "Revisar el menú Juegos.",
            "Activar HEN si corresponde.",
            "Verificar webMAN MOD.",
          ],
        },

        {
          title: "Carga del juego",
          description: "Preparar el título PSP.",
          items: [
            "Montar el juego mediante webMAN MOD.",
            "Esperar que finalice el montaje.",
            "Abrir PSP Launcher.",
            "Iniciar el juego.",
          ],
        },

        {
          title: "Ubicación recomendada",
          description: "Organización de juegos PSP.",
          items: [
            "PSPISO",
            "Mantener nombres simples.",
            "Evitar caracteres especiales.",
            "Actualizar webMAN después de agregar juegos.",
          ],
        },

        {
          title: "Compatibilidad",
          description: "Aspectos importantes.",
          items: [
            "No todos los juegos funcionan.",
            "Algunos títulos presentan errores.",
            "La compatibilidad varía según el juego.",
            "Se recomienda probar individualmente.",
          ],
        },

        {
          title: "Aplicaciones relacionadas",
          description: "Herramientas recomendadas.",
          items: ["webMAN MOD", "multiMAN", "IRISMAN"],
        },

        {
          title: "Ventajas",
          description: "Funciones principales.",
          items: [
            "Carga de juegos PSP.",
            "Integración con webMAN MOD.",
            "Instalación sencilla.",
            "Compatible con HEN y CFW.",
          ],
        },
      ],
    },
  },
  // RetroArch
  {
    console: "PS3",
    name: "RetroArch Para PS3",
    image: "img/PS3/retroarch.jpg",

    description:
      "Frontend de emulación para PlayStation 3 que permite ejecutar juegos clásicos mediante núcleos (cores) de diferentes sistemas retro.",

    website: "https://github.com/crystalct/RetroArch_PSX_CE",

    downloads: [
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/2cBlyIYQ#h_RD-GCQUUVzBv4tRiKl6w",
      },
      {
        name: "Web Oficial",
        url: "https://retroarch.com/",
      },
      {
        name: "GitHub Releases",
        url: "https://github.com/crystalct/RetroArch_PSX_CE/releases",
      },
    ],

    guide: {
      function:
        "Permite cargar juegos retro de múltiples consolas utilizando núcleos de emulación desde una única interfaz.",

      compatibility: {
        HEN: "✅ Compatible",
        CFW: "✅ Compatible",
        USB: "✅ Compatible",
        FAT32: "✅ Compatible",
      },

      requirements: [
        "PlayStation 3 con HEN o CFW",
        "RetroArch instalado",
        "ROMs compatibles",
        "USB o HDD con las ROMs",
      ],

      installation: [
        "Copiar el PKG al USB.",
        "Instalar desde Administrar archivos PKG.",
        "Abrir RetroArch desde Juegos.",
        "Configurar idioma y opciones iniciales.",
      ],

      usage:
        "Permite cargar núcleos de emulación y ejecutar ROMs desde dispositivos USB o almacenamiento interno.",

      notes:
        "Para obtener la mejor compatibilidad se recomienda utilizar el núcleo adecuado para cada sistema.",

      version: "Actual",
      author: "Libretro Team",

      details: [
        {
          title: "Primer inicio",
          description: "Configuración básica.",
          items: [
            "Abrir RetroArch.",
            "Configurar idioma.",
            "Revisar opciones generales.",
            "Guardar ajustes.",
          ],
        },

        {
          title: "Idioma",
          description: "Cambiar idioma de la interfaz.",
          items: ["Settings", "User", "Language", "Seleccionar idioma deseado"],
        },

        {
          title: "Núcleos",
          description: "Motores de emulación.",
          items: [
            "Descargar núcleos.",
            "Actualizar núcleos.",
            "Instalar núcleos manualmente.",
            "Restaurar núcleos.",
          ],
        },

        {
          title: "Carga de ROMs",
          description: "Método más sencillo.",
          items: [
            "Cargar contenido.",
            "Buscar ROM.",
            "Seleccionar núcleo.",
            "Iniciar juego.",
          ],
        },

        {
          title: "Carpeta recomendada",
          description: "Organización de ROMs.",
          items: [
            "roms/NES",
            "roms/SNES",
            "roms/GBA",
            "roms/PSX",
            "roms/MEGADRIVE",
          ],
        },

        {
          title: "Organización de ROMs",
          description: "Ubicaciones recomendadas.",
          items: [
            "/dev_usb000/roms",
            "USB FAT32",
            "HDD externo",
            "Carpetas por consola",
          ],
        },

        {
          title: "Sistemas compatibles",
          description: "Ejemplos de plataformas.",
          items: [
            "NES",
            "SNES",
            "Game Boy",
            "Game Boy Advance",
            "Mega Drive",
            "Master System",
            "Neo Geo",
            "PlayStation",
          ],
        },

        {
          title: "Controles durante el juego",
          description: "Acceso al menú rápido.",
          items: ["L3 + R3", "Menú rápido", "Cambiar opciones", "Cerrar juego"],
        },

        {
          title: "Versiones disponibles",
          description: "Opciones del tutorial.",
          items: ["RetroArch Oficial", "RetroArch Modificado"],
        },

        {
          title: "Ventajas",
          description: "Características principales.",
          items: [
            "Multisistema.",
            "Actualización de núcleos.",
            "Interfaz unificada.",
            "Guardado rápido.",
            "Compatible con USB.",
          ],
        },

        {
          title: "Consejos",
          description: "Buenas prácticas.",
          items: [
            "Mantener los núcleos actualizados.",
            "Organizar ROMs por carpetas.",
            "Usar núcleos recomendados.",
            "Guardar configuraciones personalizadas.",
          ],
        },
      ],
    },
  },
]