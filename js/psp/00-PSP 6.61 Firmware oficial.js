const pspFirmwareOficial = [
    // Firmware Oficial PSP (OFW)
{
    console: "PSP",

    name: "Firmware Oficial PSP (OFW)",

    image: "img/PSP/FirmwareOficial.jpg",

    description:
        "Guía para instalar el firmware oficial de PSP, versión 6.61, desde una Memory Stick o el almacenamiento de PSP Go.",

    guide: {

        function:
            "Instala o reinstala el sistema oficial de PSP. La versión 6.61 es la última actualización publicada para la familia PSP.",

        compatibility: {
            "PSP-1000/2000/3000": "Compatible; usa un archivo de actualización íntegro y para PSP.",
            "PSP Go": "Compatible; usa la Memory Stick Micro o el almacenamiento interno.",
            "PSP Street": "Compatible con el procedimiento de actualización oficial."
        },

        requirements: [
            "PSP con batería cargada y adaptador de corriente conectado.",
            "PC y cable USB, o lector de tarjetas para copiar el archivo.",
            "Memory Stick con espacio libre; PSP Go también puede usar su almacenamiento interno.",
            "Archivo oficial de actualización PSP 6.61 (EBOOT.PBP)."
        ],

        installation: [
            "Descarga y extrae el archivo de actualización; comprueba que el nombre sea EBOOT.PBP.",
            "En la unidad de la PSP, crea la carpeta PSP/GAME/UPDATE si todavía no existe.",
            "Copia EBOOT.PBP dentro de PSP/GAME/UPDATE/.",
            "Desconecta la PSP de forma segura y ve a Juego > Memory Stick (o Almacenamiento del sistema en PSP Go).",
            "Inicia Actualización de PSP ver. 6.61 y sigue las instrucciones en pantalla; no apagues ni desconectes la consola."
        ],

        usage:
            "Al finalizar la instalación, revisa Ajustes > Ajustes del sistema > Información del sistema para confirmar la versión instalada.",

        notes:
            "La página específica de firmware PSP de Sony ya no está disponible; el enlace oficial lleva al centro general de soporte de PlayStation. El archivo MEGA es un espejo de esta web, no una descarga oficial de Sony. Si la consola tiene CFW, verifica primero la compatibilidad con ese CFW y el modelo; Chronoswitch es una herramienta de downgrade, no un requisito para una actualización normal a 6.61.",

        version: "6.61 (última versión oficial)",

        author: "Sony Interactive Entertainment",

        details: [
            {
                title: "Descargas y procedencia",

                description:
                    "Sony ya no publica el archivo PSP en una página de soporte específica accesible. Usa los enlaces distinguiendo el soporte oficial del espejo de terceros.",

                items: [
                    "El centro de soporte enlazado como Web Oficial es la página general de PlayStation, no aloja el firmware PSP.",
                    "Verifica que el archivo descargado desde el espejo MEGA sea EBOOT.PBP del firmware PSP 6.61.",
                    "Chronoswitch se enlaza por separado para los casos de downgrade; consulta sus instrucciones y compatibilidad antes de usarlo."
                ]
            },
            {
                title: "Actualizar una PSP con CFW",

                description:
                    "Una actualización oficial puede quitar o dejar inutilizable el CFW. No la ejecutes sin comprobar antes el método adecuado para tu modelo y versión.",

                items: [
                    "Haz una copia de seguridad de las partidas y archivos importantes.",
                    "No uses Chronoswitch para una actualización normal: está destinado a cambiar a una versión anterior del firmware.",
                    "Si tu objetivo es volver a firmware oficial desde un CFW, sigue una guía específica para tu modelo y estado de la consola."
                ]
            }
        ]
    },

    website: null,

    downloads: [
        {
            name: "Mirror MEGA",
            url: "https://mega.nz/folder/OAp01LyB#2iME8GWTOBWEYPK69_OawQ"
        }
    ]
},
]