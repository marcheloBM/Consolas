const ps2PSxMemCardGen2 = [
//PSxMemCard Gen2 (MMCE)
  {
    console: "PS2",

    name: "PSxMemCard Gen2 (MMCE)",

    image: "img/PS2/psxmemcard-gen2.jpg",

    description:
      "Dispositivo basado en tarjeta microSD que permite almacenar juegos, aplicaciones y archivos para PlayStation 2 mediante la interfaz Memory Card.",

    website: "https://github.com/sd2psXtd/firmware",

    downloads: [
      {
        name: "Firmware Oficial",
        url: "https://github.com/sd2psXtd/firmware/releases",
      },
      {
        name: "Splash Generator",
        url: "https://sd2psxtd.github.io/splashgen/splashgen.html",
      },
      {
        name: "Memory Cards Virtuales",
        url: "https://sd2psx.net/ps2-exploit.html#step-2-place-exploit-memory-card-image-onto-the-microsd-card",
      },
      {
        name: "Memory Card Browser",
        url: "https://sd2psxtd.github.io/memcard_browser/index.html",
      },
      {
        name: "Mega Mirror",
        url: "https://mega.nz/folder/vZwTFbRI#FAp0MFxAycNylvG5y_PUpg",
      },
    ],

    guide: {
      function:
        "Permite utilizar una tarjeta microSD como sistema de almacenamiento para aplicaciones, OPL y otros usos compatibles con PlayStation 2.",

      compatibility: {
        MMCE: "✅ Compatible",
      },

      requirements: [
        "PSxMemCard Gen2 (MMCE)",
        "Cable USB",
        "PC",
        "Tarjeta microSD",
      ],

      installation: [
        "Conectar PSxMemCard Gen2 al PC.",
        "Comprobar la versión de firmware instalada.",
        "Descargar el firmware más reciente.",
        "Copiar el archivo UF2 al dispositivo.",
        "Verificar la actualización.",
      ],

      usage:
        "Permite utilizar almacenamiento moderno mediante microSD directamente desde la Memory Card.",

      notes:
        "Se recomienda mantener siempre actualizado el firmware para obtener mejoras de compatibilidad y rendimiento.",

      version: "Consultar firmware instalado",

      author: "sd2psXtd Team",

      details: [
        {
          title: "Consultar versión instalada",

          description: "Comprobar la versión actual de firmware.",

          items: [
            "Conectar PSxMemCard Gen2 mediante USB.",
            "Encender la consola.",
            "Presionar BT1 + BT2.",
            "Entrar al menú Info.",
            "Mantener pulsado BT2.",
            "Anotar la versión instalada.",
          ],
        },

        {
          title: "Descargar actualización",

          description: "Obtener el firmware más reciente.",

          items: [
            "Abrir la página oficial del proyecto.",
            "Entrar en Releases.",
            "Localizar la versión más reciente.",
            "Descargar el archivo sd2psx.uf2.",
          ],
        },

        {
          title: "Modo actualización",

          description: "Acceder al almacenamiento interno del dispositivo.",

          items: [
            "Desconectar PSxMemCard Gen2.",
            "Mantener presionado BT1.",
            "Conectar el cable USB al PC.",
            "Esperar a que aparezca como unidad USB.",
          ],
        },

        {
          title: "Instalar firmware",

          description: "Copiar el nuevo firmware al dispositivo.",

          items: [
            "Abrir la unidad detectada.",
            "Copiar sd2psx.uf2.",
            "Esperar la transferencia.",
            "El dispositivo se reiniciará automáticamente.",
          ],
        },

        {
          title: "Verificar actualización",

          description: "Comprobar que el proceso finalizó correctamente.",

          items: [
            "Conectar nuevamente el dispositivo.",
            "Abrir el menú Info.",
            "Revisar la versión instalada.",
            "Confirmar que coincide con la descargada.",
          ],
        },
        {
          title: "Personalizar pantalla de inicio",

          description:
            "Crear una imagen Splash personalizada para PSxMemCard Gen2.",

          items: [
            "Abrir Splash Generator.",
            "Seleccionar una imagen compatible.",
            "Configurar la vista previa.",
            "Generar el archivo sd2psXtd descargar en binario (Binary).",
            "Copiar el archivo a la microSD.",
            "Agregar a MemoryCards y dejarlo del mismo nombre que la memory card.",
            "Reiniciar el dispositivo para aplicar los cambios.",
          ],
        },
        {
          title: "Descargar Memory Cards Virtuales",

          description:
            "Instalar imágenes de Memory Card virtuales preconfiguradas desde la web oficial de PSxMemCard Gen2.",

          items: [
            "Abrir la guía oficial de PS2 Exploit.",
            "Descargar la imagen de Memory Card adecuada para la consola.",
            "Extraer los archivos descargados si es necesario.",
            "Conectar la microSD de PSxMemCard Gen2 al PC.",
            "Acceder a la carpeta MemoryCards de la microSD.",
            "Copiar la imagen de Memory Card descargada a dicha carpeta.",
            "Expulsar la microSD de forma segura.",
            "Insertar nuevamente la PSxMemCard Gen2 en la consola.",
            "Verificar que la Memory Card Virtual aparezca correctamente.",
          ],
        },
        {
          title: "Editor de Memory Cards",

          description:
            "Permite administrar, visualizar y modificar Memory Cards virtuales desde el navegador web.",

          items: [
            "Abrir Memory Card Browser.",
            "Cargar una Memory Card virtual existente.",
            "Visualizar el contenido de la tarjeta.",
            "Importar partidas guardadas.",
            "Exportar partidas guardadas.",
            "Eliminar partidas no deseadas.",
            "Renombrar partidas compatibles.",
            "Guardar los cambios realizados.",
            "Copiar la Memory Card actualizada a la microSD.",
          ],
        },

        {
          title: "Ventajas de MMCE",

          description: "Motivos para utilizar este sistema en PS2.",

          items: [
            "Compatible con OPL.",
            "Compatible con PS2BBL.",
            "Compatible con OpenTuna.",
            "Compatible con Free McBoot.",
            "Permite utilizar microSD modernas.",
            "Fácil actualización mediante USB.",
          ],
        },
      ],
    },
  },
]