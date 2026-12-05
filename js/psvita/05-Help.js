const psvitaHelp = [
  // Memorias
  {
    console: "PS Vita",

    name: "Memorias y almacenamiento",

    image: "img/PSVita/Memorias.jpg",

    description:
      "Guía general para administrar las particiones ux0 y uma0, mover juegos PSP y transferir archivos por USB o FTP.",

    guide: {
      function:
        "Permite identificar las memorias principales y secundarias de PS Vita y administrar archivos con VitaShell.",

      compatibility: {
        "PS Vita":
          "ux0 es la partición principal. uma0 puede aparecer en consolas y configuraciones compatibles.",
        SD2VITA:
          "La disponibilidad de ux0 y uma0 depende de cómo esté montada la tarjeta.",
      },

      requirements: [
        "VitaShell instalado.",
        "Copia de seguridad de los datos importantes.",
        "Cable USB o una red local para transferencias.",
      ],

      installation: [
        "No requiere instalar archivos. Abre VitaShell y entra en la vista Home.",
        "Comprueba las particiones disponibles antes de mover, borrar o copiar archivos.",
      ],

      usage:
        "Usa VitaShell para explorar ux0, uma0 y otras particiones. Copia datos solo a rutas conocidas y conserva los respaldos.",

      notes:
        "Mover carpetas del sistema puede dejar aplicaciones inutilizables. Respaldar los datos antes de migrar memorias, no borres contenido que no identifiques.",

      details: [
        {
          title: "Particiones principales",
          description:
            "El nombre de cada partición indica dónde se encuentran los datos.",
          items: [
            "ux0: suele ser la memoria principal, como una tarjeta SD2VITA montada como almacenamiento.",
            "uma0: suele ser la memoria secundaria o original según el modelo y la configuración.",
            "La carpeta app contiene aplicaciones y burbujas.",
            "La carpeta data contiene datos de aplicaciones.",
            "La carpeta pspemu contiene datos relacionados con PSP/Adrenaline.",
          ],
        },
        {
          title: "Usar la memoria original con Adrenaline",
          description:
            "Puedes mover los juegos PSP a otra partición si tu configuración de Adrenaline lo permite.",
          items: [
            "Abre Adrenaline y entra en su menú.",
            "Busca Memory Stick Location en Settings.",
            "Elige la partición disponible que quieras usar.",
            "Reinicia solo si Adrenaline lo solicita.",
            "Mantén una copia de los datos PSP antes de cambiar la ubicación.",
          ],
        },
        {
          title: "Transferencias USB y FTP",
          description:
            "VitaShell permite conectar la consola a una computadora.",
          items: [
            "Conecta la Vita por USB y abre la unidad correspondiente.",
            "Para ver archivos ocultos, habilita esta opción en el explorador del PC.",
            "Para FTP, abre VitaShell, pulsa Start y selecciona FTP en SELECT button.",
            "Pulsa Select para iniciar el servidor y usa FileZilla o otro cliente FTP.",
            "Mantén ambos equipos en una red privada y desactiva FTP al terminar.",
          ],
        },
      ],
    },

    website: null,

    downloads: [],
  },

  // Juego NoNpDrm
  {
    console: "PS Vita",

    name: "Juegos NoNpDrm (información)",

    image: "img/PSVita/JuegoNoNpDrm.jpg",

    description:
      "Tarjeta informativa sobre NoNpDrm y la protección de contenido de PS Vita.",

    guide: {
      function: "Instala Juegos en formato NoNpDrm Fácil y Rápido.",

      compatibility: {
        "PS Vita":
          "Requiere HENkaku/CFW y el paquete CPS3 de FinalBurn Neo para Vita.",
      },

      requirements: [
        "VitaShell instalado.",
        "Copia de seguridad de los datos importantes.",
        "Cable USB o una red local para transferencias.",
      ],

      installation: [
        "Debemos tener instalado el plugin NoNpDrm by TheOfficialFloW.",
        "Si no lo tenemos abrimos AutoPlugin 2 y lo buscamos para instalarlo y reiniciamos la consola.",
      ],

      usage:
        "Descargamos el juego en formato NoNpDrm y lo copiamos a la carpeta ux0:app/ del sistema.",

      notes: "NoNpDrm by TheOfficialFloW permite cargar juegos sinNpDrm.",

      version: "No especificada",

      author: "TheOfficialFloW",

      details: [
        {
          title: "Descargamos nuestro juego",
          description: "cargamos nuestro juego en formato carpeta.",
          items: [
            "Al revisar nuestro juego descargado vemos la siguiente carpeta.",
            "Cómo podemos apreciar tenemos la una carpeta llamada app.",
            "La cual la pasamos a la consola por medio de USB o FTP a la misma carpeta con el nombre app.",
          ],
        },
        {
          title: "Una vez pasado la carpeta app a la consola",
          description: "Para mostrar el juego en la lista.",
          items: [
            "Abrimos VitaShell en la ventana de Home donde salen todas las memorias le damos al triangulo y le damos a Refresh LiveArea.",
            "Una vez completado no aparecerá un mensaje de Refreshed 1 items.",
            "Y ya tenemos el juego listo en el área de la PSVita.",
          ],
        },
      ],
    },

    website: null,

    downloads: [],
  },

  // Mandos PS Vita
  {
    console: "PS Vita",

    name: "Mandos PS3 y PS4 en PS Vita",

    image: "img/PSVita/MandosPSVita.jpg",

    description:
      "Plugins y herramientas para emparejar mandos DualShock 3 y DualShock 4 con PS Vita.",

    guide: {
      function:
        "Permite usar mandos compatibles como controles externos de PS Vita y configurar juegos o aplicaciones que admitan entrada externa.",

      compatibility: {
        "DS3 / Sixaxis":
          "Requiere emparejamiento con ds3vita o una herramienta compatible.",
        DS4: "Requiere ds4vita y emparejamiento desde Ajustes > Dispositivos.",
        MiniVitaTV:
          "Puede ayudar con varios mandos, pero puede afectar el Bluetooth si se deja instalado.",
      },

      requirements: [
        "PS Vita con entorno homebrew compatible.",
        "AutoPlugin2 o gestión manual de plugins.",
        "Cable USB para emparejar DS3.",
        "Bluetooth habilitado en la consola.",
      ],

      installation: [
        "Instala ds3vita, ds4vita o ds4Touch solo si necesitas cada función.",
        "Para DS3, empareja la MAC de la Vita más 1 con un programa de emparejamiento.",
        "Conecta el mando desde Ajustes > Dispositivos > Dispositivos Bluetooth.",
      ],

      usage:
        "Pulsa el botón PS del mando para conectarlo después de emparejarlo. Comprueba el soporte en cada juego.",

      notes:
        "Cambia únicamente la MAC asociada del mando y evita mezclar plugins duplicados. Respaldar config.txt antes de modificarlo.",

      details: [
        {
          title: "Emparejar un DualShock 3",
          description:
            "El DS3 debe registrar la dirección Bluetooth de la Vita.",
          items: [
            "Consulta Ajustes > Sistema > Información del sistema.",
            "Conecta el control por USB.",
            "Usa una herramienta de emparejamiento y introduce la MAC de la Vita incrementando el último byte.",
            "Después usa el botón PS para conectar desde Bluetooth.",
            "No compartas la MAC en imágenes públicas.",
          ],
        },
        {
          title: "DualShock 4",
          description: "Un DS4 puede emparejarse desde SHARE+PS.",
          items: [
            "Mantén SHARE+PS unos segundos hasta que el indicador parpadee rápidamente.",
            "Abre Ajustes > Dispositivos > Dispositivos Bluetooth.",
            "Espera a que aparezca el mando y confirma la conexión.",
            "Pulsa el botón PS para reconectarlo después.",
          ],
        },
        {
          title: "Dos mandos",
          description:
            "Solo funciona con aplicaciones y juegos que admitan varios controles.",
          items: [
            "Instala MiniVitaTV únicamente si la aplicación lo requiere.",
            "Empareja ambos mandos por separado.",
            "Prueba primero con un juego compatible.",
            "Desinstala o desactiva plugins que causen conflictos.",
            "Adrenaline puede requerir activar el uso de DS3/DS4 en sus ajustes.",
          ],
        },
      ],
    },

    website: null,

    downloads: [
      {
        name: "GitHub Releases - ds3vita",
        url: "https://github.com/xerpi/ds3vita/releases",
      },
      {
        name: "GitHub Releases - ds4vita",
        url: "https://github.com/xerpi/ds4vita/releases",
      },
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/ydZVwTBB#rkW6jcYCwPQjZ51Lh6O7jw",
      },
    ],
  },

  // Update Software
  {
    console: "PS Vita",

    name: "Actualizar software",

    image: "img/PSVita/Update.jpg",

    description:
      "Actualización oficial del software de sistema de PS Vita y PS TV hasta la versión disponible.",

    guide: {
      function:
        "Muestra los métodos oficiales para descargar e instalar actualizaciones del sistema.",

      compatibility: {
        "PS Vita / PS TV":
          "Usa la actualización oficial publicada por PlayStation.",
        "Versión actual": "La última actualización publicada es 3.74.",
      },

      requirements: [
        "Conexión a Internet para una actualización por Wi-Fi.",
        "Batería cargada.",
        "Copia de seguridad de los datos importantes.",
        "Para USB, una unidad compatible con PSVITA/UPDATE/PSVUPDAT.PUP.",
      ],

      installation: [
        "Usa Ajustes > Inicio > Actualización del sistema y selecciona el método disponible.",
        "Para PS Vita, la actualización puede hacerse por Wi-Fi o desde una PS3/PC.",
        "Para USB, descarga el PUP oficial y coloca el archivo en PSVITA/UPDATE/PSVUPDAT.PUP.",
      ],

      usage:
        "Comprueba la versión en Ajustes > Sistema > Información del sistema y actualiza solo desde fuentes oficiales.",

      notes:
        "Actualizar cambia el firmware y puede quitar la compatibilidad con el entorno homebrew actual. Respaldar datos y comprobar primero la guía de recuperación.",

      details: [
        {
          title: "Actualizar por Wi-Fi",
          description: "Es el método más directo en PS Vita.",
          items: [
            "Conecta la Vita a una red inalámbrica.",
            "Abre Ajustes > Inicio > Actualización del sistema.",
            "Selecciona Actualizar mediante Wi-Fi.",
            "Confirma la descarga y espera a que termine.",
            "No apagues ni interrumpas la consola.",
          ],
        },
        {
          title: "Actualizar desde USB",
          description:
            "Sirve para PS Vita y PS TV si se prepara el archivo PUP oficial.",
          items: [
            "Crea PSVITA/UPDATE/ en la unidad.",
            "Guarda el archivo como PSVUPDAT.PUP.",
            "En modo seguro, elige Actualizar software del sistema.",
            "Selecciona Actualizar desde dispositivo de almacenamiento USB.",
            "Sigue las instrucciones oficiales.",
          ],
        },
      ],
    },

    website:
      "https://www.playstation.com/es-cl/support/hardware/psvita/system-software/",

    downloads: [
      {
        name: "PSVUPDAT.PUP",
        url: "http://dmx01.psv.update.playstation.net/update/psv/image/2022_0209/rel_f2c7b12fe85496ec88a0391b514d6e3b/PSVUPDAT.PUP",
      },
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/LRJk2T5B#VEjlufBchPp9oUjYyqI12Q",
      },
    ],
  },

  // Restaura PS Vita
  {
    console: "PS Vita",

    name: "Restaurar PS Vita",

    image: "img/PSVita/RestauraPSVita.jpg",

    description:
      "Guía para revertir modificaciones del entorno HENkaku/Ensō antes de actualizar o restaurar la consola.",

    guide: {
      function:
        "Describe las comprobaciones previas para desactivar spoofing y desinstalar Ensō antes de una restauración o actualización.",

      compatibility: {
        "PS Vita / PS TV":
          "Los pasos dependen de haber instalado Ensō y del firmware actual.",
      },

      requirements: [
        "Copia de seguridad completa.",
        "Acceso a Ajustes y a las aplicaciones Ensō/HENkaku.",
        "Conexión a Internet si se realizará una actualización oficial.",
      ],

      installation: [
        "Esta guía no instala software. Primero desactiva los ajustes de spoofing.",
        "Desinstala Ensō desde su aplicación si está presente.",
        "Después usa la restauración o actualización oficial del sistema.",
      ],

      usage:
        "Se usa como preparación antes de reiniciar la consola a un estado más cercano al original.",

      notes:
        "Restaurar elimina datos y puede desconectar la tarjeta de memoria. Haz una copia de seguridad y confirma que tienes acceso a tus cuentas y archivos.",

      details: [
        {
          title: "Preparación",
          description:
            "Desactiva la configuración temporal antes de quitar Ensō.",
          items: [
            "Haz una copia de seguridad de partidas y datos importantes.",
            "Abre Ajustes > Ajustes de HENkaku.",
            "Desactiva el spoofing de PSN y el spoofing de versión.",
            "Abre Ensō solo si está instalado.",
          ],
        },
        {
          title: "Desinstalar Ensō",
          description:
            "Ensō debe desinstalarse antes de iniciar una restauración oficial.",
          items: [
            "Abre la aplicación Ensō.",
            "Sigue las opciones de desinstalación indicadas por la versión instalada.",
            "Esperar el reinicio sin apagar la consola.",
            "No interrumpas la restauración.",
          ],
        },
        {
          title: "Restaurar o actualizar",
          description: "El sistema puede solicitar una actualización oficial.",
          items: [
            "Abre Ajustes > Actualización del sistema.",
            "Sigue las opciones oficiales disponibles.",
            "Confirma que la tarjeta de memoria no tenga datos necesarios antes de formatearla.",
            "Una restauración completa puede eliminar aplicaciones, ajustes y datos.",
          ],
        },
      ],
    },

    website:
      "https://www.playstation.com/es-cl/support/hardware/psvita/system-software/",

    downloads: [],
  },

  // OBS PS Vita
  {
    console: "PS Vita",

    name: "OBS Studio en PS Vita",

    image: "img/PSVita/OBSPSVita.jpg",

    description:
      "Captura la pantalla de PS Vita por USB mediante el plugin UVC y OBS Studio.",

    guide: {
      function:
        "El plugin UDCD UVC convierte la salida de PS Vita en un dispositivo de video USB que OBS puede capturar.",

      compatibility: {
        "PS Vita": "Requiere una Vita modificada compatible con taiHEN.",
        "PS TV": "La compatibilidad depende del modelo y del puerto USB.",
        PC: "OBS Studio debe seleccionar el dispositivo UVC de la consola.",
      },

      requirements: [
        "PS Vita con HENkaku/CFW.",
        "taiHEN y udcd_uvc.skprx.",
        "OBS Studio instalado en Windows.",
        "Cable USB y puerto compatible.",
        "Reinicio de la consola después de instalar el plugin.",
      ],

      installation: [
        "Instala OBS Studio desde la descarga oficial.",
        "Instala udcd_uvc.skprx y reinicia la Vita.",
        "Conecta la Vita por USB y selecciona el dispositivo en OBS.",
      ],

      usage:
        "En OBS, crea una escena y agrega Dispositivo de captura de video. Selecciona PS Vita como dispositivo.",

      notes:
        "No todos los cables o puertos USB funcionan igual. Respaldar tai/config.txt antes de editarlo y desinstalar el plugin si causa problemas.",

      version: "OBS 33.0.1",

      author: "xerpi",

      details: [
        {
          title: "Instalar el plugin UVC",
          description:
            "udcd_uvc usa el controlador USB de la Vita para presentar una fuente UVC.",
          items: [
            "Descarga udcd_uvc.skprx desde el repositorio oficial.",
            "Copia el archivo a ux0:tai o ur0:tai según tu configuración.",
            "Añade udcd_uvc.skprx en la sección KERNEL de config.txt.",
            "Reinicia la Vita.",
            "Conecta la consola al PC por USB.",
          ],
        },
        {
          title: "Configurar OBS Studio",
          description: "OBS reconoce la Vita como una cámara UVC.",
          items: [
            "Instala OBS desde obsproject.com.",
            "Crea una escena nueva.",
            "Agrega Fuente > Dispositivo de captura de video.",
            "Crea la fuente y selecciona PS Vita.",
            "Ajusta resolución, recorte y filtros según convenga.",
          ],
        },
        {
          title: "Problemas comunes",
          description:
            "La captura puede fallar por USB, firmware o configuración.",
          items: [
            "Prueba otro cable o puerto USB.",
            "Cierra programas que estén usando otros dispositivos de cámara.",
            "Reinicia OBS y la Vita si el dispositivo no aparece.",
            "Si el video está dañado, prueba una resolución o modo compatible.",
            "Desactiva o desinstala el plugin si impide usar el dispositivo USB.",
          ],
        },
      ],
    },

    website: "https://github.com/xerpi/vita-udcd-uvc",

    downloads: [
      {
        name: "Plugin UVC",
        url: "https://github.com/xerpi/vita-udcd-uvc/releases",
      },
      {
        name: "OBS Studio",
        url: "https://obsproject.com/download",
      },
    ],
  },
