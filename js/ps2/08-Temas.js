const ps2Temas = [
  //Temas para OPL
  {
    console: "PS2",

    name: "Temas para OPL",

    image: "img/PS2/TemasOPL.jpg",

    description:
      "Guía para instalar temas en Open PS2 Loader desde USB, Memory Card o el disco duro interno de una PS2 FAT.",

    website: null,

    downloads: [
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/fVozRBTB#bKaEZdxyi7rbXdPhvwg9Hw",
      },
    ],

    guide: {
      function:
        "Instala temas para personalizar la interfaz de Open PS2 Loader y permite seleccionar el tema desde las opciones de pantalla de OPL.",

      compatibility: {
        OPL: "Admite selección de tema desde Display Settings.",
        USB: "La guía utiliza una unidad FAT32 con la carpeta THM en la raíz.",
        MemoryCard:
          "Ruta indicada: mc0:/THM/; el espacio limita la cantidad de temas.",
        "Disco duro interno":
          "En PS2 FAT, la guía indica la ruta hdd0:/+OPL/THM/.",
      },

      requirements: [
        "PlayStation 2 con Open PS2 Loader.",
        "Pack de temas OPL extraído.",
        "USB FAT32, Memory Card o disco duro interno compatible para almacenar los temas.",
        "uLaunchELF si se copiarán los temas a una Memory Card o al disco duro interno desde la consola.",
      ],

      installation: [
        "Descargar y extraer el pack; dentro se encuentra la carpeta THM con los temas.",
        "Para USB, copiar la carpeta THM a la raíz del dispositivo.",
        "Para una Memory Card, usar uLaunchELF para copiar las carpetas de temas a mc0:/THM/.",
        "En PS2 FAT con disco duro interno, copiar los temas a hdd0:/+OPL/THM/.",
        "Iniciar OPL, abrir el menú con Start y entrar a Display Settings.",
        "Elegir el tema, confirmar con OK y seleccionar Save Changes.",
      ],

      usage:
        "Después de copiar los temas a la ubicación correspondiente, abre OPL y selecciónalo en Start > Display Settings > Theme. Guarda los cambios para conservar la selección.",

      notes:
        "La guía advierte que en Memory Card normalmente caben solo uno o dos temas. Mantén la estructura de carpetas del pack y comprueba la ruta disponible en tu versión de OPL; las opciones pueden variar entre dispositivos y versiones.",

      version: "Depende de la versión de OPL y del pack",

      author: "MarcheBMPC",

      details: [
        {
          title: "Ubicaciones de instalación",

          description:
            "Copia la carpeta THM en la ubicación correspondiente al dispositivo donde OPL buscará los temas.",

          table: {
            headers: ["Dispositivo", "Ruta"],
            rows: [
              ["USB", "Raíz del dispositivo: THM/"],
              ["Memory Card", "mc0:/THM/"],
              ["Disco duro interno de PS2 FAT", "hdd0:/+OPL/THM/"],
            ],
          },
        },
        {
          title: "Copiar con uLaunchELF",

          description:
            "Para transferir temas desde USB a una Memory Card o al disco duro interno, usa el explorador de archivos de la consola.",

          items: [
            "Abrir el dispositivo de origen en uLaunchELF y localizar la carpeta del tema.",
            "Presionar R1 y elegir Copy.",
            "Abrir la carpeta de destino y presionar R1 > Paste.",
            "En una Memory Card, instala solo los temas que quepan y deja espacio disponible para otros archivos.",
          ],
        },
        {
          title: "Seleccionar el tema en OPL",

          description:
            "Los temas instalados se seleccionan desde las opciones de pantalla de OPL.",

          items: [
            "Presionar Start para abrir el menú de OPL.",
            "Entrar a Display Settings y elegir Theme.",
            "Seleccionar el tema deseado, confirmar con OK y guardar con Save Changes.",
          ],
        },
      ],
    },
  },
]