const pspTemas = [
    // Temas PSP
{
    console: "PSP",

    name: "Temas PSP (PTF y CTF)",

    image: "img/PSP/Temas.jpg",

    description:
        "Colección de temas visuales para personalizar el menú XMB de PSP, incluidos temas PTF y temas CTF para CXMB.",

    guide: {

        function:
            "Los temas PTF se aplican desde los ajustes de tema de la PSP. Los temas CTF requieren CXMB y un Custom Firmware compatible.",

        compatibility: {
            PSP: "PTF: compatibilidad según el firmware. CTF: requiere CFW compatible con la versión de CXMB y con el tema."
        },

        requirements: [
            "PSP y Memory Stick.",
            "PC o lector de tarjetas para copiar los temas.",
            "Para temas CTF: Custom Firmware compatible con CXMB."
        ],

        installation: [
            "Descarga y extrae Temas.rar.",
            "Copia los archivos de tema a ms0:/PSP/THEME/; crea la carpeta si no existe.",
            "Para temas PTF, omite la instalación del plugin y selecciónalos desde Ajustes > Ajustes de tema > Tema.",
            "Para temas CTF, instala una versión de CXMB compatible con tu CFW en ms0:/seplugins/cxmb/ y añade ms0:/seplugins/cxmb/cxmb.prx 1 a una línea nueva de ms0:/seplugins/vsh.txt.",
            "Conserva las entradas existentes de vsh.txt. Activa cxmb.prx para VSH desde Recovery y reinicia el VSH; después selecciona el tema desde Ajustes de tema."
        ],

        usage:
            "Abre Ajustes > Ajustes de tema > Tema, selecciona el tema disponible y aplícalo.",

        notes:
            "Haz una copia de seguridad de la Memory Stick y de vsh.txt antes de añadir plugins. No sobrescribas seplugins ni habilites uvc.prx para instalar temas: UVC no es necesario para CXMB. Evita temas que modifiquen directamente flash0; no se confirma la compatibilidad de cada tema con todos los CFW.",

        details: [
            {
                title: "Diferencia entre PTF y CTF",

                description:
                    "Los temas CTF requieren CXMB; los temas PTF se instalan de otra manera.",

                items: [
                    "PTF: normalmente se copia a ms0:/PSP/THEME/ y se aplica desde los ajustes de tema, sin CXMB.",
                    "CTF: requiere CXMB activo y compatible con el CFW instalado.",
                    "Comprueba la extensión del archivo y las instrucciones incluidas con cada tema."
                ]
            },
            {
                title: "Plugin CXMB",

                description:
                    "CXMB se carga como plugin VSH para mostrar los temas CTF.",

                items: [
                    "La línea de vsh.txt debe ser ms0:/seplugins/cxmb/cxmb.prx 1.",
                    "uvc.prx no es requisito de CXMB ni de los temas.",
                    "No reemplaces vsh.txt ni actives plugins que no necesites."
                ]
            }
        ]
    },

    website: null,

    downloads: [
        {
            name: "Mirror MEGA",
            url: "https://mega.nz/folder/HAgQzRKR#ZeQTDuSy_coRFMtFpUMXeg"
        }
    ]
},
]