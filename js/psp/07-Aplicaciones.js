const pspAplicaciones = [
// Juegos de PS1 en PSP
{
    console: "PSP",

    name: "Juegos de PS1 en PSP (PSX2PSP)",

    image: "img/PSP/PSX2PSP.jpg",

    description:
        "Convierte una imagen de un juego propio de PlayStation 1 a EBOOT.PBP para ejecutarla en una PSP compatible.",

    guide: {

        function:
            "PSX2PSP convierte imágenes de juegos de PS1 en el formato EBOOT.PBP que utiliza la PSP para los juegos de PS1.",

        compatibility: {
            PSP: "Para ejecutar EBOOT.PBP creados con PSX2PSP normalmente se necesita un Custom Firmware compatible; el funcionamiento depende del modelo, firmware y juego."
        },

        requirements: [
            "PC con Windows para ejecutar PSX2PSP; se menciona compatibilidad con Windows 7, 8, 8.1 y 10.",
            "Imagen de un disco de PS1 que tengas derecho a utilizar, en formato ISO, BIN o IMG.",
            "PSP, Memory Stick y cable USB o lector de tarjetas.",
            "Custom Firmware compatible para ejecutar el EBOOT.PBP convertido."
        ],

        installation: [
            "Descarga y extrae PSX2PSP; ejecuta PSX2PSP.exe.",
            "En Options, configura y guarda la carpeta de salida para los EBOOT.PBP.",
            "En Convert menu, selecciona la imagen de tu propio juego de PS1. Si quieres, configura ICON0.PNG y PIC1.PNG antes de convertir.",
            "Pulsa Convert y espera a que se cree el EBOOT.PBP y la carpeta del juego.",
            "Copia la carpeta generada a PSP/GAME/ en la Memory Stick.",
            "Desconecta la PSP de forma segura y busca el juego en Juego > Memory Stick."
        ],

        usage:
            "Inicia el título desde Juego > Memory Stick. La compatibilidad y el rendimiento dependen del juego, el modelo y la configuración de POPS/CFW.",

        notes:
            "Usa solo copias de juegos que tengas derecho a utilizar; la tarjeta no proporciona juegos ni imágenes de disco. PSX2PSP es una herramienta antigua: no se confirma su compatibilidad con versiones actuales de Windows. Respalda tus archivos y verifica compatibilidad antes de convertir o instalar.",

        version: "PSX2PSP 1.4.2",

        details: [
            {
                title: "Archivos de entrada y salida",

                description:
                    "Convierte una imagen de disco a un EBOOT.PBP ejecutable desde el menú de PSP.",

                items: [
                    "Formatos de entrada mencionados: ISO, BIN e IMG.",
                    "El resultado se organiza en una carpeta de juego bajo PSP/GAME/ y contiene EBOOT.PBP.",
                    "La opción Customize PBP permite asignar imágenes como ICON0.PNG y PIC1.PNG."
                ]
            },
            {
                title: "Compatibilidad y uso autorizado",

                description:
                    "La creación del archivo no garantiza que todos los juegos funcionen en cada PSP.",

                items: [
                    "Comprueba los requisitos de firmware y CFW de tu consola.",
                    "Para juegos multidisco, consulta una guía específica para esos títulos.",
                    "No descargues ni compartas imágenes de juegos comerciales sin autorización.",
                ]
            }
        ]
    },

    website: null,

    downloads: [
        {
            name: "Mirror MEGA",
            url: "https://mega.nz/folder/jJ5CzLZY#bXyWpLoLCmgppMu6uxQkqg"
        }
    ]
},

// Partidas de PS1 entre PSP y PC
{
    console: "PSP",

    name: "Partidas de PS1 entre PSP y PC (CWCheat)",

    image: "img/PSP/SaveDataPS1PSP.png",

    description:
        "Importa y exporta tarjetas virtuales de juegos de PS1 entre PSP y PC usando archivos .MCR y CWCheat.",

    guide: {

        function:
            "La guía convierte formatos de tarjeta de memoria usados en PC a .MCR para cargarlos en POPS, y exporta desde PSP tarjetas .MCR para usarlas en PC.",

        compatibility: {
            PSP: "Requiere un Custom Firmware compatible y CWCheat con su módulo POPS habilitado; la compatibilidad depende del firmware y del juego."
        },

        requirements: [
            "PSP con Custom Firmware compatible y CWCheat configurado para juegos PS1/POPS.",
            "PC con PSXMemTool para convertir entre .MCR y los formatos de tarjeta admitidos por cada emulador.",
            "Cable USB o lector de tarjetas para transferir los archivos.",
            "Una copia de seguridad de las tarjetas virtuales y partidas originales."
        ],

        installation: [
            "Respalda primero las tarjetas virtuales y partidas que ya utilizas.",
            "Para pasar una partida de PC a PSP, convierte el archivo de tarjeta al formato .MCR con PSXMemTool.",
            "Renombra el archivo con el ID del juego y el sufijo del slot, por ejemplo <ID_DEL_JUEGO>-0.MCR; confirma el ID exacto del título.",
            "Copia el archivo .MCR a ms0:/seplugins/cwcheat/mc/; crea la carpeta mc si no existe.",
            "Inicia el juego de PS1 y abre CWCheat en POPS. En Manage memory cards, carga la tarjeta 1 o 2 desde Memory Stick.",
            "Para exportar de PSP a PC, usa Save memorycard 1 o 2 to Memory Stick en CWCheat y convierte el .MCR exportado si el emulador de PC requiere otro formato."
        ],

        usage:
            "En CWCheat, elige la operación de carga o exportación correspondiente a la tarjeta virtual 1 o 2. Abre el menú de POPS después de desaparecer el logo rojo de PlayStation; el momento puede variar según la versión.",

        notes:
            "La compatibilidad con todas las versiones de CFW, CWCheat o POPS no está confirmada. Un ID de juego o sufijo incorrecto puede impedir que se detecte la tarjeta. No sobrescribas archivos originales: conserva copias de seguridad y confirma que la tarjeta cargada corresponde al juego correcto.",

        details: [
            {
                title: "De PC a PSP",

                description:
                    "Los emuladores de PC pueden guardar tarjetas en formatos distintos; CWCheat carga desde la Memory Stick archivos .MCR nombrados para el juego y slot correspondientes.",

                items: [
                    "Convierte el formato de origen a .MCR con PSXMemTool antes de copiarlo.",
                    "Ruta indicada: ms0:/seplugins/cwcheat/mc/.",
                    "En Manage memory cards, selecciona Load memorycard 1 from Memory Stick o Load memorycard 2 from Memory Stick."
                ]
            },
            {
                title: "De PSP a PC",

                description:
                    "CWCheat permite guardar una tarjeta virtual de POPS como archivo en la Memory Stick.",

                items: [
                    "Selecciona Save memorycard 1 to Memory Stick o Save memorycard 2 to Memory Stick.",
                    "Convierte el .MCR exportado a un formato compatible con el emulador de PC, si hace falta.",
                    "El documento también menciona .VMP y una herramienta de conversión VMP a MCR; revisa su compatibilidad antes de usarla."
                ]
            }
        ]
    },

    website: null,

    downloads: [
        {
            name: "Mirror MEGA",
            url: "https://mega.nz/folder/KBAiERrA#mnx4TEm-aDJnT_Qi-09rOw"
        }
    ]
},
]