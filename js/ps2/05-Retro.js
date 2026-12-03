const ps2Retro = [
      //RetroArch PS2
  {
    console: "PS2",

    name: "RetroArch Para PS2",

    image: "img/PS2/RetroArchPS2.jpg",

    description:
      "Interfaz de emulación basada en cores Libretro para ejecutar sistemas clásicos en PlayStation 2.",

    website: "https://www.retroarch.com/platforms.html",

    downloads: [
      {
        name: "Nightly RetroArch PS2",
        url: "https://buildbot.libretro.com/nightly/playstation/ps2/",
      },
      {
        name: "Últimos cores PS2",
        url: "https://buildbot.libretro.com/nightly/playstation/ps2/latest/",
      },
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/uUIUkRYT#AyJT9Mz5BAEt7PsCqEDOtA",
      },
    ],

    guide: {
      function:
        "Carga contenido mediante cores compatibles con Libretro. El core debe corresponder al sistema del juego que quieres ejecutar.",

      compatibility: {
        Consola: "Compilación de RetroArch específica para PlayStation 2.",
        Almacenamiento: "Usa una memoria USB en formato FAT32.",
        Descargas:
          "El Buildbot ofrece compilaciones nightly y cores PS2 por separado; la compatibilidad puede variar entre cores.",
      },

      requirements: [
        "PlayStation 2 con FMCB, FunTuna u otro método para ejecutar homebrew.",
        "Memoria USB FAT32.",
        "RetroArch para PS2, un core compatible con el sistema del juego y contenido propio.",
      ],

      installation: [
        "Descargar y extraer el paquete RetroArch_elf desde el Buildbot de PS2.",
        "Copiar los archivos extraídos a la memoria USB.",
        "Crear una carpeta ROMS y, si se desea, subcarpetas para organizar los juegos por sistema.",
        "Descargar y extraer el core PS2 correspondiente al sistema que se quiere emular.",
      ],

      usage:
        "Ejecuta el ELF de RetroArch, abre Load Content, busca el juego en el USB y selecciona un core compatible con ese sistema.",

      notes:
        "El Buildbot distribuye compilaciones nightly que pueden cambiar o presentar errores. El nombre del ELF puede variar entre paquetes; consulta los archivos incluidos antes de configurar su ruta en OPL.",

      version: "Nightly PS2 (Buildbot)",

      author: "Libretro",

      details: [
        {
          title: "Iniciar desde uLaunchELF u OPL",

          description:
            "Puedes probar el programa directamente desde uLaunchELF o dejarlo disponible en la pestaña Apps de OPL.",

          items: [
            "Para probarlo, abre MASS:/ en uLaunchELF y ejecuta el ELF de RetroArch.",
            "Para OPL, crea conf_apps.cfg en la raíz del USB y agrega una línea como RETROARCH=mass:/APPS/retroarch/raboot.elf.",
            "Ajusta la ruta y el nombre del ELF según dónde hayas copiado los archivos y el nombre que tenga en tu paquete.",
          ],
        },

        {
          title: "Cargar juegos y elegir un core",

          description:
            "RetroArch necesita un core compatible con el sistema al que pertenece cada juego.",

          items: [
            "En RetroArch, selecciona Load Content y busca el juego en el USB.",
            "Cuando lo solicite, selecciona el core adecuado para su sistema (por ejemplo, NES, Atari o Sega).",
            "El Buildbot publica cores PS2 como archivos separados; elige uno compatible y extráelo según su paquete.",
            "Para cerrar el juego y volver al menú, usa SELECT + START y elige Close Content.",
          ],
        },

        {
          title: "Nightly y contenido",

          description:
            "La carpeta principal del Buildbot contiene compilaciones del programa y la carpeta latest ofrece paquetes recientes de cores para PS2.",

          items: [
            "Las compilaciones nightly se actualizan con frecuencia y no equivalen necesariamente a una versión estable.",
            "Comprueba la fecha del paquete y conserva una copia de la configuración que te funcione.",
            "Usa ROMs y contenido que tengas derecho a utilizar.",
          ],
        },
      ],
    },
  },
  //POPSLoader PS1
  {
    console: "PS2",

    name: "POPSLoader para PS1 en PS2",

    image: "img/PS2/POPSLoader.jpg",

    description:
      "Explorador y lanzador de juegos de PS1 para PS2. Usa POPStarter con imágenes VCD; la versión 1.4.x también incluye Ember Beta-2 como opción experimental independiente.",

    website: "https://github.com/NathanNeurotic/POPSLoader",

    downloads: [
      {
        name: "POPSLoader 1.4.4",
        url: "https://github.com/NathanNeurotic/POPSLoader/releases/tag/1.4.4",
      },
      {
        name: "POPSLoader 1.2.3 (POPStarter)",
        url: "https://github.com/NathanNeurotic/POPSLoader/releases/tag/1.2.3",
      },
      {
        name: "Controlador POPStarter para MMCE (test)",
        url: "https://github.com/ps2-mmce/mmceman/releases/tag/popstarter",
      },
      {
        name: "Controlador USB exFAT (BDMAssault)",
        url: "https://github.com/israpps/BDMAssault/releases/latest",
      },
      {
        name: "Controlador MX4SIO (beta)",
        url: "https://github.com/israpps/BDMAssault/releases/tag/mx4sio",
      },
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/DIA31SBD#67YqteIk0aMuJVGq4nq97Q",
      },
    ],

    guide: {
      function:
        "Organiza y ejecuta juegos de PS1 desde POPStarter usando archivos VCD. POPSLoader 1.4.x también incluye Ember Beta-2, un emulador separado que sigue siendo experimental.",

      compatibility: {
        POPStarter:
          "VCD desde USB, MMCE o MX4SIO con el controlador correspondiente.",
        MMCE: "Controlador de prueba; lee el MMCE del puerto 0.",
        MX4SIO: "Controlador Open Beta; usa el adaptador en el puerto 2.",
        "USB exFAT":
          "Requiere los módulos BDMAssault en la carpeta POPSTARTER de la Memory Card.",
        Ember:
          "Componente experimental independiente; su ejecución y guardado no están verificados en una PS2 real.",
      },

      requirements: [
        "PlayStation 2 con un método para ejecutar homebrew, como FMCB, FunTuna u OPL.",
        "Dispositivo de juegos: USB, MMCE o MX4SIO, y sus controladores si corresponden.",
        "Imágenes VCD propias y los componentes POPS de Sony necesarios para POPStarter; no están incluidos.",
      ],

      installation: [
        "Descargar el paquete completo desde la release 1.4.4 y conservar su estructura de carpetas.",
        "Copiar APPS/PS1_POPSLOADER/ al dispositivo utilizado por el lanzador y colocar POPS/ en la raíz del dispositivo de juegos.",
        "Como alternativa para instalar solo la aplicación en una Memory Card, importar PS1_POPSLOADER.psu con un gestor compatible con archivos PSU.",
        "Agregar por separado los componentes POPS de Sony que requiere POPStarter; el paquete no los incluye.",
      ],

      usage:
        "Inicia POPSLOADER.ELF, selecciona un juego de la biblioteca y ejecútalo. Los juegos convertidos para POPStarter se ubican en la carpeta POPS del dispositivo.",

      notes:
        "El repositorio ofrece POPSLoader 1.4.4. Algunos cambios recientes, rutas y controladores no están verificados en una PS2 real; revisa la matriz de compatibilidad antes de depender de ellos.",

      version: "1.4.4",

      author: "NathanNeurotic / POPSLoader",

      details: [
        {
          title: "Convertir juegos y preparar la biblioteca VCD",

          description:
            "POPS-VCD-Manager convierte juegos desde archivos CUE al formato VCD usado por POPStarter.",

          items: [
            "En POPS-VCD-Manager, selecciona Archivo > Convertir juego a VCD y carga el archivo .cue correspondiente.",
            "Crea la carpeta POPS en la raíz del USB, MMCE o MX4SIO y copia allí los archivos .VCD.",
            "Desde el administrador puedes crear VMC para ambos slots e integrar los juegos en la pestaña Apps de OPL.",
            "Si descargas carátulas, copia la carpeta ART o las imágenes generadas al dispositivo donde está la biblioteca.",
            "El administrador también permite crear CHEATS.TXT con opciones como $SAFEMODE, $HDTVFIX y $WIDESCREEN.",
          ],
        },

        {
          title: "Controlador USB exFAT con BDMAssault",

          description:
            "Usa los módulos de BDMAssault para permitir que POPStarter acceda a un USB exFAT.",

          items: [
            "Descarga BDMAssault desde su release y abre READY_TO_USE.",
            "Copia bdm_assault.irx como mc?:/POPSTARTER/usbd.irx.",
            "Copia usbd_bd_assault.irx como mc?:/POPSTARTER/usbhdfsd.irx.",
            "Sustituye ? por la ranura de Memory Card que usa la consola y evita mezclar estos módulos con los de otro dispositivo.",
          ],
        },

        {
          title: "Controlador POPStarter para MMCE",

          description:
            "POPS4MMCE_OPEN_TEST_BUILD001 es un controlador de prueba para acceder a la microSD de un MMCE.",

          items: [
            "Descarga y extrae el paquete desde la release de MMCEMAN.",
            "Copia los dos archivos IRX incluidos en mc?:/POPSTARTER/ de la Memory Card, conservando sus nombres.",
            "Esta configuración permite que POPStarter lea los juegos del MMCE conectado al puerto 0.",
            "Es una compilación de prueba; confirma la compatibilidad con tu configuración antes de usarla como única forma de acceso a los juegos.",
          ],
        },

        {
          title: "Controlador POPStarter para MX4SIO",

          description:
            "BDMAssault publica un paquete Open Beta específico para POPStarter y MX4SIO.",

          items: [
            "Descarga BDMASSAULT_MX4SIO.zip desde la release MX4SIO Open Beta.",
            "Copia los archivos IRX incluidos en mc0:/POPSTARTER/.",
            "Conecta el MX4SIO al puerto 2 de Memory Card (el derecho).",
            "Al ser una beta, puede no funcionar en todas las consolas o adaptadores.",
          ],
        },

        {
          title: "Ember Beta-2: opción experimental",

          description:
            "La versión 1.4.x incorpora Ember aparte de POPStarter. No es necesario usar Ember para ejecutar juegos VCD de POPStarter.",

          items: [
            "Ember necesita un BIOS propio de PlayStation de 512 KiB en EMBER/bios.bin.",
            "El BIOS y las imágenes de juegos no vienen incluidos.",
            "La documentación del proyecto indica que el inicio de juegos, los mandos y la persistencia de VMC no están verificados en hardware real.",
          ],
        },
      ],
    },
  },
  //RETROLauncher
  {
    console: "PS2",

    name: "RETROLauncher",

    image: "img/PS2/RETROLauncher.png",

    description:
      "Launcher gráfico para organizar bibliotecas de juegos retro en PS2 y abrir herramientas como RetroArch, POPStarter, Neutrino, wLaunchELF ISR y OPL.",

    website: "https://github.com/Spaghetticode-Boon-Tobias/RETROLauncher",

    downloads: [
      {
        name: "Código y archivos (ZIP)",
        url: "https://github.com/Spaghetticode-Boon-Tobias/RETROLauncher/archive/refs/heads/main.zip",
      },
      {
        name: "Manual en español (PDF)",
        url: "https://github.com/Spaghetticode-Boon-Tobias/RETROLauncher/blob/main/RETROLauncher%20ESP.pdf",
      },
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/nYIGyBLB#__3vdOUaO83fhVsZ4g92uA",
      },
    ],

    guide: {
      function:
        "Ofrece una interfaz gráfica personalizable para reunir bibliotecas de juegos y acceder a emuladores y aplicaciones de PS2. RETROLauncher organiza y lanza el contenido; no reemplaza los emuladores asociados.",

      compatibility: {
        "Modelo probado":
          "SCPH-77xxx NTSC-J con Matrix Infinity 1.93 y FreeMCBoot 1.8.",
        Dependencias:
          "RetroArch, POPStarter, Neutrino, wLaunchELF ISR y OPL para las funciones correspondientes.",
        Estado:
          "El autor indica pruebas en un solo modelo; el funcionamiento en otras consolas no está confirmado.",
      },

      requirements: [
        "PlayStation 2 con un método para ejecutar homebrew.",
        "RETROLauncher y sus carpetas de datos, conservando la estructura incluida en el ZIP.",
        "Los emuladores o aplicaciones que se quieran iniciar desde el launcher.",
      ],

      installation: [
        "Descargar el ZIP de la rama main; el repositorio no publica releases etiquetadas.",
        "Extraer el archivo y conservar la estructura de la carpeta RETROLauncher.",
        "Iniciar RETROLauncher.elf desde un lanzador homebrew.",
        "Configurar o instalar los emuladores y aplicaciones que se utilizarán desde la interfaz.",
      ],

      usage:
        "Usa la interfaz de RETROLauncher para navegar por las bibliotecas y abrir el programa correspondiente a cada plataforma o aplicación.",

      notes:
        "El README informa que solo se probó en una PS2 SCPH-77xxx NTSC-J con Matrix Infinity 1.93 y FreeMCBoot 1.8. La compatibilidad con otros modelos y configuraciones puede variar.",

      version: "Rama main (sin releases publicadas)",

      author: "Spaghetticode / Boon Tobias",

      details: [
        {
          title: "Qué integra",

          description:
            "RETROLauncher funciona como interfaz y punto de acceso a programas externos para PS2.",

          items: [
            "RetroArch para bibliotecas que usan cores Libretro.",
            "POPStarter para juegos de PS1.",
            "Neutrino para juegos de PS2.",
            "wLaunchELF ISR y OPL para iniciar otras aplicaciones y juegos.",
            "Las configuraciones asociadas siguen dependiendo de cada programa.",
          ],
        },

        {
          title: "Descarga y documentación",

          description:
            "El proyecto ofrece su código y archivos desde la rama principal, además de manuales en varios idiomas.",

          items: [
            "No hay paquetes en la sección GitHub Releases; usa Código y archivos (ZIP) para obtener el contenido del repositorio.",
            "Consulta el manual en español enlazado arriba para revisar las opciones y configuración del launcher.",
            "El enlace de MEGA es un marcador pendiente de reemplazar por un mirror real.",
          ],
        },
      ],
    },
  },
  //DKWDRV
  {
    console: "PS2",

    name: "DKWDRV",

    image: "img/PS2/DKWDRV.png",

    description:
      "Reemplazo unificado del controlador PS1DRV de PS2 para ejecutar juegos de PlayStation 1. Incluye carga desde USB en fase beta, limitada a consolas DECKARD.",

    website: "https://github.com/DKWDRV/DKWDRV",

    downloads: [
      {
        name: "DKWDRV.ELF v1.7.6w",
        url: "https://github.com/DKWDRV/DKWDRV/releases/download/1.7.6w/DKWDRV.ELF",
      },
      {
        name: "Releases y cambios",
        url: "https://github.com/DKWDRV/DKWDRV/releases/latest",
      },
      {
        name: "Mirror MEGA (pendiente)",
        url: "https://mega.nz/folder/SR5VnSJJ#0KRs8HvvD3G4-izAcfEzHA",
      },
    ],

    guide: {
      function:
        "Sustituye el controlador PS1DRV original de PlayStation 2 y ofrece opciones de vídeo, imagen y compatibilidad por juego. También puede cargar juegos PS1 desde USB en consolas DECKARD, función que el proyecto considera beta.",

      compatibility: {
        "Controlador PS1":
          "El mismo ELF está diseñado para consolas PS2 PGIF y DECKARD; la compatibilidad puede variar según el hardware, el juego y los modchips.",
        "Carga USB": "Beta y solo disponible en consolas DECKARD.",
        Estado:
          "El proyecto advierte que DKWDRV sigue en desarrollo y puede presentar errores.",
      },

      requirements: [
        "PlayStation 2 capaz de ejecutar archivos ELF homebrew.",
        "Para iniciar un juego desde disco, tener insertado un disco PS1 válido antes de ejecutar DKWDRV.",
        "Para la carga USB: consola DECKARD y dispositivo USB con juegos preparados en formato BIN/CUE.",
      ],

      installation: [
        "Descargar DKWDRV.ELF desde la release oficial más reciente.",
        "Ejecutar el ELF desde un lanzador homebrew. Para iniciar un juego desde disco, insertar primero un disco PS1 válido.",
        "Para cargar desde USB, crear la estructura DKWDRV/BIN en la raíz y colocar cada juego en su propia carpeta.",
        "Fusionar las pistas BIN de cada juego en un único archivo, conservar el CUE correspondiente y comprobar que ambos nombres coincidan.",
        "Elegir Select USB Game en el menú de DKWDRV para seleccionar un juego.",
      ],

      usage:
        "Ajusta las opciones deseadas y selecciona Run para iniciar el juego. En carga USB, selecciona el juego desde Select USB Game; al resaltar un título puedes usar el botón cuadrado para abrir sus opciones y guardar una configuración por juego.",

      notes:
        "La carga USB está en beta y solo funciona en consolas DECKARD. El README advierte que puede faltar audio XA/CDDA y que los juegos deben estar desfragmentados. Los modchips pueden interferir con el arranque y causar pantalla negra.",

      version: "1.7.6w",

      author: "Proyecto DKWDRV",

      details: [
        {
          title: "Estructura de juegos USB",

          description:
            "Crea una carpeta por juego dentro de DKWDRV/BIN en la raíz de la unidad USB.",

          table: {
            headers: ["Ruta o archivo", "Contenido"],
            rows: [
              ["DKWDRV/BIN/Crash Bandicoot/", "Carpeta individual del juego."],
              [
                "Crash Bandicoot.bin y Crash Bandicoot.cue",
                "Pistas BIN fusionadas; el CUE debe apuntar al BIN con el mismo nombre.",
              ],
              ["CHEATS.TXT", "Archivo opcional de trucos para ese juego."],
            ],
          },
        },

        {
          title: "Formato y limitaciones de USB",

          description:
            "Consulta las limitaciones de la release antes de preparar la biblioteca; la función de carga USB sigue en desarrollo.",

          items: [
            "El README indica unidades FAT32 o exFAT; recomienda FAT32 porque algunos dispositivos pueden no ser reconocidos con exFAT.",
            "Las pistas BIN deben estar fusionadas y usar sectores de 2352 bytes; el archivo CUE es obligatorio.",
            "El proyecto advierte que los juegos deben estar desfragmentados para reducir fallos o bloqueos.",
            "El audio XA/CDDA todavía puede faltar y el cambio de disco no está implementado.",
            "La versión 1.7.6w añade la opción USB Init Delay; si el juego no inicia, revisa el ajuste de demora descrito en la release.",
          ],
        },

        {
          title: "Opciones incluidas",

          description:
            "DKWDRV permite ajustar correcciones y parámetros de imagen y guardarlos para cada juego.",

          items: [
            "Cambio automático de modo de vídeo y opción para forzar uno.",
            "Ajustes de dithering, desplazamiento de pantalla, filtrado y bandas de color.",
            "Opciones de compatibilidad para GPU, HDMI y juegos protegidos.",
            "La disponibilidad de algunas opciones depende de que la consola sea PGIF o DECKARD.",
          ],
        },
      ],
    },
  },
]