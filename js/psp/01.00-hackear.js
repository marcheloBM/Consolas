const pspHackear = [
    // Hack Permanente PSP
{
    console: "PSP",

    name: "Hack Permanente PSP (PRO-C2 + Infinity)",

    image: "img/PSP/HackPermanente.jpg",

    description:
        "Instala PRO-C2 e Infinity 2.0.3 para iniciar el Custom Firmware automáticamente, incluso después de apagar completamente la PSP.",

    guide: {

        function:
            "Infinity hace persistente un Custom Firmware compatible. Esta guía describe la instalación de PRO-C2 con Infinity 2.0.3.",

        compatibility: {
            "PSP-1000/2000/3000/Street": "Infinity 2.0.3 admite estos modelos con firmware 6.60 o 6.61.",
            "PSP Go": "Compatible; utiliza los archivos de la carpeta pspgo del paquete Infinity.",
            "Firmware": "El método documentado requiere firmware oficial 6.60 o 6.61."
        },

        requirements: [
            "PSP con firmware oficial 6.60 o 6.61.",
            "PC y cable USB, o lector de tarjetas para copiar los archivos.",
            "Batería cargada y adaptador de corriente conectado durante la instalación.",
            "Paquete PRO-C2 e Infinity 2.0.3; selecciona los archivos estándar o PSP Go según el modelo."
        ],

        installation: [
            "Respalda partidas y archivos importantes. Si tienes un hack o una versión antigua de Infinity, confirma cómo retirarla antes de continuar.",
            "Extrae el paquete PRO-C2 y copia PROUPDATE a PSP/GAME/ de la Memory Stick.",
            "Ejecuta PROUPDATE desde Juego > Memory Stick para instalar PRO-C2.",
            "Copia el EBOOT.PBP de Infinity 2.0.3 al directorio PSP/GAME/UPDATE/. Para PSP Go, usa los archivos de la carpeta pspgo; para los demás modelos, usa standard.",
            "Ejecuta Infinity desde Juego > Memory Stick para instalarlo.",
            "Abre Infinity otra vez y selecciona PRO CFW by Coldbird como el Custom Firmware que debe cargar al iniciar.",
            "Reinicia completamente la PSP y revisa el menú VSH para confirmar que el CFW se activa automáticamente."
        ],

        usage:
            "Después de configurarlo, Infinity carga PRO-C2 al encender la consola, sin ejecutar FastRecovery tras cada apagado completo.",

        notes:
            "Instala primero el CFW compatible, luego Infinity y vuelve a abrir Infinity para seleccionar el CFW. No repitas PROUPDATE salvo que las instrucciones incluidas en tu paquete lo indiquen. Una instalación incorrecta o archivos de otro modelo/firmware pueden dejar la consola inutilizable. Infinity se puede retirar reflasheando el firmware; no es una modificación irreversible.",

        version: "PRO-C2 + Infinity 2.0.3",

        author: "PRO Team / DaveeFTW",

        details: [
            {
                title: "Archivos por modelo",

                description:
                    "Infinity distribuye contenido separado para modelos PSP estándar y PSP Go.",

                items: [
                    "PSP-1000, PSP-2000, PSP-3000 y PSP Street: usa la carpeta standard.",
                    "PSP Go: usa la carpeta pspgo.",
                    "No mezcles archivos de ambas carpetas; sigue el README de la versión descargada."
                ]
            },
            {
                title: "Descargas y documentación",

                description:
                    "El repositorio de Infinity es la fuente del desarrollador. PRO-C2 está disponible desde el espejo indicado en Descargas.",

                items: [
                    "Antes de instalar, lee el README de Infinity y confirma que la consola esté en firmware 6.60 o 6.61.",
                    "El enlace MEGA de PRO-C2 es un espejo, no una descarga alojada por el desarrollador.",
                    "Si ya tienes Infinity anterior a 2.0, el README del autor indica desinstalarla primero con Chronoswitch 7 o posterior."
                ]
            }
        ]
    },

    website: "https://github.com/DaveeFTW/Infinity",

    downloads: [
        {
            name: "Mirror MEGA",
            url: "https://mega.nz/folder/7c5FwKLR#tdEqfRuInhfUYxXUro6Czg"
        },
        {
            name: "GitHub Releases",
            url: "https://github.com/DaveeFTW/Infinity"
        }
    ]
},
]