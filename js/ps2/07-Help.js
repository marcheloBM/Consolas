const ps2Help = [
  //PS2 Chip Matrix
  {
    console: "PS2",

    name: "PS2 Chip Matrix v1.93",

    image: "img/PS2/chip-matrix.jpg",

    description:
      "Manual completo de configuración del chip Matrix Infinity v1.93 para PlayStation 2.",

    website: null,

    downloads: [],

    guide: {
      function:
        "Permite configurar las funciones internas del chip Matrix Infinity, opciones de video, compatibilidad con HDD, Memory Card y modos de arranque.",

      compatibility: {
        PS2FAT: "✅ Compatible",

        PS2SLIM: "✅ Compatible",

        MatrixInfinity: "✅ Compatible",
      },

      requirements: [
        "PlayStation 2 con Matrix Infinity",
        "Control PS2",
        "Acceso al menú Infinity Configuration",
      ],

      installation: [
        "No requiere instalación.",
        "El chip debe estar previamente instalado en la consola.",
      ],

      usage:
        "Encender la consola presionando TRIÁNGULO + CÍRCULO para acceder al menú de configuración.",

      notes:
        "Algunas configuraciones afectan el comportamiento de video de juegos PAL y NTSC.",

      version: "1.93",

      author: "Matrix Team",

      details: [
        {
          title: "Activar Matrix",

          description:
            "Restaurar el funcionamiento normal del chip Matrix Infinity.",

          items: [
            "Apagar completamente la consola.",
            "Encender la consola normalmente.",
            "No mantener ningún botón presionado durante el arranque.",
            "El chip Matrix volverá a funcionar de forma automática.",
          ],
        },

        {
          title: "Desactivar Matrix",

          description: "Método para iniciar la consola sin funciones del chip.",

          items: [
            "Mantener presionado START durante el encendido.",
            "La consola iniciará normalmente.",
          ],
        },

        {
          title: "PS2 SCREEN FIX",

          description: "Configuración de salida de video.",

          items: [
            "OFF: No parchea ningún juego.",
            "COLOR: Corrige juegos PAL en blanco y negro.",
            "PAL: Fuerza juegos NTSC a PAL.",
            "NTSC: Fuerza juegos PAL a NTSC.",
            "PAL60: Convierte 576i a 480i.",
            "VGA: Salida de video 640x480.",
          ],
        },

        {
          title: "Y SCREEN FIX",

          description: "Permite mover verticalmente la imagen.",

          items: [
            "OFF: Sin corrección.",
            "AUTO: Centrado automático.",
            "+5, -5, +10, -10, +15, -15, +20, -20.",
          ],
        },

        {
          title: "PSX SCREEN FIX",

          description: "Centra automáticamente juegos de PlayStation 1.",

          items: ["ON: Activado.", "OFF: Desactivado."],
        },

        {
          title: "PSX MULTI DISK",

          description: "Compatibilidad con compilaciones multidisco de PSX.",

          items: ["ON: Activado.", "OFF: Desactivado."],
        },

        {
          title: "MC16 PATCH",

          description: "Compatibilidad con Memory Card de gran capacidad.",

          items: [
            "Permite utilizar tarjetas de 64MB o superiores.",
            "ON: Activado.",
            "OFF: Desactivado.",
          ],
        },

        {
          title: "ATAD AUTO PATCH",

          description: "Compatibilidad con discos duros no oficiales.",

          items: [
            "Permite utilizar HDD alternativos.",
            "ON: Activado.",
            "OFF: Desactivado.",
          ],
        },

        {
          title: "MACROVISION FIX",

          description: "Elimina restricciones asociadas a reproducción DVD.",

          items: ["ON: Activado.", "OFF: Desactivado."],
        },

        {
          title: "GREEN FIX",

          description: "Corrige la pantalla verde en reproducción de video.",

          items: ["ON: Activado.", "OFF: Desactivado."],
        },

        {
          title: "DVD VIDEO REGION",

          description: "Configuración de región para reproducción DVD.",

          items: [
            "Región 1: EEUU y Canadá.",
            "Región 2: Europa y Japón.",
            "Región 3: Asia.",
            "Región 4: América Latina y Oceanía.",
            "Región 5: Rusia y África.",
            "Región 6: China.",
            "Región 7: Uso especial.",
            "Región 8: Transporte aéreo y marítimo.",
          ],
        },

        {
          title: "DVD9 DL SUPPORT",

          description: "Compatibilidad con discos de doble capa.",

          items: ["ON: Activado.", "OFF: Desactivado."],
        },

        {
          title: "BOOT MODE",

          description: "Métodos de arranque disponibles.",

          items: ["AUTO.", "FAST.", "INFMAN.", "DEV1.", "DEV2.", "DVDV."],
        },

        {
          title: "PAD DETECT TIME",

          description: "Tiempo de detección del mando.",

          items: [
            "2 segundos.",
            "4 segundos.",
            "6 segundos.",
            "8 segundos.",
            "10 segundos.",
          ],
        },

        {
          title: "BOOT LOGO",

          description: "Muestra u oculta el logo Matrix.",

          items: ["ON: Mostrar logo.", "OFF: Ocultar logo."],
        },
      ],
    },
  },
//conf_apps.BAT y title.cfg_maker.BAT
  {
    console: "PS2",

    name: "conf_apps.BAT y title.cfg_maker.BAT",

    image: "img/PS2/.bat.jpg",

    description:
      "Scripts de Windows para automatizar la configuración del menú APPS de OPL: generar conf_apps.cfg o crear carpetas de configuración por aplicación.",

    website: null,

    downloads: [
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/jc5SBQhA#8m1jvxaTsEpjj9p59uwO3Q",
      },
    ],

    guide: {
      function:
        "Automatiza dos tareas distintas para el menú APPS de OPL. El generador de conf_apps.cfg crea la lista de nombres y rutas de los ELF; title.cfg_maker.BAT intenta generar una carpeta por aplicación.",

      compatibility: {
        "conf_apps.cfg":
          "El archivo generado puede ubicarse en la raíz del USB/servidor OPL o en mc0:/OPL/.",
        "title.cfg_maker.BAT":
          "La guía lo indica para OPL v12.77 o superior; ese método no está probado.",
        "Origen de aplicaciones": "USB FAT32 o servidor OPL configurado.",
      },

      requirements: [
        "PC con Windows para ejecutar los archivos BAT.",
        "PlayStation 2 con OPL y menú APPS.",
        "Aplicaciones de PS2 en formato ELF organizadas en APPS.",
        "Unidad USB FAT32 o carpeta de servidor OPL accesible desde el PC.",
      ],

      installation: [
        "Descargar y extraer el paquete APPS USB.",
        "Copiar los ELF y sus carpetas de datos dentro de APPS en el USB o servidor.",
        "Para generar conf_apps.cfg, preparar el archivo de entrada que relacione cada nombre visible con la ruta del ELF y copiarlo a APPS.",
        "Ejecutar el BAT generador de conf_apps.cfg, seleccionar USB o OPL Server y esperar a que cree cfg/conf_apps.cfg.",
        "Copiar el archivo generado a la raíz del USB/servidor OPL o a mc0:/OPL/.",
      ],

      usage:
        "Usa el generador de conf_apps.cfg para crear una lista de aplicaciones basada en sus rutas. Usa title.cfg_maker.BAT como método alternativo para crear carpetas por ELF solo si tu versión de OPL es compatible y puedes comprobar el resultado.",

      notes:
        "Son dos scripts con propósitos diferentes: uno genera conf_apps.cfg y el otro crea carpetas por aplicación. La guía señala que title.cfg_maker.BAT para OPL v12.77 o superior no fue probado; haz una copia de seguridad y verifica cada resultado en OPL antes de reemplazar una configuración funcional.",

      version: "Depende del paquete APPS USB y de la versión de OPL",

      author: "No especificado",

      details: [
        {
          title: "Generador de conf_apps.cfg",

          description:
            "Este método produce un archivo con las entradas que OPL muestra en su menú APPS.",

          items: [
            "Preparar conf_apps.cfg con las aplicaciones y rutas de sus ELF.",
            "Copiar conf_apps.cfg a la carpeta APPS y ejecutar el BAT generador desde Windows.",
            "Seleccionar 1 para USB o 2 para OPL Server y confirmar con Enter.",
            "Al finalizar, buscar el resultado en cfg/conf_apps.cfg.",
            "Copiar el resultado a la raíz del dispositivo o servidor, o a mc0:/OPL/.",
          ],
        },
        {
          title: "title.cfg_maker.BAT",

          description:
            "La alternativa por carpetas intenta generar una carpeta de configuración para cada aplicación ELF.",

          items: [
            "Copiar title.cfg_maker.BAT a la carpeta APPS y ejecutarlo.",
            "La guía indica OPL v12.77 o superior para este método.",
            "El procedimiento no está probado; comprueba las carpetas generadas y la detección en OPL.",
            "Conserva una copia de APPS antes de probarlo.",
          ],
        },
        {
          title: "Videos de referencia",

          description:
            "Los videos enlazados presentan diferentes métodos para configurar el menú APPS.",

          items: [
            "Método #1 para distintos OPL.",
            "Método #2 para OPL actualizado.",
            "Explicación ampliada de tres formas de configurar APPS.",
          ],
        },
      ],
    },
  },
  // Directorios PS2
  {
    console: "PS2",
    name: "Directorios USB PS2",
    image: "img/PS2/Directorios.jpg",

    description:
        "Referencia de las carpetas utilizadas por OPL y aplicaciones homebrew en dispositivos USB, HDD USB, MX4SIO y MMCE.",

    guide: {
        function:
            "Permite identificar las carpetas utilizadas para juegos, aplicaciones, carátulas, temas, partidas y contenido adicional en dispositivos FAT32 o exFAT compatibles con PS2.",

        compatibility: {
            "USB": "✅ Compatible",
            "MX4SIO": "✅ Compatible",
            "MMCE": "✅ Compatible",
            "HDD USB": "✅ Compatible",
            "OPL": "✅ Compatible"
        },

        requirements: [
            "Dispositivo USB, MX4SIO o MMCE.",
            "Formato FAT32 o exFAT según el homebrew utilizado.",
            "Open PS2 Loader (OPL)."
        ],

        installation: [
            "Crear las carpetas necesarias en la raíz del dispositivo.",
            "Copiar los juegos o archivos según corresponda.",
            "Actualizar la lista de juegos desde OPL."
        ],

        usage:
            "Cada carpeta posee una función específica dentro del ecosistema PS2 y puede ser utilizada por OPL, POPStarter o aplicaciones homebrew.",

        notes:
            "No todas las carpetas son obligatorias. Algunas solamente se utilizan para funciones específicas como POPStarter, VMC o temas de OPL.",

        details: [

            {
                title: "Carpetas principales",
                description:
                    "Directorios utilizados habitualmente por OPL y aplicaciones PS2.",

                table: {
                    headers: ["Carpeta", "Descripción"],
                    rows: [
                        ["APPS", "Aplicaciones homebrew"],
                        ["ART", "Carátulas y miniaturas"],
                        ["CD", "Juegos PS2 en formato CD"],
                        ["CFG", "Configuración de juegos"],
                        ["CHT", "Trucos en formato CHT"],
                        ["DVD", "Juegos PS2 en formato DVD"],
                        ["LNG", "Idiomas adicionales"],
                        ["THM", "Temas para OPL"],
                        ["VMC", "Tarjetas de memoria virtuales"],
                        ["MemoryCards", "Partidas y memorias utilizadas por algunas aplicaciones"]
                    ]
                }
            },

            {
                title: "Carpetas POPStarter",
                description:
                    "Directorios utilizados para juegos de PlayStation 1.",

                table: {
                    headers: ["Carpeta", "Descripción"],
                    rows: [
                        ["POPS", "Juegos de PS1 para POPStarter"],
                        ["POPS/PS1", "Memoria virtual PS1"],
                        ["POPS/PS2", "Memoria virtual PS2"]
                    ]
                }
            },

            {
                title: "Memorias virtuales MMCE",
                description:
                    "Ubicación de las memorias virtuales utilizadas por PSXMemCard Gen2.",

                table: {
                    headers: ["Ruta", "Descripción"],
                    rows: [
                        ["PS1/BOOT", "Memorias virtuales PS1"],
                        ["PS2/BOOT", "Memorias virtuales PS2"]
                    ]
                }
            },

            {
                title: "Contenido adicional",
                description:
                    "Carpetas opcionales utilizadas por aplicaciones específicas.",

                table: {
                    headers: ["Carpeta", "Descripción"],
                    rows: [
                        ["SD2Cloud", "Datos utilizados por SD2Cloud"],
                        ["LNG", "Archivos de idioma"],
                        ["CHT", "Base de datos de trucos"]
                    ]
                }
            },

            {
                title: "Sistema de archivos recomendado",
                description:
                    "Los formatos más utilizados actualmente en PS2.",

                items: [
                    "✅ FAT32: máxima compatibilidad con OPL.",
                    "✅ exFAT: compatible con versiones modernas de OPL.",
                    "✅ MX4SIO y MMCE funcionan correctamente en FAT32.",
                    "✅ Recomendado usar clúster de 32 KB o superior.",
                    "⚠️ NTFS no es recomendado para uso general."
                ]
            }

        ]
    }
},
// Save Data PS2
{
    console: "PS2",
    name: "Save Data PS2",
    image: "img/PS2/SaveData.jpg",

    description:
        "Ubicación de partidas guardadas, tarjetas de memoria virtuales y respaldos utilizados en PlayStation 2.",

    guide: {
        function:
            "Permite localizar, respaldar y restaurar partidas guardadas de PS2 y PS1 utilizando Memory Cards físicas, VMC o dispositivos MMCE.",

        compatibility: {
            "Memory Card": "✅ Compatible",
            "OPL VMC": "✅ Compatible",
            "MMCE": "✅ Compatible",
            "PSxMemCard Gen2": "✅ Compatible",
            "uLaunchELF": "✅ Compatible"
        },

        requirements: [
            "Memory Card física o dispositivo de almacenamiento.",
            "uLaunchELF recomendado para copias de seguridad.",
            "OPL para uso de VMC.",
            "MMCE opcional para memorias virtuales."
        ],

        installation: [
            "Insertar la tarjeta de memoria o dispositivo de almacenamiento.",
            "Acceder mediante uLaunchELF u OPL.",
            "Copiar o restaurar los archivos según corresponda."
        ],

        usage:
            "Las partidas pueden almacenarse en tarjetas físicas, tarjetas virtuales o dispositivos externos dependiendo del método utilizado.",

        notes:
            "Se recomienda mantener copias de seguridad periódicas de las partidas importantes para evitar pérdidas de datos.",

        details: [

            {
                title: "Memory Card Física",
                description:
                    "Ubicación tradicional de las partidas guardadas.",

                table: {
                    headers: ["Elemento", "Descripción"],
                    rows: [
                        ["mc0:/", "Ranura Memory Card 1"],
                        ["mc1:/", "Ranura Memory Card 2"],
                        ["BADATA-SYSTEM", "Configuración PS2 NTSC"],
                        ["BEDATA-SYSTEM", "Configuración PS2 PAL"],
                        ["BIDATA-SYSTEM", "Configuración PS2 NTSC-J"]
                    ]
                }
            },

            {
                title: "Partidas de Juegos",
                description:
                    "Cada juego crea un directorio propio.",

                table: {
                    headers: ["Ejemplo", "Descripción"],
                    rows: [
                        ["BASLUS-XXXXX", "Juego región USA"],
                        ["BESLES-XXXXX", "Juego región PAL"],
                        ["BISLPM-XXXXX", "Juego región Japón"],
                        ["BSCES-XXXXX", "Juego PlayStation exclusivo"]
                    ]
                }
            },

            {
                title: "Tarjetas Virtuales OPL (VMC)",
                description:
                    "Memorias virtuales utilizadas por Open PS2 Loader.",

                table: {
                    headers: ["Ruta", "Descripción"],
                    rows: [
                        ["VMC/", "Carpeta de memorias virtuales"],
                        ["NombreJuego_0.bin", "Memory Card Slot 1"],
                        ["NombreJuego_1.bin", "Memory Card Slot 2"]
                    ]
                }
            },

            {
                title: "MMCE y PsxMemCard Gen2",
                description:
                    "Tarjetas virtuales almacenadas en dispositivos MMCE.",

                table: {
                    headers: ["Ruta", "Descripción"],
                    rows: [
                        ["PS1/BOOT/", "Memorias virtuales PS1"],
                        ["PS2/BOOT/", "Memorias virtuales PS2"]
                    ]
                }
            },

            {
                title: "Respaldo mediante uLaunchELF",
                description:
                    "Método recomendado para guardar copias de seguridad.",

                items: [
                    "Copiar partidas desde mc0:/ o mc1:/",
                    "Guardar copias en USB.",
                    "Guardar copias en HDD.",
                    "Guardar copias en MX4SIO.",
                    "Guardar copias en MMCE."
                ]
            },

            {
                title: "Aplicaciones compatibles",
                description:
                    "Herramientas útiles para administrar partidas.",

                items: [
                    "uLaunchELF",
                    "wLaunchELF",
                    "Open PS2 Loader",
                    "Memory Card Annihilator",
                    "Apollo Save Tool PS2",
                    "PsxMemCard Gen2"
                ]
            },

            {
                title: "Tipos de almacenamiento",
                description:
                    "Ubicaciones habituales para guardar respaldos.",

                table: {
                    headers: ["Ubicación", "Uso"],
                    rows: [
                        ["USB", "Copias de seguridad"],
                        ["MX4SIO", "Respaldo y transferencia"],
                        ["MMCE", "Memorias virtuales"],
                        ["HDD Interno", "Respaldo permanente"],
                        ["Memory Card", "Guardado normal"]
                    ]
                }
            },

            {
                title: "Recomendaciones",
                description:
                    "Buenas prácticas para proteger las partidas.",

                items: [
                    "✅ Mantener varias copias de seguridad.",
                    "✅ Verificar las partidas después de copiarlas.",
                    "✅ Respaldar la carpeta completa del juego.",
                    "✅ Conservar una copia en PC.",
                    "✅ Utilizar nombres descriptivos para respaldos."
                ]
            }

        ]
    }
}
]