const ps2FreeDVDBoot = [
      //PS2 FreeDVDBoot
  {
    console: "PS2",

    name: "FreeDVDBoot",

    image: "img/PS2/freedvdboot.png",

    description:
      "Exploit para PlayStation 2 que permite ejecutar uLaunchELF y aplicaciones homebrew desde un DVD grabado sin modificar la consola.",

    website: "https://github.com/CTurt/FreeDVDBoot",

    downloads: [
      {
        name: "GitHub Releases",
        url: "https://github.com/CTurt/FreeDVDBoot/releases",
      },
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/OJQ3wJwT#NVGgoTWrqUyf_ILKqDQ5zw",
      },
    ],

    guide: {
      function:
        "Aprovecha una vulnerabilidad del reproductor DVD de PlayStation 2 para iniciar uLaunchELF y otras aplicaciones homebrew.",

      compatibility: {
        USB: "✅ Compatible",

        MX4SIO: "✅ Compatible",

        MMCE: "✅ Compatible",

        FAT32: "✅ Compatible",

        exFAT: "⚠️ Solo para aplicaciones compatibles",
      },

      requirements: [
        "DVD grabable",
        "Pendrive FAT32(Preferencia) o exFAT",
        "Consola compatible",
      ],

      installation: [
        "Verificar compatibilidad de la consola.",
        "Descargar la ISO correcta.",
        "Grabar la ISO en un DVD.",
        "Insertar el DVD en la consola.",
        "Ejecutar uLaunchELF.",
      ],

      usage:
        "Permite ejecutar aplicaciones homebrew temporalmente sin instalar ningún exploit permanente.",

      notes:
        "Se recomienda grabar el DVD a la velocidad más baja posible para obtener mejor compatibilidad.",

      version: "Actual",

      author: "CTurt",

      details: [
        {
          title: "Comprobar compatibilidad",

          description:
            "Verificar que la consola sea compatible con FreeDVDBoot.",

          items: [
            "Abrir el navegador de PS2.",
            "Presionar TRIÁNGULO.",
            "Anotar la versión del reproductor DVD.",
            "Comparar con la lista de compatibilidad oficial.",
          ],
        },

        {
          title: "Preparar el DVD",

          description: "Grabar correctamente la imagen.",

          items: [
            "Abrir UltraISO o software similar.",
            "Seleccionar la ISO correspondiente.",
            "Grabar a velocidad baja.",
            "Finalizar el disco.",
          ],
        },

        {
          title: "Preparar USB",

          description: "Configuración recomendada.",

          items: [
            "Formatear a FAT32.",
            "Copiar aplicaciones homebrew.",
            "Conectar USB a PS2.",
          ],
        },

        {
          title: "Iniciar FreeDVDBoot",

          description: "Arranque del exploit.",

          items: [
            "Insertar el DVD grabado.",
            "Abrir desde el navegador si es necesario.",
            "Esperar carga de uLaunchELF.",
          ],
        },
      ],
    },
  },
]