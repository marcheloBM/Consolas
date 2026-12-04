const pspHelp = [
// ALL psp
{
    console: "PSP",

    name: "Todo para PSP",

    image: "img/PSP/TodoPSP.jpg",

    description:
        "Catálogo web de recursos para PSP: homebrew, aplicaciones, emuladores, demos y otros contenidos archivados.",

    guide: {

        function:
            "Permite explorar una colección de recursos PSP alojada en Internet Archive; no es una aplicación que se instale en la consola.",

        compatibility: {
            PSP: "Se consulta desde un navegador web en PC, teléfono o PSP; la descarga y compatibilidad de cada recurso dependen de su contenido."
        },

        requirements: [
            "Conexión a Internet y navegador web.",
            "Para transferir archivos a la PSP: PC o notebook y cable USB, o lector de Memory Stick."
        ],

        installation: [
            "Abre el enlace de Internet Archive desde un navegador.",
            "Explora las categorías y revisa la descripción y los archivos disponibles para cada elemento.",
            "Si descargas homebrew compatible, sigue las instrucciones incluidas y copia sus archivos a la Memory Stick."
        ],

        usage:
            "Utiliza la página como índice para consultar recursos PSP. No todos los elementos son compatibles con todos los modelos o firmwares, y algunos requieren Custom Firmware.",

        notes:
            "Esta colección reúne recursos disponibles hasta 2023; es un archivo de terceros, no un catálogo oficial ni necesariamente actualizado. Descarga únicamente homebrew y contenido que tengas derecho a utilizar; evita copias no autorizadas de juegos comerciales.",

        details: [
            {
                title: "Categorías incluidas",

                description:
                    "La página reúne distintos tipos de recursos para PSP.",

                items: [
                    "Homebrew y aplicaciones.",
                    "Emuladores y demos.",
                    "Otros contenidos archivados; la disponibilidad puede cambiar."
                ]
            },
            {
                title: "Compatibilidad",

                description:
                    "Los archivos del catálogo no comparten necesariamente los mismos requisitos.",

                items: [
                    "Comprueba el modelo de PSP, firmware y requisitos de cada elemento antes de instalarlo.",
                    "No ejecutes archivos desconocidos ni reemplaces archivos del sistema sin una guía específica."
                ]
            }
        ]
    },

    website: null,

    downloads: [
        {
            name: "Catálogo en Internet Archive",
            url: "https://archive.org/details/psp-homebrew-library"
        }
    ]
},
// PSP Modo Seguro
{
  console: "PSP",
  name: "PSP Modo Seguro",

  image: "img/PSP/psp-modo-seguro.jpg",

  description:
    "Guía completa del Recovery Menu y PRO VSH Menu de PSP con Custom Firmware.",

  website: null,

  downloads: [],

  guide: {
    function:
      "Permite acceder al Recovery Menu para administrar funciones avanzadas, plugins, velocidad del sistema y recuperación de errores.",

    compatibility: {
      PSP: "✅ Compatible",
      PROCFW: "✅ Compatible",
      Recovery: "✅ Compatible",
      Plugins: "✅ Compatible",
    },

    requirements: [
      "PSP con Custom Firmware",
      "Botón R funcional",
      "Memory Stick",
    ],

    installation: [
      "Apagar completamente la PSP.",
      "Mantener presionado R.",
      "Encender la consola.",
      "Esperar la aparición del Recovery Menu.",
    ],

    usage:
      "Permite modificar opciones avanzadas del sistema, gestionar plugins y solucionar problemas del firmware.",

    notes:
      "Incluye documentación del Recovery Menu y del PRO VSH Menu utilizados por Custom Firmware PRO. 【1-c0235f】",

    version: "Tutorial",
    author: "MarcheBMPC",

    details: [
      {
        title: "Recovery Menu",
        description: "Menú principal.",

        items: [
          "Toggle USB",
          "Run EBOOT.PBP",
          "Configuration",
          "Advanced",
        ],
      },

      {
        title: "Sistema ISO",
        description: "Carga de juegos.",

        items: [
          "Inferno",
          "Sony NP9660",
          "M33 Driver",
          "ISO Mode",
        ],
      },

      {
        title: "Plugins",
        description: "Gestión avanzada.",

        items: [
          "XMB Plugins",
          "Game Plugins",
          "Pops Plugins",
          "Administración",
        ],
      },

      {
        title: "CPU y Rendimiento",
        description: "Optimización.",

        items: [
          "CPU Clock XMB",
          "CPU Clock Game",
          "Velocidad BUS",
          "Rendimiento",
        ],
      },

      {
        title: "USB Avanzado",
        description: "Acceso interno.",

        items: [
          "Memory Stick",
          "Flash0",
          "Flash1",
          "Flash2",
        ],
      },

      {
        title: "Registry Hacks",
        description: "Modificaciones adicionales.",

        items: [
          "Activar WMA",
          "Activar Flash",
          "Swap O/X",
          "Delete Hibernation",
        ],
      },

      {
        title: "Recuperación",
        description: "Mantenimiento.",

        items: [
          "Reset VSH",
          "Reset Device",
          "Suspend Device",
          "Shutdown Device",
        ],
      },

      {
        title: "Ventajas",
        description: "Beneficios principales.",

        items: [
          "Configuración avanzada.",
          "Gestión de plugins.",
          "Control del rendimiento.",
          "Recuperación del sistema.",
        ],
      },

      {
        title: "Aplicaciones Relacionadas",
        description: "Guías similares.",

        items: [
          "PS Vita Modo Seguro",
          "PS3 Modo Seguro",
          "PS4 Modo Seguro",
          "Custom Firmware PSP",
          "PRO VSH Menu",
        ],
      },
    ],
  },
},
// Directorios PSP
{
    console: "PSP",
    name: "Directorios PSP",
    image: "img/PSP/Directorios.jpg",

    description:
        "Referencia de las carpetas utilizadas por PSP para juegos, homebrew, emuladores, multimedia y partidas guardadas.",

    guide: {
        function:
            "Permite identificar la estructura de carpetas utilizada por la PSP para aplicaciones, juegos, plugins, emuladores y contenido multimedia.",

        compatibility: {
            "PSP 1000": "✅ Compatible",
            "PSP 2000": "✅ Compatible",
            "PSP 3000": "✅ Compatible",
            "PSP Go": "✅ Compatible",
            "PSP Street": "✅ Compatible"
        },

        requirements: [
            "Memory Stick Pro Duo o almacenamiento PSP Go.",
            "Acceso USB o lector de tarjetas.",
            "Opcional: Custom Firmware para homebrew."
        ],

        installation: [
            "Conectar la PSP por USB.",
            "Abrir la unidad de almacenamiento.",
            "Copiar los archivos a la carpeta correspondiente."
        ],

        usage:
            "Las carpetas se utilizan para juegos, aplicaciones, emuladores, plugins, música, vídeos y partidas guardadas.",

        notes:
            "Algunas carpetas son creadas automáticamente por el sistema. Otras aparecen al instalar aplicaciones o Custom Firmware.",

        details: [

            {
                title: "Carpetas principales de PSP",
                description:
                    "Directorios generados por el sistema.",

                table: {
                    headers: ["Carpeta", "Descripción"],
                    rows: [
                        ["PSP/GAME", "Homebrew y aplicaciones"],
                        ["PSP/SAVEDATA", "Partidas guardadas"],
                        ["PSP/PHOTO", "Fotografías"],
                        ["PSP/MUSIC", "Música"],
                        ["PSP/VIDEO", "Vídeos"],
                        ["PSP/THEME", "Temas PTF"],
                        ["PSP/COMMON", "Datos compartidos por aplicaciones"]
                    ]
                }
            },

            {
                title: "Juegos PSP",
                description:
                    "Ubicación de copias de seguridad y juegos.",

                table: {
                    headers: ["Carpeta", "Descripción"],
                    rows: [
                        ["ISO", "Juegos PSP en formato ISO"],
                        ["PSP/GAME", "Juegos PSN y homebrew"],
                        ["VIDEO", "UMD Video convertidos"]
                    ]
                }
            },

            {
                title: "Juegos de PlayStation 1",
                description:
                    "Ubicación utilizada por POPS.",

                table: {
                    headers: ["Carpeta", "Descripción"],
                    rows: [
                        ["PSP/GAME", "EBOOT.PBP de PS1"],
                        ["PSP/SAVEDATA", "Tarjetas virtuales y partidas"]
                    ]
                }
            },

            {
                title: "Plugins",
                description:
                    "Directorios utilizados por los Custom Firmware.",

                table: {
                    headers: ["Carpeta", "Descripción"],
                    rows: [
                        ["seplugins", "Plugins PSP"],
                        ["vsh.txt", "Plugins para el XMB"],
                        ["game.txt", "Plugins para juegos PSP"],
                        ["pops.txt", "Plugins para juegos PS1"]
                    ]
                }
            },

            {
                title: "Emuladores",
                description:
                    "Organización recomendada para ROMs.",

                items: [
                    "Atari 2600",
                    "Game Boy",
                    "Game Boy Color",
                    "Game Boy Advance",
                    "NES",
                    "SNES",
                    "Master System",
                    "Game Gear",
                    "Mega Drive",
                    "Neo Geo",
                    "MAME",
                    "PC Engine",
                    "Nintendo 64"
                ]
            },

            {
                title: "Contenido Multimedia",
                description:
                    "Directorios utilizados por el sistema PSP.",

                table: {
                    headers: ["Carpeta", "Descripción"],
                    rows: [
                        ["MUSIC", "Música"],
                        ["PICTURE", "Imágenes"],
                        ["VIDEO", "Vídeos"],
                        ["MP_ROOT", "Vídeos y música compatibles con PSP"]
                    ]
                }
            },

            {
                title: "PSP Go",
                description:
                    "Particularidades del almacenamiento interno.",

                items: [
                    "Puede utilizar almacenamiento interno además de Memory Stick M2.",
                    "Las carpetas son prácticamente idénticas a las de otros modelos.",
                    "Los plugins pueden utilizar rutas ef0: en lugar de ms0:.",
                    "Los juegos ISO pueden almacenarse en la memoria interna."
                ]
            },

            {
                title: "Sistema de archivos recomendado",
                description:
                    "Formato compatible con PSP.",

                items: [
                    "✅ FAT32.",
                    "✅ Compatible con todos los modelos PSP.",
                    "✅ Compatible con juegos ISO, homebrew y plugins.",
                    "⚠️ exFAT no es compatible con PSP.",
                    "⚠️ NTFS no es compatible con PSP."
                ]
            }

        ]
    }
},
// Save Data PSP
{
    console: "PSP",
    name: "Save Data PSP",
    image: "img/PSP/SaveData.jpg",

    description:
        "Ubicación de partidas guardadas, tarjetas virtuales de PS1 y respaldos utilizados en PSP.",

    guide: {
        function:
            "Permite localizar, respaldar y restaurar partidas guardadas de PSP y PlayStation 1 almacenadas en la Memory Stick o memoria interna.",

        compatibility: {
            "PSP 1000": "✅ Compatible",
            "PSP 2000": "✅ Compatible",
            "PSP 3000": "✅ Compatible",
            "PSP Go": "✅ Compatible",
            "Custom Firmware": "✅ Compatible"
        },

        requirements: [
            "Memory Stick o memoria interna PSP Go.",
            "Cable USB o lector de tarjetas.",
            "Opcional: Custom Firmware."
        ],

        installation: [
            "Conectar la PSP al PC mediante USB.",
            "Acceder a la Memory Stick.",
            "Copiar las carpetas de guardado a una ubicación segura."
        ],

        usage:
            "Permite realizar copias de seguridad y restaurar partidas guardadas de PSP y juegos de PlayStation 1.",

        notes:
            "Se recomienda conservar siempre una copia de seguridad antes de modificar, formatear o actualizar la consola.",

        details: [

            {
                title: "Partidas Guardadas PSP",
                description:
                    "Ubicación principal de los save data.",

                table: {
                    headers: ["Ruta", "Descripción"],
                    rows: [
                        [
                            "PSP/SAVEDATA",
                            "Partidas guardadas de PSP"
                        ]
                    ]
                }
            },

            {
                title: "Juegos PS1 (POPS)",
                description:
                    "Datos utilizados por los juegos de PlayStation 1.",

                table: {
                    headers: ["Ruta", "Descripción"],
                    rows: [
                        [
                            "PSP/SAVEDATA",
                            "Tarjetas virtuales y partidas de PS1"
                        ],
                        [
                            "PSP/GAME",
                            "EBOOT.PBP de juegos PS1"
                        ]
                    ]
                }
            },

            {
                title: "CWCheat",
                description:
                    "Ubicaciones utilizadas para tarjetas virtuales.",

                table: {
                    headers: ["Ruta", "Descripción"],
                    rows: [
                        [
                            "seplugins/cwcheat/mc",
                            "Tarjetas virtuales en formato MCR"
                        ]
                    ]
                }
            },

            {
                title: "PSP Go",
                description:
                    "Partidas almacenadas en memoria interna.",

                table: {
                    headers: ["Ruta", "Descripción"],
                    rows: [
                        [
                            "ef0:/PSP/SAVEDATA",
                            "Partidas guardadas en memoria interna"
                        ]
                    ]
                }
            },

            {
                title: "Ubicaciones de respaldo",
                description:
                    "Lugares recomendados para guardar copias de seguridad.",

                items: [
                    "USB",
                    "PC",
                    "Disco externo",
                    "OneDrive",
                    "Google Drive"
                ]
            },

            {
                title: "Aplicaciones compatibles",
                description:
                    "Herramientas útiles para administrar partidas.",

                items: [
                    "CWCheat",
                    "Apollo Save Tool PSP",
                    "PSP Save Data Manager",
                    "PSXMemTool",
                    "PSX2PSP"
                ]
            },

            {
                title: "Contenido que puede respaldarse",
                description:
                    "Elementos importantes de la consola.",

                items: [
                    "✅ Partidas de PSP",
                    "✅ Juegos PS1 convertidos",
                    "✅ Tarjetas virtuales PS1",
                    "✅ Datos de homebrew",
                    "✅ Configuraciones compatibles"
                ]
            },

            {
                title: "Recomendaciones",
                description:
                    "Buenas prácticas para conservar las partidas.",

                items: [
                    "✅ Mantener varias copias de seguridad.",
                    "✅ Guardar respaldos antes de actualizar el firmware.",
                    "✅ Verificar la restauración después de copiar.",
                    "✅ Mantener una copia en PC.",
                    "✅ Realizar copias periódicas."
                ]
            }

        ]
    }
},
]