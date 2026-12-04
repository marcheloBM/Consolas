const pspRetro = [
    // Atari 2600
{
    console: "PSP",

    name: "Emulador Atari 2600",

    image: "img/PSP/Atari2600.jpg",

    description:
        "Emulador homebrew para jugar títulos de Atari 2600 en PSP con ROMs compatibles.",

    guide: {

        function:
            "Ejecuta juegos de Atari 2600 desde la PSP. La aplicación aparece en el menú como ATARI2600.",

        compatibility: {
            PSP: "Aplicación homebrew para PSP; no se especifican modelos ni firmware mínimos."
        },

        requirements: [
            "PSP capaz de ejecutar homebrew.",
            "Memory Stick y PC o lector de tarjetas para transferir el emulador y las ROMs."
        ],

        installation: [
            "Descarga y extrae Emulador Atari 2600.rar.",
            "Copia la carpeta PSP incluida en el archivo a la raíz de la Memory Stick.",
            "En Juego > Memory Stick, inicia ATARI2600."
        ],

        usage:
            "Añade las ROMs compatibles a la carpeta roms del emulador y vuelve a iniciar la aplicación para cargarlas.",

        notes:
            "Usa únicamente ROMs de juegos que hayas creado a partir de tus propios cartuchos o que tengas autorización para usar. No se especifican la versión, el nombre técnico del emulador ni las teclas de control.",

        details: [
            {
                title: "ROMs y ubicación",

                description:
                    "Coloca los juegos dentro de la carpeta roms del emulador.",

                items: [
                    "Ruta orientativa: PSP/GAME/Emulador Atari 2600/roms.",
                    "Formatos mencionados: .a26, .bin y archivos .zip que contengan una ROM .a26."
                ]
            }
        ]
    },

    website: null,

    downloads: [
        {
            name: "Mirror MEGA",
            url: "https://mega.nz/folder/aQ5AQZBa#lXg_feiMilYYrH73wd_wLw"
        }
    ]
},
// ColecoVision
{
    console: "PSP",

    name: "Emulador ColecoVision (ColEm PSP)",

    image: "img/PSP/ColecoVision.jpg",

    description:
        "ColEm PSP 2.6.1 es un emulador homebrew de la consola ColecoVision para PSP.",

    guide: {

        function:
            "Ejecuta juegos de ColecoVision en la PSP mediante ROMs compatibles.",

        compatibility: {
            PSP: "Aplicación homebrew para PSP; no se especifican modelos ni firmware mínimos."
        },

        requirements: [
            "PSP capaz de ejecutar homebrew.",
            "Memory Stick y PC o lector de tarjetas para transferir el emulador y las ROMs."
        ],

        installation: [
            "Descarga y extrae ColecoVision 2.6.1.rar.",
            "Copia la carpeta PSP incluida en el archivo a la raíz de la Memory Stick.",
            "En Juego > Memory Stick, abre ColEm PSP 2.6.1."
        ],

        usage:
            "Coloca las ROMs compatibles en la carpeta roms del emulador y vuelve a iniciar la aplicación para cargarlas.",

        notes:
            "Usa solo ROMs que hayas creado a partir de tus propios cartuchos o que tengas autorización para usar. No se especifican controles ni opciones de configuración.",

        version: "2.6.1",

        details: [
            {
                title: "ROMs y ubicación",

                description:
                    "Añade los juegos a la carpeta roms de ColEm PSP.",

                items: [
                    "Ruta orientativa: PSP/GAME/ColecoVision 2.6.1/roms.",
                    "Formatos mencionados: .col y .rom."
                ]
            }
        ]
    },

    website: null,

    downloads: [
        {
            name: "Mirror MEGA",
            url: "https://mega.nz/folder/qBJVHZBT#_wtYCVdFtzvnI2L6nzzaTg"
        }
    ]
},
// DOSBox PSP
{
    console: "PSP",

    name: "DOSBox para PSP",

    image: "img/PSP/DosBox.jpg",

    description:
        "Port de DOSBox para PSP que emula un entorno MS-DOS para ejecutar software compatible.",

    guide: {

        function:
            "DOSBox recrea un entorno tipo MS-DOS en la PSP. El paquete incluye la carpeta de la aplicación y una carpeta Games para colocar programas o juegos compatibles.",

        compatibility: {
            PSP: "Aplicación homebrew para PSP; no se especifican modelos ni firmware mínimos."
        },

        requirements: [
            "PSP capaz de ejecutar homebrew.",
            "Memory Stick y PC o lector de tarjetas para transferir el emulador y los archivos de DOS."
        ],

        installation: [
            "Descarga y extrae Emulador DosBox.rar.",
            "Copia la carpeta PSP incluida en el archivo a la raíz de la Memory Stick.",
            "En Juego > Memory Stick, abre DOSBOX."
        ],

        usage:
            "Coloca cada programa o juego compatible en su propia carpeta dentro de PSP/GAME/Dosbox/Games, siguiendo la estructura del paquete. Inicia DOSBox y usa los archivos de configuración o instrucciones que incluya el programa.",

        notes:
            "La PSP tiene recursos limitados y no todo el software de DOS funcionará a velocidad o compatibilidad aceptables. Usa solo programas y juegos que tengas derecho a utilizar. No se especifican la versión de DOSBox ni los controles.",

        details: [
            {
                title: "Carpeta Games",

                description:
                    "Añade el contenido compatible en PSP/GAME/Dosbox/Games.",

                items: [
                    "Coloca carpetas de programas o juegos, no ROMs de consola.",
                    "No se especifican extensiones concretas; conserva los archivos y subcarpetas requeridos por cada programa de DOS."
                ]
            }
        ]
    },

    website: null,

    downloads: [
        {
            name: "Mirror MEGA",
            url: "https://mega.nz/folder/GE5lyRRb#DwOIXlbQXPk_AUVSjwotpQ"
        }
    ]
},
// Game Boy / Game Boy Color
{
    console: "PSP",

    name: "Game Boy / Game Boy Color (MasterBoy)",

    image: "img/PSP/GameBoyColor.jpg",

    description:
        "MasterBoy es un emulador homebrew para PSP compatible con juegos de Game Boy, Super Game Boy y Game Boy Color.",

    guide: {

        function:
            "MasterBoy permite cargar ROMs compatibles desde la Memory Stick. También emula Sega Master System y Game Gear, aunque esta tarjeta se centra en Game Boy y Game Boy Color.",

        compatibility: {
            PSP: "Aplicación homebrew para PSP; no se especifican modelos ni firmware mínimos."
        },

        requirements: [
            "PSP capaz de ejecutar homebrew.",
            "Memory Stick y PC o lector de tarjetas para transferir el emulador y las ROMs."
        ],

        installation: [
            "Extrae MasterBoy del paquete descargado.",
            "Copia la carpeta MasterBoy a ms0:/PSP/GAME/.",
            "Coloca tus ROMs en la carpeta Roms GBC incluida o elige su ubicación desde Load ROM.",
            "En Juego > Memory Stick, inicia MasterBoy."
        ],

        usage:
            "Selecciona Load ROM, navega hasta la carpeta que contiene tus juegos y pulsa X para cargar una ROM.",

        notes:
            "GameBrew advierte que la etiqueta MasterBoy v2.10 corresponde a una copia reempaquetada; la última versión oficial es la 2.02. No presentes el paquete como una actualización oficial. Usa solo ROMs que tengas derecho a utilizar. GameBrew también informa de un problema conocido con algunos estados guardados; guarda normalmente en el juego y conserva respaldos.",

        version: "2.02 (última versión oficial indicada por GameBrew)",

        author: "Brunni",

        details: [
            {
                title: "Sistemas y formatos",

                description:
                    "MasterBoy admite Game Boy, Super Game Boy y Game Boy Color; el mismo emulador incluye soporte adicional para Master System y Game Gear.",

                items: [
                    "Formatos de ROM listados por GameBrew: .GB, .GBC, .SGB, .CGB y .ZIP.",
                    "El paquete incluye carpetas Roms GBC y Roms SMS; esta tarjeta documenta solo el uso de Game Boy y Game Boy Color."
                ]
            },
            {
                title: "Controles básicos",

                description:
                    "Controles descritos en la documentación de MasterBoy:",

                items: [
                    "Cruceta o stick: navegar por los menús.",
                    "X: seleccionar; Círculo: cancelar.",
                    "L: abrir el menú durante el uso de la aplicación."
                ]
            },
            {
                title: "Referencia de versión",

                description:
                    "La ficha de GameBrew distingue la versión oficial del paquete renombrado como v2.10.",

                items: [
                    "GameBrew indica que la última release oficial es MasterBoy 2.02.",
                    "Consulta la ficha antes de elegir una versión y revisa el contenido del archivo descargado."
                ]
            }
        ]
    },

    website: null,

    downloads: [
        {
            name: "Mirror MEGA",
            url: "https://mega.nz/folder/3Ig3yAjS#Z44jWd0lDRj5a1KO0HxYmg"
        }
    ]
},
// MAME FBA
{
    console: "PSP",

    name: "MAME FBA (Arcade)",

    image: "img/PSP/MAMEFBA.jpg",

    description:
        "Emulador homebrew de arcade para PSP identificado como MAME FBA; carga archivos ROM en formato ZIP.",

    guide: {

        function:
            "El paquete instala el emulador FBA en la PSP y permite explorar juegos arcade compatibles desde su carpeta ROMS.",

        compatibility: {
            PSP: "Aplicación homebrew para PSP; no se especifican modelos ni firmware mínimos."
        },

        requirements: [
            "PSP capaz de ejecutar homebrew.",
            "Memory Stick y PC o lector de tarjetas para transferir el emulador y los archivos ROM."
        ],

        installation: [
            "Descarga y extrae Emulador de MAME FBA.rar.",
            "Copia la carpeta PSP incluida en el archivo a la raíz de la Memory Stick.",
            "En Juego > Memory Stick, inicia PSP PaLL."
        ],

        usage:
            "Coloca las ROMs compatibles en PSP/GAME/FBA/ROMS y abre de nuevo el emulador para seleccionarlas.",

        notes:
            "No se especifican la versión exacta de FBA ni el set de ROM compatible. Las ROMs arcade suelen depender de la versión del emulador; un ZIP válido puede no ser compatible. Usa únicamente ROMs que tengas derecho a utilizar.",

        details: [
            {
                title: "ROMs",

                description:
                    "La guía indica usar archivos .zip dentro de PSP/GAME/FBA/ROMS.",

                items: [
                    "No extraigas el ZIP salvo que el emulador o la documentación del juego lo requieran.",
                    "El formato ZIP por sí solo no garantiza compatibilidad: debe coincidir con el arcade y el set que admite esta versión."
                ]
            },
            {
                title: "Nombre del menú",

                description:
                    "La página se titula MAME FBA, llama FBA a la carpeta del emulador y muestra PSP PaLL en el menú.",

                items: [
                    "PSP PaLL es la etiqueta que aparece en el menú; no es el nombre oficial del emulador."
                ]
            }
        ]
    },

    website: null,

    downloads: [
        {
            name: "Mirror MEGA",
            url: "https://mega.nz/folder/eEYiUQwS#E-o--6N8_Lw_AZIN8YwBww"
        }
    ]
},
// Mega Drive
{
    console: "PSP",

    name: "Mega Drive / Genesis (PicoDrive)",

    image: "img/PSP/MegaDrive.jpg",

    description:
        "PicoDrive 1.92.3 es un emulador homebrew para jugar títulos de Sega Mega Drive (Genesis) en PSP.",

    guide: {

        function:
            "PicoDrive ejecuta ROMs compatibles de Mega Drive desde la Memory Stick.",

        compatibility: {
            PSP: "Aplicación homebrew para PSP; no se especifican modelos ni firmware mínimos."
        },

        requirements: [
            "PSP capaz de ejecutar homebrew.",
            "Memory Stick y PC o lector de tarjetas para transferir el emulador y las ROMs."
        ],

        installation: [
            "Descarga y extrae Picodrive1.92.3.rar.",
            "Copia la carpeta PSP incluida en el archivo a la raíz de la Memory Stick.",
            "En Juego > Memory Stick, inicia Picodrive 1.92."
        ],

        usage:
            "Coloca las ROMs compatibles en PSP/GAME/Picodrive1.92.3/ROMS y abre de nuevo PicoDrive para seleccionarlas.",

        notes:
            "No se detallan los controles ni las extensiones admitidas; se admiten ROMs comprimidas en ZIP o carpetas. Usa únicamente ROMs de juegos que tengas derecho a utilizar.",

        version: "1.92.3",

        details: [
            {
                title: "Juegos y ubicación",

                description:
                    "La guía indica la carpeta ROMS incluida en el directorio del emulador.",

                items: [
                    "Ruta: PSP/GAME/Picodrive1.92.3/ROMS.",
                    "Se indican archivos ZIP y carpetas; no se especifican más extensiones."
                ]
            }
        ]
    },

    website: null,

    downloads: [
        {
            name: "Mirror MEGA",
            url: "https://mega.nz/folder/2BxVGArQ#7VPP-kyuJhmpal5c889LvQ"
        }
    ]
},
// RetroArch PSP
{
    console: "PSP",

    name: "RetroArch Para PSP",

    image: "img/PSP/RETROARCH.jpg",

    description:
        "Frontend multi-emulador para PSP que reúne distintos cores de libretro en una sola aplicación.",

    guide: {

        function:
            "RetroArch permite seleccionar un core compatible y cargar contenido de varios sistemas clásicos desde la Memory Stick.",

        compatibility: {
            PSP: "La documentación incluida corresponde a RetroArch PSP 1.9.13. La disponibilidad, velocidad y compatibilidad varían según el core y el juego."
        },

        requirements: [
            "PSP capaz de ejecutar homebrew.",
            "Memory Stick y PC o lector de tarjetas para transferir RetroArch y los archivos de contenido."
        ],

        installation: [
            "Descarga y extrae RETROARCH.rar.",
            "Copia la carpeta PSP incluida en el archivo a la raíz de la Memory Stick.",
            "Copia el contenido compatible a la carpeta PSP/roms.",
            "En Juego > Memory Stick, inicia retroarch."
        ],

        usage:
            "En RetroArch selecciona un core adecuado para el sistema y luego carga un archivo compatible. Algunos formatos son específicos del core y no funcionan en todos los cores.",

        notes:
            "Esta información corresponde a RetroArch 1.9.13, no a la versión más reciente. La PSP tiene limitaciones de rendimiento y ciertos cores o juegos pueden funcionar lentamente o no ser compatibles. Usa únicamente ROMs y archivos de contenido que tengas derecho a utilizar. La extensión .gb no corresponde a GBA; los juegos de Game Boy Advance suelen usar .gba.",

        version: "PSP 1.9.13",

        details: [
            {
                title: "Cores y sistemas destacados",

                description:
                    "La lista local incluye estos cores y sistemas compatibles:",

                items: [
                    "Gambatte y TGBDual: Game Boy y Game Boy Color; gpSP, mGBA y TempGBA: Game Boy Advance.",
                    "FCEUmm y QuickNES: NES/Famicom; SNES9x 2005 y SNES9x 2005 Plus: SNES.",
                    "PicoDrive: Master System, Mega Drive/Genesis, Sega CD y 32X.",
                    "También se listan Atari 5200, MSX/MSX2, ColecoVision, SG-1000, Intellivision, ZX Spectrum, Atari Lynx, PC Engine/TurboGrafx, Neo Geo Pocket, Doom y otros sistemas."
                ]
            },
            {
                title: "Formatos y carpetas",

                description:
                    "Usa la carpeta PSP/roms. Algunos formatos admitidos son .nes, .sms, .md, .smc, .gb y ZIP.",

                items: [
                    "El formato debe ser admitido por el core seleccionado; un archivo ZIP no garantiza compatibilidad universal.",
                    "Para GBA, utiliza archivos de juego .gba compatibles con el core, no archivos .gb."
                ]
            }
        ]
    },

    website: null,

    downloads: [
        {
            name: "Mirror MEGA",
            url: "https://mega.nz/folder/vdACVDpI#0M1Va6ZFWVQYgeRM3avxZg"
        }
    ]
},
// Sega Master System y Game Gear
{
    console: "PSP",

    name: "Sega Master System y Game Gear (SMS Plus)",

    image: "img/PSP/SegaMasterSystemGameGear.jpg",

    description:
        "SMS Plus PSP 1.5 es un emulador homebrew para jugar títulos de Sega Master System y Game Gear en PSP.",

    guide: {

        function:
            "Carga ROMs compatibles de Master System y Game Gear desde la Memory Stick.",

        compatibility: {
            PSP: "Aplicación homebrew para PSP; no se especifican modelos ni firmware mínimos."
        },

        requirements: [
            "PSP capaz de ejecutar homebrew.",
            "Memory Stick y PC o lector de tarjetas para transferir el emulador y las ROMs."
        ],

        installation: [
            "Descarga y extrae SMSplus.rar.",
            "Copia la carpeta PSP incluida en el archivo a la raíz de la Memory Stick.",
            "En Juego > Memory Stick, abre SMS Plus PSP 1.5."
        ],

        usage:
            "Coloca las ROMs compatibles en PSP/GAME/SMSplus/roms y vuelve a iniciar la aplicación para seleccionarlas.",

        notes:
            "No se detallan los controles ni las extensiones admitidas dentro de los ZIP. La compatibilidad puede depender del formato y de la ROM. Usa únicamente juegos que tengas derecho a utilizar.",

        version: "1.5",

        details: [
            {
                title: "ROMs",

                description:
                    "La guía indica usar archivos .zip dentro de la carpeta roms.",

                items: [
                    "Ruta: PSP/GAME/SMSplus/roms.",
                    "No se especifica si los ZIP deben contener un único archivo ni qué extensiones de ROM se aceptan."
                ]
            },
            {
                title: "Sistemas",

                description:
                    "Esta tarjeta se limita a Master System y Game Gear.",

                items: [
                    "Sega Master System.",
                    "Sega Game Gear."
                ]
            }
        ]
    },

    website: null,

    downloads: [
        {
            name: "Mirror MEGA",
            url: "https://mega.nz/folder/GRoFTB7Z#B0CxwXHPE4fJKDqlFB8aLA"
        }
    ]
},
// Super Nintendo
{
    console: "PSP",

    name: "Super Nintendo (Snes9xTYLcm Mod)",

    image: "img/PSP/SuperNintendo.jpg",

    description:
        "Snes9xTYLcm Mod es un emulador homebrew para jugar títulos de Super Nintendo (SNES) en PSP.",

    guide: {

        function:
            "El emulador carga juegos compatibles de SNES desde la Memory Stick, admite ROMs comprimidas en ZIP y ofrece opciones de rendimiento y visualización.",

        compatibility: {
            PSP: "Aplicación homebrew para PSP; no se especifican modelos ni firmware mínimos para esta variante."
        },

        requirements: [
            "PSP capaz de ejecutar homebrew.",
            "Memory Stick y PC o lector de tarjetas para transferir el emulador y las ROMs."
        ],

        installation: [
            "Descarga y extrae s9xTYLcm_mod.rar.",
            "Copia la carpeta PSP incluida en el archivo a la raíz de la Memory Stick.",
            "Comprueba que la carpeta quede en ms0:/PSP/GAME/s9xTYLcm_mod/.",
            "En Juego > Memory Stick, inicia Snes9xTYLcm Mod 171023."
        ],

        usage:
            "Coloca ROMs de SNES compatibles en ms0:/PSP/GAME/s9xTYLcm_mod/ROMS/ o navega hasta ellas desde el explorador del emulador. En juego, L + R abre el menú; la cruceta y los botones frontales emulan el mando SNES.",

        notes:
            "Usa solo ROMs que tengas derecho a utilizar. El rendimiento depende del juego y de los ajustes: algunos títulos pueden requerir frameskip u otras opciones. La guía incluye además un paquete llamado Emulador Super Nintendo que inicia NesterJ NES Emulator 1.11; ese es un emulador de NES, no de Super Nintendo.",

        version: "Mod 171023",

        details: [
            {
                title: "ROMs",

                description:
                    "Los archivos .nes corresponden a juegos de NES, no de SNES.",

                items: [
                    "Snes9xTYL admite ROMs SNES sin comprimir y comprimidas en ZIP; formatos comunes incluyen .smc y .sfc.",
                    "Coloca el contenido en la carpeta ROMS o selecciónalo desde el explorador del emulador.",
                    "El soporte de ZIP no garantiza que cualquier archivo comprimido sea compatible."
                ]
            },
            {
                title: "Controles",

                description:
                    "Controles del emulador Snes9xTYL:",

                items: [
                    "Cruceta o stick: direcciones; X: A; Círculo: B; Cuadrado: X; Triángulo: Y.",
                    "Start y Select: botones correspondientes del mando SNES.",
                    "L y R: gatillos del mando; L + R: abrir la interfaz del emulador."
                ]
            }
        ]
    },

    website: null,

    downloads: [
        {
            name: "Mirror MEGA",
            url: "https://mega.nz/folder/bVp0QIwS#OFTG06ajaW_sAmhIktJz7w"
        }
    ]
},
// Nintendo 64
{
    console: "PSP",

    name: "Nintendo 64 (Daedalus x64)",

    image: "img/PSP/Nintendo64.jpg",

    description:
        "Daedalus x64 es un emulador homebrew de Nintendo 64 para PSP.",

    guide: {

        function:
            "Carga ROMs compatibles de Nintendo 64 desde la Memory Stick para ejecutarlas en la PSP.",

        compatibility: {
            PSP: "Aplicación homebrew para PSP; no se especifican modelos ni firmware mínimos."
        },

        requirements: [
            "PSP capaz de ejecutar homebrew.",
            "Memory Stick y PC o lector de tarjetas para transferir el emulador y las ROMs."
        ],

        installation: [
            "Descarga y extrae Nintendo 64.rar.",
            "Copia la carpeta PSP incluida en el archivo a la raíz de la Memory Stick.",
            "En Juego > Memory Stick, inicia Daedalus x64."
        ],

        usage:
            "Coloca las ROMs compatibles en PSP/GAME/Nintendo 64/Roms y selecciónalas desde el emulador.",

        notes:
            "La emulación de Nintendo 64 en PSP tiene limitaciones importantes: la velocidad y compatibilidad varían según el juego, y no todos funcionan correctamente. Daedalus x64 utiliza ROMs .v64; usa únicamente juegos que tengas derecho a utilizar. Aunque la página se titula “Super Nintendo 64”, el sistema y emulador descritos son Nintendo 64 y Daedalus x64.",

        details: [
            {
                title: "ROMs y ubicación",

                description:
                    "La guía indica usar la carpeta Roms de la aplicación.",

                items: [
                    "Ruta: PSP/GAME/Nintendo 64/Roms.",
                    "El formato documentado es .v64; revisa la compatibilidad de cada archivo con la versión incluida."
                ]
            }
        ]
    },

    website: null,

    downloads: [
        {
            name: "Mirror MEGA",
            url: "https://mega.nz/folder/WQhG0Bib#laTWLKmvae3j4C7sDFgqjg"
        }
    ]
},
]