const ps3Desinstalar = [
  // Desinstalar HEN
  {
    console: "PS3",
    name: "Desinstalar HEN",
    image: "img/PS3/desinstalar-hen.jpg",

    description:
      "Guía para eliminar HEN de una PlayStation 3 y restaurar la consola a un estado limpio mediante restauración y actualización del sistema.",

    website:
      "https://www.playstation.com/es-cl/support/hardware/ps3/system-software/",

    downloads: [
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/mRRUySZJ#HZCB43qooux9ibJZdZWEKQ",
      },
    ],

    guide: {
      function:
        "Permite eliminar la instalación de HEN y restaurar completamente la consola mediante una reinstalación del firmware.",

      compatibility: {
        HEN: "✅ Compatible",
        OFW: "✅ Compatible",
        HFW: "✅ Compatible",
        USB: "✅ FAT32",
      },

      requirements: [
        "PlayStation 3 con HEN",
        "USB FAT32",
        "Archivo PS3UPDAT.PUP",
      ],

      installation: [
        "Descargar el firmware PS3.",
        "Preparar el USB.",
        "Acceder al Modo Seguro.",
        "Restablecer la consola.",
        "Reinstalar el firmware.",
      ],

      usage:
        "Permite eliminar configuraciones, aplicaciones y modificaciones asociadas a HEN.",

      notes:
        "Se recomienda realizar una copia de seguridad antes de comenzar, ya que el proceso elimina juegos, aplicaciones y configuraciones almacenadas en la consola.",

      version: "Tutorial",
      author: "MarcheBMPC",

      details: [
        {
          title: "Antes de Empezar",
          description: "Preparación recomendada.",

          items: [
            "Respaldar partidas guardadas.",
            "Respaldar juegos PSP.",
            "Respaldar juegos PS1.",
            "Respaldar juegos PS2.",
            "Respaldar juegos PS3.",
          ],
        },

        {
          title: "Descargar Firmware",
          description: "Preparar la actualización.",

          items: [
            "Obtener PS3UPDAT.PUP.",
            "Usar versión compatible.",
            "Guardar el archivo original.",
          ],
        },

        {
          title: "Preparar USB",
          description: "Estructura correcta.",

          items: ["PS3", "UPDATE", "PS3UPDAT.PUP", "USB FAT32"],
        },

        {
          title: "Modo Seguro",
          description: "Acceso a Recovery Mode.",

          items: [
            "Apagar la consola.",
            "Entrar al Modo Seguro.",
            "Conectar mando por USB.",
            "Acceder al menú Recovery.",
          ],
        },

        {
          title: "Restablecer Sistema",
          description: "Eliminar datos almacenados.",

          items: [
            "Opción 5.",
            "Restablecer sistema PS3.",
            "Eliminar contenido instalado.",
            "Volver al estado inicial.",
          ],
        },

        {
          title: "Actualizar Sistema",
          description: "Instalar firmware limpio.",

          items: [
            "Opción 6.",
            "Actualización del sistema.",
            "Detectar USB.",
            "Instalar firmware.",
          ],
        },

        {
          title: "Resultado Final",
          description: "Estado esperado.",

          items: [
            "Consola reiniciada.",
            "Sistema actualizado.",
            "Configuración inicial.",
            "Sin aplicaciones instaladas.",
          ],
        },

        {
          title: "Importante",
          description: "Información adicional.",

          items: [
            "Realizar copia de seguridad antes de comenzar.",
            "Mantener la consola conectada durante la actualización.",
            "No interrumpir el proceso.",
            "Verificar el firmware utilizado.",
          ],
        },

        {
          title: "Tutoriales Relacionados",
          description: "Guías recomendadas.",

          items: [
            "Instalar HEN",
            "Actualizar PS3",
            "Modo Seguro PS3",
            "Recuperar Sistema PS3",
          ],
        },
      ],
    },
  },
]