// PS Vita Modo Seguro
{
  console: "PSVita",
  name: "PS Vita Modo Seguro",

  image: "img/PSVita/psvita-modo-seguro.jpg",

  description:
    "Guía para acceder al Modo Seguro de PlayStation Vita y utilizar las herramientas de mantenimiento y recuperación del sistema.",

  website: null,

  downloads: [],

  guide: {
    function:
      "Permite acceder a las opciones avanzadas de recuperación, reparación y actualización del sistema PlayStation Vita.",

    compatibility: {
      PSVita: "✅ Compatible",
      Recovery: "✅ Compatible",
      SafeMode: "✅ Compatible",
      PSTV: "✅ Compatible",
    },

    requirements: [
      "PlayStation Vita",
      "Batería cargada",
      "Botones PS + R + POWER",
    ],

    installation: [
      "Apagar completamente la consola.",
      "Mantener presionados PS + R + POWER.",
      "Esperar aproximadamente 5 segundos.",
      "Acceder al menú Recovery.",
    ],

    usage:
      "Permite solucionar errores del sistema, reparar archivos dañados y restaurar configuraciones.",

    notes:
      "El modo seguro incluye herramientas para reconstruir la base de datos, restaurar configuraciones y actualizar el sistema. 【1-dd3b2d】",

    version: "Tutorial",
    author: "MarcheBMPC",

    details: [
      {
        title: "Acceso al Recovery",
        description: "Inicio del modo seguro.",

        items: [
          "Botón POWER",
          "Botón PS",
          "Botón R",
          "Arranque Recovery",
        ],
      },

      {
        title: "Reinicio del Sistema",
        description: "Opciones básicas.",

        items: [
          "Reiniciar consola",
          "Salir Recovery",
          "Arranque normal",
          "Comprobación rápida",
        ],
      },

      {
        title: "Configuración",
        description: "Restaurar ajustes.",

        items: [
          "Valores predeterminados",
          "Configuración sistema",
          "Opciones Vita",
          "Restablecimiento",
        ],
      },

      {
        title: "Sistema de Archivos",
        description: "Corrección de errores.",

        items: [
          "Archivos dañados",
          "Reparación",
          "Memoria interna",
          "Integridad de datos",
        ],
      },

      {
        title: "Reconstruir Base de Datos",
        description: "Mantenimiento.",

        items: [
          "Iconos",
          "Aplicaciones",
          "Biblioteca",
          "Reorganización",
        ],
      },

      {
        title: "Restauración",
        description: "Recuperación completa.",

        items: [
          "Formateo",
          "Restauración sistema",
          "Valores fábrica",
          "Reinicio completo",
        ],
      },

      {
        title: "Actualización",
        description: "Firmware.",

        items: [
          "Actualizar sistema",
          "Memoria externa",
          "Firmware oficial",
          "Recovery Update",
        ],
      },

      {
        title: "Ventajas",
        description: "Beneficios principales.",

        items: [
          "Recuperación rápida.",
          "Reparar errores.",
          "Reconstruir base de datos.",
          "Actualizar firmware.",
        ],
      },

      {
        title: "Aplicaciones Relacionadas",
        description: "Guías similares.",

        items: [
          "PSP Modo Seguro",
          "PS3 Modo Seguro",
          "PS4 Modo Seguro",
          "HENkaku",
          "enso",
        ],
      },
    ],
  },
},
// Directorios PS Vita
{
    console: "PS Vita",
    name: "Directorios PS Vita (Memoria Sony y SD2Vita)",
    image: "img/PSVita/Directorios.jpg",

    description:
        "Referencia de las carpetas más utilizadas en tarjetas de memoria oficiales, SD2Vita y almacenamiento interno de PS Vita.",

    guide: {
        function:
            "Permite identificar los directorios utilizados por aplicaciones, juegos, emuladores, copias de seguridad y contenido multimedia en PlayStation Vita.",

        compatibility: {
            "Memoria Oficial": "✅ Compatible",
            "SD2Vita": "✅ Compatible",
            "PS Vita 1000": "✅ Compatible",
            "PS Vita 2000": "✅ Compatible",
            "VitaShell": "✅ Compatible"
        },

        requirements: [
            "PS Vita con VitaShell.",
            "Memoria oficial Sony o SD2Vita.",
            "Acceso a ux0:, uma0: o imc0:."
        ],

        installation: [
            "Acceder al sistema mediante VitaShell.",
            "Identificar la unidad utilizada por la consola.",
            "Copiar los archivos a la carpeta correspondiente."
        ],

        usage:
            "Las mismas carpetas pueden encontrarse en ux0:, uma0: o imc0:, dependiendo de cómo esté configurado el almacenamiento.",

        notes:
            "ux0: suele ser la unidad principal donde se instalan juegos y aplicaciones. En configuraciones SD2Vita normalmente la microSD se monta como ux0:.",

        details: [

            {
                title: "Unidades de almacenamiento",
                description:
                    "Ubicaciones más comunes en PS Vita.",

                table: {
                    headers: ["Unidad", "Descripción"],
                    rows: [
                        ["ux0:", "Almacenamiento principal"],
                        ["uma0:", "Almacenamiento secundario"],
                        ["imc0:", "Memoria interna de Vita 2000"],
                        ["ur0:", "Configuración del sistema"]
                    ]
                }
            },

            {
                title: "Aplicaciones y juegos",
                description:
                    "Carpetas utilizadas por el sistema y homebrew.",

                table: {
                    headers: ["Carpeta", "Descripción"],
                    rows: [
                        ["app", "Juegos y aplicaciones instaladas"],
                        ["patch", "Actualizaciones de juegos"],
                        ["addcont", "DLC y contenido adicional"],
                        ["license", "Licencias de aplicaciones"],
                        ["user", "Datos de usuario"]
                    ]
                }
            },

            {
                title: "Homebrew",
                description:
                    "Directorios utilizados por aplicaciones caseras.",

                table: {
                    headers: ["Carpeta", "Descripción"],
                    rows: [
                        ["data", "Datos de aplicaciones homebrew"],
                        ["tai", "Plugins y configuración"],
                        ["vpk", "Instaladores VPK"],
                        ["pkgj", "Contenido utilizado por PKGj"]
                    ]
                }
            },

            {
                title: "RetroArch",
                description:
                    "Estructura básica recomendada para RetroArch.",

                table: {
                    headers: ["Carpeta", "Descripción"],
                    rows: [
                        ["assets", "Recursos de interfaz"],
                        ["playlists", "Listas de juegos"],
                        ["roms", "ROMs y juegos"],
                        ["thumbnails", "Carátulas"],
                        ["retroarch.cfg", "Configuración principal"]
                    ]
                }
            },

            {
                title: "Sistemas RetroArch",
                description:
                    "Organización recomendada de la carpeta roms.",

                items: [
                    "Atari 2600",
                    "Atari 7800",
                    "Atari Lynx",
                    "Game Boy",
                    "Game Boy Color",
                    "Game Boy Advance",
                    "NES",
                    "SNES",
                    "Nintendo 64",
                    "Virtual Boy",
                    "Master System",
                    "Game Gear",
                    "Mega Drive",
                    "Mega CD",
                    "Neo Geo",
                    "Neo Geo Pocket",
                    "PC Engine",
                    "TurboGrafx-16",
                    "WonderSwan"
                ]
            },

            {
                title: "Contenido multimedia",
                description:
                    "Directorios utilizados por PS Vita.",

                table: {
                    headers: ["Carpeta", "Descripción"],
                    rows: [
                        ["music", "Archivos de música"],
                        ["picture", "Imágenes"],
                        ["video", "Vídeos"],
                        ["download", "Descargas"]
                    ]
                }
            },

            {
                title: "Configuraciones habituales",
                description:
                    "Ejemplos según el almacenamiento utilizado.",

                items: [
                    "PS Vita sin SD2Vita: ux0: normalmente corresponde a la memoria Sony.",
                    "PS Vita con SD2Vita: ux0: normalmente corresponde a la microSD.",
                    "La memoria Sony suele pasar a uma0: cuando se usa SD2Vita.",
                    "En PS Vita 2000 la memoria interna suele aparecer como imc0:.",
                    "La carpeta ur0: normalmente contiene los plugins y configuraciones más importantes."
                ]
            }

        ]
    }
},
// Save Data PS Vita
{
    console: "PS Vita",
    name: "Save Data PS Vita",
    image: "img/PSVita/SaveData.jpg",

    description:
        "Ubicación de partidas guardadas de PS Vita, Adrenaline (PSP) y Apollo Save Tool.",

    guide: {
        function:
            "Permite localizar, respaldar y restaurar partidas guardadas almacenadas en PS Vita, SD2Vita, memoria oficial Sony y Adrenaline.",

        compatibility: {
            "PS Vita 1000": "✅ Compatible",
            "PS Vita 2000": "✅ Compatible",
            "Memoria Sony": "✅ Compatible",
            "SD2Vita": "✅ Compatible",
            "VitaShell": "✅ Compatible",
            "Apollo Save Tool": "✅ Compatible",
            "Adrenaline": "✅ Compatible"
        },

        requirements: [
            "PS Vita con VitaShell.",
            "Memoria Sony o SD2Vita.",
            "Opcional: Apollo Save Tool.",
            "Opcional: Adrenaline."
        ],

        installation: [
            "Abrir VitaShell.",
            "Acceder a la unidad ux0:.",
            "Realizar copia de las carpetas de guardado.",
            "Guardar los respaldos en PC o almacenamiento externo."
        ],

        usage:
            "Permite realizar copias de seguridad y restaurar partidas de PS Vita y PSP.",

        notes:
            "Se recomienda respaldar periódicamente las partidas antes de actualizar plugins, cambiar tarjetas SD2Vita o reinstalar aplicaciones.",

        details: [

            {
                title: "Partidas Guardadas de PS Vita",
                description:
                    "Ubicación principal de los datos de guardado.",

                table: {
                    headers: ["Ruta", "Descripción"],
                    rows: [
                        [
                            "ux0:user",
                            "Datos de usuario y partidas guardadas"
                        ]
                    ]
                }
            },

            {
                title: "Apollo Save Tool",
                description:
                    "Ubicación utilizada por Apollo para exportar e importar partidas.",

                table: {
                    headers: ["Ruta", "Descripción"],
                    rows: [
                        [
                            "ux0:data/savegames",
                            "Partidas administradas por Apollo Save Tool"
                        ]
                    ]
                }
            },

            {
                title: "Adrenaline (PSP)",
                description:
                    "Ubicación de partidas PSP ejecutadas mediante Adrenaline.",

                table: {
                    headers: ["Ruta", "Descripción"],
                    rows: [
                        [
                            "ux0:/pspemu/PSP/SAVEDATA",
                            "Partidas de PSP"
                        ]
                    ]
                }
            },

            {
                title: "Contenido que puede respaldarse",
                description:
                    "Datos recomendados para copia de seguridad.",

                items: [
                    "✅ Partidas de PS Vita",
                    "✅ Partidas de PSP (Adrenaline)",
                    "✅ Datos de Apollo Save Tool",
                    "✅ Configuraciones de aplicaciones",
                    "✅ Datos de usuario"
                ]
            },

            {
                title: "Aplicaciones compatibles",
                description:
                    "Herramientas recomendadas para administrar partidas.",

                items: [
                    "VitaShell",
                    "Apollo Save Tool",
                    "Adrenaline",
                    "Save Manager",
                    "FTP Server"
                ]
            },

            {
                title: "SD2Vita y Memoria Oficial",
                description:
                    "Ubicaciones habituales según la configuración.",

                items: [
                    "ux0: normalmente contiene las partidas principales.",
                    "Con SD2Vita, la microSD suele montarse como ux0:.",
                    "La memoria Sony puede pasar a uma0:.",
                    "Las rutas de guardado siguen siendo las mismas aunque cambie la unidad física.",
                    "Es recomendable respaldar tanto ux0: como uma0:."
                ]
            },

            {
                title: "Respaldo recomendado",
                description:
                    "Buenas prácticas para conservar las partidas.",

                items: [
                    "✅ Mantener una copia en PC.",
                    "✅ Mantener una copia en la nube.",
                    "✅ Respaldar antes de actualizar plugins.",
                    "✅ Respaldar antes de cambiar la SD2Vita.",
                    "✅ Verificar los archivos después de restaurarlos."
                ]
            }

        ]
    }
},
];