const pspARK4  = [
    // ARK-4
{
    console: "PSP",

    name: "ARK-4",

    image: "img/PSP/ARK-4.jpg",

    description:
        "Custom Firmware para PSP con soporte de homebrew, plugins y juegos en formatos ISO, CSO y ZSO. Puede ejecutarse como Live CFW o instalarse de forma permanente con cIPL.",

    guide: {

        function:
            "ARK-4 es un Custom Firmware para PSP y ePSP. Esta guía describe la instalación en una PSP; la instalación en PS Vita requiere pasos diferentes.",

        compatibility: {
            "Modelos PSP": "Compatible con PSP-1000, 2000, 3000, Go y Street; el proyecto excluye el modelo Strider2.",
            Firmware: "La documentación de ARK-4 contempla firmware oficial 6.60 y 6.61.",
            Permanencia: "El instalador cIPL ofrece CFW permanente y selecciona la variante adecuada para el modelo."
        },

        requirements: [
            "PSP compatible con ARK-4 y firmware 6.60 o 6.61.",
            "PC y cable USB, o lector de tarjetas para transferir los archivos.",
            "Memory Stick con espacio libre.",
            "Batería cargada y adaptador de corriente conectado durante la instalación.",
            "Copia de seguridad de partidas y archivos importantes."
        ],

        installation: [
            "Descarga y extrae la release v4.20.69 r206 desde GitHub; lee el README incluido antes de instalar.",
            "En una PSP con firmware oficial, copia la carpeta ARK_01234 a PSP/SAVEDATA/ y ARK_Loader a PSP/GAME/.",
            "Abre ARK Loader desde Juego > Memory Stick para iniciar ARK como Live CFW.",
            "Para una instalación permanente, copia ARK_cIPL a PSP/GAME/ y ejecuta el instalador desde el XMB.",
            "Confirma la opción de instalación indicada para tu modelo y espera a que el proceso termine sin apagar ni desconectar la consola.",
            "Reinicia la PSP y comprueba que ARK se cargue sin ejecutar ARK Loader manualmente."
        ],

        usage:
            "Desde ARK puedes ejecutar homebrew, gestionar plugins y usar el lanzador y las funciones incluidas. La disponibilidad de algunas funciones depende del tipo de instalación.",

        notes:
            "El repositorio de ARK-4 fue archivado el 2 de agosto de 2026 y ya no recibe mantenimiento. La release v4.20.69 r206 es la última oficial; su autor enlaza ARK-5 como sucesor. cIPL modifica el arranque de la consola: verifica el modelo, sigue el README de la release y no interrumpas el proceso. Para PSP Vita/ePSP no uses esta guía de instalación para PSP.",

        version: "v4.20.69 r206 (última release oficial)",

        author: "PSP-Archive / JoseAaronLopezGarcia",

        details: [
            {
                title: "Live CFW y CFW permanente",

                description:
                    "La instalación con ARK Loader desde firmware oficial funciona como Live CFW. Para iniciarlo después de cada apagado completo hay que volver a ejecutar el loader.",

                items: [
                    "Para convertirlo en permanente, la documentación del proyecto indica instalar cIPL con ARK_cIPL.",
                    "El instalador cIPL identifica el modelo y ofrece la variante compatible; no fuerces una variante distinta.",
                    "Si ya tienes PRO/ME u otro CFW, sigue la sección de actualización desde CFW del README en lugar de mezclar los pasos de instalación desde OFW."
                ]
            },
            {
                title: "Estado del proyecto",

                description:
                    "El repositorio enlazado corresponde al archivo de ARK-4 y conserva su última release oficial.",

                items: [
                    "Lee el changelog y confirma que el archivo descargado corresponda a v4.20.69 r206.",
                    "El proyecto sucesor anunciado por el autor es <a href=\"https://github.com/PSP-Arkfive/ARK-5\" target=\"_blank\" rel=\"noopener noreferrer\">ARK-5</a>."
                ]
            }
        ]
    },

    website: "https://github.com/PSP-Archive/ARK-4",

    downloads: [
        {
            name: "Mirror MEGA",
            url: "https://mega.nz/folder/mIgDHRQa#biyYe0i1UU9GjVkCBhtHYQ"
        },
        {
            name: "GitHub Releases",
            url: "https://github.com/PSP-Archive/ARK-4/releases"
        }
    ]
},
]