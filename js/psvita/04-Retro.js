const psvitaRetro = [
  // Capcom Play System 3
  {
    console: "PS Vita",

    name: "Capcom Play System 3 (CPS3)",

    image: "img/PSVita/CapcomPlaySystem3.jpg",

    description:
      "Emulador especial de FinalBurn Neo preparado para ejecutar juegos CPS3 a velocidad completa en PS Vita.",

    guide: {
      function:
        "Este frontend ejecuta juegos de la placa arcade Capcom CPS3 desde archivos compatibles de ROM, con optimizaciones para el procesador SH-2 y pantalla panorámica.",

      compatibility: {
        "PS Vita":
          "Requiere HENkaku/CFW y el paquete CPS3 de FinalBurn Neo para Vita.",
        Formato:
          "El proyecto actual usa una compilación basada en RetroArch y puede requerir que los archivos de ROM y BIOS estén organizados según el paquete.",
      },

      requirements: [
        "PS Vita con HENkaku/CFW.",
        "VitaShell u otro instalador compatible.",
        "Espacio libre para el emulador y los archivos de ROM.",
        "ROMs y BIOS que tengas derecho a usar.",
      ],

      installation: [
        "Descarga la compilación de CPS3 desde GitHub Releases o el Mirror MEGA y transfiérela a la consola.",
        "Extrae el paquete como indique su README y copia la carpeta app a la raíz ux0:",
        "Abre el emulador desde LiveArea, coloca las ROMs autorizadas en la carpeta indicada y inicia el juego compatible.",
      ],

      usage:
        "Busca el juego CPS3 compatible en el menú del emulador y selecciónalo. El build actual puede usar una versión incluida de RetroArch y ajustes de pantalla compatibles.",

      notes:
        "El release oficial listado actualmente es v1.22.2-cps3.1-rc1 y está marcado como release candidate. Haz una copia de seguridad antes de modificar archivos y usa únicamente ROMs, BIOS y datos obtenidos legalmente.",

      version: "v1.22.2-cps3.1-rc1",

      author: "frangarcj / FBNeo",

      details: [
        {
          title: "Instalación actual",

          description:
            "La compilación actual está basada en RetroArch y distribuye una carpeta app.",

          items: [
            "Descarga el paquete desde GitHub Releases o el Mirror MEGA.",
            "Lee el README.txt incluido antes de copiar archivos.",
            "Extrae el paquete y copia la carpeta app a la raíz ux0:, sin mezclar archivos de otra versión.",
            "Abre la aplicación CPS3 desde LiveArea.",
          ],
        },
        {
          title: "Agregar ROMs compatibles",

          description:
            "Las ROMs deben coincidir con los archivos reconocidos por FBNeo CPS3.",

          items: [
            "Coloca las ROMs autorizadas en la ubicación indicada por el README del paquete.",
            "No renombres ni modifiques los datos sin saber qué archivos exige el juego.",
            "Comprueba que el juego corresponde a una placa CPS3 compatible.",
            "Usa únicamente BIOS y ROMs que poseas o que estén disponibles legalmente.",
          ],
        },
        {
          title: "Estado de la compilación",

          description:
            "El build CPS3 actual incorpora optimizaciones SH-2 y pantalla panorámica.",

          items: [
            "El proyecto indica ejecución a velocidad completa de CPS3 en PS Vita.",
            "La versión publicada está marcada como release candidate.",
            "Si un juego no aparece o no inicia, confirma el nombre de los archivos, la ruta y la compatibilidad.",
            "Consulta una versión estable o actualizada antes de reemplazar una instalación que ya funciona.",
          ],
        },
      ],
    },

    website: null,

    downloads: [
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/WVZHmAJa#_9k9sLKxlUpOHj57xtyH5A",
      },
    ],
  },
  // Flycast - Dreamcast
  {
    console: "PS Vita",

    name: "Flycast (Dreamcast)",

    image: "img/PSVita/DREAMCAST.jpg",

    description:
      "Emulador de Sega Dreamcast y sistemas arcade compatibles para PS Vita y PS TV.",

    guide: {
      function:
        "Flycast permite ejecutar juegos de Sega Dreamcast, Naomi, Naomi 2 y Atomiswave desde archivos compatibles almacenados en la consola.",

      compatibility: {
        "PS Vita":
          "Requiere HENkaku/CFW, kubridge y una versión compatible de Flycast.",
        "PS TV":
          "Puede funcionar según el modelo, la configuración de almacenamiento y la compatibilidad del juego.",
      },

      requirements: [
        "PS Vita o PS TV con HENkaku/CFW.",
        "VitaShell u otro instalador compatible.",
        "kubridge en la versión compatible indicada por Flycast.",
        "BIOS y juegos obtenidos legalmente.",
        "Espacio libre suficiente para el emulador y las imágenes de juego.",
      ],

      installation: [
        "Descarga Flycast desde GitHub Releases o el Mirror MEGA y transfiérelo a la consola.",
        "Instala flycast.vpk con VitaShell y asegúrate de instalar una versión compatible de kubridge.",
        "Coloca los datos y juegos compatibles en las rutas indicadas por el proyecto y abre Flycast.",
      ],

      usage:
        "Abre Flycast, selecciona la opción de carga de juegos y elige una imagen compatible; configura los ajustes solo si son necesarios.",

      notes:
        "Flycast necesita kubridge y puede requerir archivos de sistema. No descargues BIOS o juegos comerciales sin autorización. La versión 1.1 desactiva las portadas por defecto; habilítalas solo si tienes pocas ROMs, ya que con muchas puede causar inestabilidad por memoria.",

      version: "1.1",

      author: "Rinnegatamante / flyinghead",

      details: [
        {
          title: "Instalación",

          description:
            "Instala el VPK y verifica que kubridge sea compatible con tu instalación.",

          items: [
            "Descarga el paquete Flycast desde GitHub Releases o el Mirror MEGA.",
            "Transfiere flycast.vpk a la consola por USB o FTP.",
            "Instala el VPK desde VitaShell.",
            "Instala una versión compatible de kubridge y reinicia la consola si las instrucciones oficiales lo solicitan.",
            "Abre Flycast desde LiveArea.",
          ],
        },
        {
          title: "Datos y rutas",

          description:
            "El proyecto organiza archivos de datos y juegos dentro de ux0:data/flycast.",

          items: [
            "Coloca los datos del sistema obtenidos legalmente en ux0:data/flycast/data/.",
            "Puedes guardar juegos compatibles en ux0:data/flycast/.",
            "Consulta el README de la versión instalada si cambia una ruta o se requieren directorios adicionales.",
            "No descargues BIOS ni ROMs protegidas sin autorización.",
          ],
        },
        {
          title: "Cargar y configurar juegos",

          description:
            "Flycast puede mostrar los juegos desde las rutas configuradas.",

          items: [
            "Abre Flycast y espera a que cargue el navegador de archivos.",
            "Busca una imagen compatible con el sistema y selecciónala.",
            "Ajusta opciones de entrada o video solo si el juego no funciona correctamente.",
            "La compatibilidad puede variar según el juego, la memoria disponible y la versión de Flycast.",
            "Si el emulador se vuelve inestable, prueba con Fast GDRom Load desactivado o con menos contenido cargado.",
          ],
        },
        {
          title: "Recomendaciones",

          description:
            "La versión actual incluye mejoras y advertencias de rendimiento específicas.",

          items: [
            "La versión 1.1 incorpora Fast GDRom Load, que puede acelerar la carga pero causar problemas en algunos juegos.",
            "Las portadas están desactivadas por defecto; habilitarlas con una biblioteca grande puede causar inestabilidad por las limitaciones de memoria.",
            "Haz una copia de seguridad de los datos importantes antes de actualizar Flycast o kubridge.",
            "Usa solamente juegos y BIOS que tengas derecho a utilizar.",
          ],
        },
      ],
    },

    website: "https://github.com/Rinnegatamante/flycast-vita",

    downloads: [
      {
        name: "GitHub Releases",
        url: "https://github.com/Rinnegatamante/flycast-vita/releases",
      },
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/zVQTUBqZ#OOrArgFkMoQ26s7-TTGOqA",
      },
    ],
  },
  // Emu4Vita++
  {
    console: "PS Vita",

    name: "Emu4Vita++",

    image: "img/PSVita/Emu4Vita.jpg",

    description:
      "Frontend de PS Vita basado en núcleos Libretro que reúne emuladores de consolas, arcade y sistemas clásicos.",

    guide: {
      function:
        "Emu4Vita++ ofrece un navegador de ROMs y permite elegir entre varios núcleos Libretro para ejecutar sistemas compatibles.",

      compatibility: {
        "PS Vita": "Requiere HENkaku/CFW y una versión compatible del VPK.",
        "PS TV":
          "La compatibilidad depende del núcleo, los controles y los datos disponibles.",
      },

      requirements: [
        "PS Vita o PS TV con HENkaku/CFW.",
        "VitaShell u otro instalador compatible.",
        "ROMs, BIOS y datos obtenidos legalmente.",
        "Espacio disponible para guardados, BIOS y portadas.",
      ],

      installation: [
        "Descarga Emu4Vita++ v0.81 desde GitHub Releases o el Mirror MEGA.",
        "Transfiérelo por USB o FTP e instálalo con VitaShell.",
        "Abre Emu4Vita++, elige el núcleo y navega hasta tus ROMs autorizadas.",
      ],

      usage:
        "Selecciona un núcleo desde el menú principal, navega por los archivos y inicia una ROM. Los núcleos pueden incluir ajustes propios dentro de sus opciones.",

      notes:
        "Algunos sistemas requieren BIOS en ux0:data/EMU4VITAPLUS/system/. Usa ROMs, BIOS y datos obtenidos legalmente. La compatibilidad y el rendimiento varían según el núcleo y el juego.",

      version: "0.81",

      author: "noword",

      details: [
        {
          title: "Instalación",

          description:
            "Instala el VPK desde VitaShell y abre el frontend desde LiveArea.",

          items: [
            "Descarga el VPK de la versión 0.81 desde GitHub Releases o el Mirror MEGA.",
            "Transfiere el archivo por USB o FTP.",
            "Instálalo desde VitaShell y abre Emu4Vita++.",
            "Selecciona el núcleo que corresponda al sistema que quieras ejecutar.",
          ],
        },
        {
          title: "Núcleos disponibles",

          description:
            "El proyecto incluye varios núcleos Libretro organizados por sistema.",

          items: [
            "Arcade: FinalBurn Lite, FBAlpha, FBNeo y núcleos MAME.",
            "NES: FCEUmm y Nestopia.",
            "SNES: Snes9x 2005, Snes9x, Supafaust y ChimeraSNES.",
            "Mega Drive/Genesis: Genesis Plus GX, Genesis Plus GX Wide y PicoDrive.",
            "Game Boy / GBA: Gambatte, gpSP, VBA Next y mGBA.",
            "PS1: PCSX ReARMed.",
            "PC Engine, Neo Geo Pocket, Wonderswan y otros núcleos Mednafen.",
            "Atari, Amiga, ZX Spectrum, MSX, Commodore 64 y otros sistemas también están disponibles según la versión.",
          ],
        },
        {
          title: "Rutas y archivos",

          description:
            "Emu4Vita++ usa directorios separados para BIOS, guardados y otros datos.",

          items: [
            "BIOS: ux0:data/EMU4VITAPLUS/system/.",
            "Guardados: ux0:data/EMU4VITAPLUS/[núcleo]/savefiles/[ROM].",
            "Cheats: archivos .cht junto a la ROM, en el directorio .cheats o dentro del directorio del núcleo.",
            "Portadas: coloca una imagen JPG o PNG junto a la ROM dentro de un directorio .previews.",
            "Puede leer listas LPL compatibles de RetroArch y mostrar sus nombres y miniaturas.",
          ],
        },
        {
          title: "Controles básicos",

          description:
            "El frontend permite navegar por archivos y regresar al menú.",

          items: [
            "Círculo o X: entrar en una carpeta o iniciar una ROM.",
            "Triángulo: buscar.",
            "Cuadrado: pasar al siguiente archivo coincidente.",
            "Select: abrir el menú de administración de archivos.",
            "Start: agregar o quitar favoritos.",
            "En el juego, el botón PS permite volver al menú principal o usar funciones rápidas según la configuración.",
          ],
        },
      ],
    },

    website: "https://github.com/noword/Emu4VitaPlus",

    downloads: [
      {
        name: "GitHub Releases",
        url: "https://github.com/noword/Emu4VitaPlus/releases",
      },
      {
        name: "VitaDB",
        url: "https://www.rinnegatamante.eu/vitadb/#/info/1260",
      },
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/KZIGDJKK#f_3BsLAI8lxOl2ckqOEADg",
      },
    ],
  },
  // mGBA GBA y GBC
  {
    console: "PS Vita",

    name: "mGBA: GBA, GBC y GB",

    image: "img/PSVita/GBAGBC.jpg",

    description:
      "Emulador de Game Boy, Game Boy Color y Game Boy Advance para PS Vita.",

    guide: {
      function:
        "mGBA permite navegar por la tarjeta de memoria, cargar ROMs compatibles y usar funciones como guardado rápido, reproducción y ajuste de video.",

      compatibility: {
        "Game Boy / GBC / GBA":
          "Soporta ROMs oficiales y homebrew compatibles.",
        "PS Vita":
          "Requiere una build de mGBA para PS Vita y un entorno HENkaku/CFW.",
      },

      requirements: [
        "PS Vita con HENkaku/CFW.",
        "VitaShell u otro instalador compatible.",
        "Una build de mGBA para PS Vita.",
        "ROMs que tengas derecho a usar.",
        "Espacio disponible para ROMs y guardados.",
      ],

      installation: [
        "Descarga la build oficial de mGBA para PS Vita desde la página de descargas o el Mirror MEGA.",
        "Transfiere el VPK a la consola por USB o FTP.",
        "Instálalo desde VitaShell y abre la nueva burbuja mGBA.",
      ],

      usage:
        "Abre mGBA, navega hasta la carpeta que contiene tus ROMs y selecciona el juego. Usa el menú de la aplicación para estados, ajustes y opciones compatibles.",

      notes:
        "La versión estable oficial publicada actualmente es mGBA 0.10.5. Organiza tus ROMs legalmente en carpetas separadas si quieres distinguir GB, GBC y GBA.",

      version: "0.10.5",

      author: "mGBA team",

      details: [
        {
          title: "Instalación",

          description:
            "Instala la build para PS Vita desde una fuente oficial o el mirror incluido en el tutorial.",

          items: [
            "Descarga el paquete Vita desde https://mgba.io/downloads.html.",
            "Transfiere el VPK a la PS Vita mediante VitaShell.",
            "Instálalo y vuelve a LiveArea.",
            "Abre mGBA desde su nueva burbuja.",
          ],
        },
        {
          title: "Organizar ROMs",

          description:
            "Las ROMs pueden guardarse en cualquier partición accesible y organizarse en carpetas.",

          items: [
            "Crea carpetas separadas para GB, GBC y GBA si lo prefieres.",
            "Copia tus ROMs personales o autorizadas a la carpeta elegida.",
            "Abre mGBA y navega hasta esa carpeta.",
            "Selecciona el archivo compatible para iniciar el juego.",
            "Usa solo ROMs obtenidas legalmente.",
          ],
        },
        {
          title: "Guardados y ajustes",

          description:
            "mGBA ofrece guardados de juego y estados rápidos en el menú de la consola.",

          items: [
            "Usa el menú de mGBA para ajustar video, entradas y guardados.",
            "Realiza una copia de seguridad de las partidas antes de actualizar o reinstalar.",
            "Si una ROM no inicia, verifica el formato y confirma que corresponde al sistema seleccionado.",
            "No uses archivos procedentes de fuentes desconocidas.",
          ],
        },
      ],
    },

    website: "https://mgba.io/",

    downloads: [
      {
        name: "Descargas oficiales",
        url: "https://mgba.io/downloads.html",
      },
      {
        name: "GitHub",
        url: "https://github.com/mgba-emu/mgba",
      },
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/mMQ1UAqB#3uJpXkeT0Ez-wzlQLi_cgA",
      },
    ],
  },
  // Genesis Plus GX
  {
    console: "PS Vita",

    name: "Genesis Plus GX",

    image: "img/PSVita/MegaSegaMasterGear.jpg",

    description:
      "Emulador standalone de Sega Mega Drive/Genesis, Master System y Game Gear para PS Vita.",

    guide: {
      function:
        "Genesis Plus GX emula sistemas Sega de 8 y 16 bits y permite cargar ROMs compatibles desde la tarjeta de almacenamiento.",

      compatibility: {
        "Sega Mega Drive / Genesis":
          "Compatible con juegos en archivos ZIP o BIN según la versión.",
        "Master System / Game Gear":
          "Puede ejecutar software compatible reconocido por el emulador.",
        Limitaciones:
          "La versión histórica de Henkaku no admite guardados rápidos ni Mega CD.",
      },

      requirements: [
        "PS Vita con Henkaku/CFW.",
        "VitaShell u otro instalador compatible.",
        "ROMs personales o distribuidas legalmente.",
        "Espacio disponible para ROMs y guardados.",
      ],

      installation: [
        "Descarga Genesis Plus GX desde GitHub Releases o el Mirror MEGA.",
        "Transfiere GenesisPlusGXVITA.vpk a la consola y instálalo con VitaShell.",
        "Abre la nueva burbuja y selecciona la ROM compatible desde el navegador.",
      ],

      usage:
        "Navega hasta una ROM de Mega Drive/Genesis, Master System o Game Gear y selecciónala para iniciar el emulador.",

      notes:
        "La versión publicada para Vita está basada en 1.7.5 RC y la release histórica indica que Mega CD y los save states no funcionan. Usa únicamente ROMs que tengas derecho a utilizar.",

      version: "1.7.5-RC-Henkaku",

      author: "frangarcj / ekeeke",

      details: [
        {
          title: "Instalación",

          description: "Instala el VPK standalone desde VitaShell.",

          items: [
            "Descarga una versión compatible desde GitHub Releases o el Mirror MEGA.",
            "Transfiere GenesisPlusGXVITA.vpk por USB o FTP.",
            "Instálalo desde VitaShell y vuelve a LiveArea.",
            "Abre Genesis Plus GX desde su burbuja.",
          ],
        },
        {
          title: "Cargar ROMs",

          description:
            "Los archivos se pueden organizar en carpetas dentro de la partición accesible.",

          items: [
            "Copia ROMs autorizadas a ux0: o a otra partición que el emulador pueda explorar.",
            "Selecciona la carpeta desde el navegador del emulador.",
            "Abre una ROM compatible de Mega Drive/Genesis, Master System o Game Gear.",
            "Usa solo archivos obtenidos legalmente.",
          ],
        },
        {
          title: "Compatibilidad",

          description:
            "La compilación de Vita tiene límites que conviene conocer.",

          items: [
            "La release histórica indica compatibilidad con juegos Mega Drive/Genesis en ZIP y BIN.",
            "Mega CD no está soportado en esa compilación.",
            "Los save states no están disponibles.",
            "Comprueba el formato y compatibilidad antes de reportar un problema.",
          ],
        },
      ],
    },

    website: "https://github.com/frangarcj/Genesis-Plus-GX",

    downloads: [
      {
        name: "GitHub Releases",
        url: "https://github.com/frangarcj/Genesis-Plus-GX/releases",
      },
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/aFogCILK#uNxnEaUiGVHOq54I7RDmqQ",
      },
    ],
  },
  // DaedalusX64
  {
    console: "PS Vita",

    name: "DaedalusX64",

    image: "img/PSVita/N64.jpg",

    description:
      "Emulador de Nintendo 64 para PS Vita y PS TV desarrollado sobre Daedalus X64 y vitaGL.",

    guide: {
      function:
        "DaedalusX64 permite cargar ROMs de Nintendo 64, ajustar opciones de video y probar la compatibilidad de cada juego.",

      compatibility: {
        "PS Vita": "Requiere HENkaku/CFW y una build compatible.",
        "Nintendo 64":
          "No todos los juegos funcionan igual; consulta la lista de compatibilidad oficial.",
      },

      requirements: [
        "PS Vita o PS TV con HENkaku/CFW.",
        "VitaShell u otro instalador compatible.",
        "ROMs personales o autorizadas.",
        "Espacio disponible para ROMs, guardados y texturas.",
      ],

      installation: [
        "Descarga el VPK Nightly o una release desde GitHub.",
        "Transfiere DaedalusX64.vpk a la consola e instálalo con VitaShell.",
        "Abre DaedalusX64 y añade las ROMs autorizadas a su carpeta.",
      ],

      usage:
        "Navega por la carpeta de ROMs, selecciona un juego y prueba su compatibilidad. Los ajustes pueden variar según el título.",

      notes:
        "DaedalusX64 no garantiza velocidad completa en todos los juegos de N64. Usa la lista oficial de compatibilidad y una ROM válida obtenida legalmente.",

      version: "Nightly",

      author: "Rinnegatamante",

      details: [
        {
          title: "Instalación",

          description: "Instala el port de DaedalusX64 como VPK.",

          items: [
            "Descarga la última Nightly o una versión disponible desde GitHub Releases.",
            "Transfiere DaedalusX64.vpk por USB o FTP.",
            "Instálalo desde VitaShell y abre la burbuja DaedalusX64.",
            "Consulta la lista de compatibilidad antes de probar un juego específico.",
          ],
        },
        {
          title: "Agregar ROMs",

          description:
            "Las ROMs deben colocarse en el directorio esperado por DaedalusX64.",

          items: [
            "Organiza los archivos autorizados dentro de ux0:data/DaedalusX64/ROMs/.",
            "Abre el emulador y navega hasta esa carpeta.",
            "Selecciona el juego compatible.",
            "No uses ROMs protegidas o obtenidas sin permiso.",
          ],
        },
        {
          title: "Compatibilidad y ajustes",

          description:
            "El rendimiento de Nintendo 64 depende mucho del juego y de la configuración.",

          items: [
            "Consulta la lista oficial de compatibilidad antes de ajustar el emulador.",
            "Prueba primero las opciones predeterminadas.",
            "Los filtros de video y las mejoras gráficas pueden aumentar la carga.",
            "Los juegos más exigentes pueden presentar errores o no alcanzar velocidad completa.",
            "Conserva una copia de los guardados antes de cambiar ajustes.",
          ],
        },
      ],
    },

    website: "https://github.com/Rinnegatamante/DaedalusX64-vitaGL",

    downloads: [
      {
        name: "GitHub Releases",
        url: "https://github.com/Rinnegatamante/DaedalusX64-vitaGL/releases",
      },
      {
        name: "Lista de compatibilidad",
        url: "https://www.rinnegatamante.eu/daedalusx64",
      },
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/uYRlAYRa#aknREOLtO38CIHhWQCah8A",
      },
    ],
  },
  // OpenBOR
  {
    console: "PS Vita",

    name: "OpenBOR",

    image: "img/PSVita/OpenBOR.jpg",

    description:
      "Motor para beat'em ups, shooters y juegos 2D creados con OpenBOR, disponible para PS Vita.",

    guide: {
      function:
        "OpenBOR ejecuta módulos de juego en formato PAK y permite configurarlos con controles, video y opciones de pantalla.",

      compatibility: {
        "PS Vita / PS TV":
          "Requiere HENkaku/CFW y un VPK de la versión de Vita.",
        Contenido:
          "Los archivos PAK deben ser compatibles con la versión 4704 del motor publicada para Vita.",
      },

      requirements: [
        "PS Vita o PS TV con HENkaku/CFW.",
        "VitaShell u otro instalador compatible.",
        "Archivos PAK de módulos OpenBOR autorizados.",
        "Espacio disponible en ux0:data.",
      ],

      installation: [
        "Descarga el VPK OpenBOR Vita v1.2 desde GitHub Releases.",
        "Instala el VPK con VitaShell y copia los módulos PAK autorizados a ux0:data/openbor/paks.",
        "Abre OpenBOR desde LiveArea y selecciona un módulo disponible.",
      ],

      usage:
        "Inicia un PAK desde el navegador de OpenBOR. Pulsa Start durante el juego para abrir el menú y ajustar video.",

      notes:
        "Usa únicamente módulos PAK creados o distribuidos con permiso. El port de Vita usa el nombre de archivo PAK y la ruta ux0:data/openbor/paks; no mezcles módulos destinados a otra versión o plataforma.",

      version: "1.2",

      author: "rsn8887 / OpenBOR Team",

      details: [
        {
          title: "Instalación",

          description: "Instala el VPK Vita y prepara la carpeta de módulos.",

          items: [
            "Descarga el VPK Vita v1.2 desde el proyecto oficial de rsn8887.",
            "Transfiere el VPK por USB o FTP e instálalo con VitaShell.",
            "Crea o verifica la carpeta ux0:data/openbor/paks.",
            "Copia dentro los archivos PAK autorizados.",
            "Abre OpenBOR desde LiveArea.",
          ],
        },
        {
          title: "Iniciar módulos",

          description:
            "OpenBOR muestra los módulos PAK disponibles en su carpeta.",

          items: [
            "Abre OpenBOR y selecciona un módulo PAK de la lista.",
            "El módulo puede tardar al iniciar si necesita cargar muchos recursos.",
            "Mantén una copia del PAK original antes de modificar opciones.",
            "Usa solo módulos gratuitos, oficiales o distribuidos con permiso.",
          ],
        },
        {
          title: "Calidad de imagen",

          description:
            "Durante el juego puedes ajustar el filtrado y el tipo de pantalla.",

          items: [
            "Pulsa Start para abrir el menú.",
            "Entra en Video Options.",
            "Selecciona Filtering: linear para mejorar la calidad visual.",
            "Selecciona Shader: sharp si quieres una imagen más definida.",
            "Para cambiar el encuadre usa Fullscreen Type y elige Preserve Aspect Ratio para 4:3 o Stretch To Screen para 16:9.",
            "En PS TV, las opciones de mando para jugadores adicionales pueden aparecer en el menú de controles.",
          ],
        },
      ],
    },

    website: "https://github.com/rsn8887/openbor",

    downloads: [
      {
        name: "GitHub Releases",
        url: "https://github.com/rsn8887/openbor/releases",
      },
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/LF5x2CpB#Prn74NRexibOfqAvBHqJPg",
      },
    ],
  },
  // Pico-8 / FAKE-08
  {
    console: "PS Vita",

    name: "PICO-8 / FAKE-08",

    image: "img/PSVita/Pico8.jpg",

    description:
      "Reproductor compatible con cartuchos PICO-8 para PS Vita, basado en FAKE-08.",

    guide: {
      function:
        "FAKE-08 carga cartuchos PICO-8 en formato .p8 y .p8.png y los ejecuta sin reemplazar el programa oficial PICO-8.",

      compatibility: {
        "PS Vita": "Requiere HENkaku/CFW y una versión compatible de FAKE-08.",
        Cartuchos:
          "Los cartuchos simples en formato .p8 o .p8.png tienen mejor compatibilidad; juegos con funciones avanzadas pueden requerir ajustes o no funcionar.",
      },

      requirements: [
        "PS Vita con HENkaku/CFW.",
        "VitaShell u otro instalador compatible.",
        "Cartuchos PICO-8 obtenidos legalmente.",
        "Espacio disponible en ux0:p8carts/.",
      ],

      installation: [
        "Descarga fake_08.vpk desde GitHub Releases o el Mirror MEGA.",
        "Transfiere el VPK por USB o FTP e instálalo desde VitaShell.",
        "Copia los cartuchos autorizados a ux0:p8carts/ y abre FAKE-08.",
      ],

      usage:
        "Navega por los cartuchos con izquierda/derecha y pulsa X para iniciar uno. Usa Start para abrir el menú y L/R para cambiar el tamaño de renderizado.",

      notes:
        "FAKE-08 no está relacionado ni respaldado por Lexaloffle Software. PICO-8 oficial es un producto comercial; esta ficha no proporciona activación ni distribución no autorizada de cartuchos. Algunos juegos pueden tener problemas de sonido, texto, flip() o rendimiento.",

      author: "jtothebell",

      details: [
        {
          title: "Instalación",

          description:
            "Instala el VPK de FAKE-08 como una aplicación homebrew.",

          items: [
            "Descarga fake_08.vpk desde GitHub Releases o el Mirror MEGA.",
            "Transfiere el archivo por USB o FTP.",
            "Instálalo desde VitaShell.",
            "Abre FAKE-08 desde LiveArea.",
          ],
        },
        {
          title: "Agregar cartuchos",

          description:
            "Los cartuchos compatibles se colocan en la carpeta p8carts.",

          items: [
            "Copia cartuchos propios o distribuidos con permiso a ux0:p8carts/.",
            "Los formatos soportados son .p8 y .p8.png.",
            "Inicia FAKE-08 y utiliza izquierda/derecha para recorrer la lista.",
            "Pulsa X para cargar el cartucho seleccionado.",
          ],
        },
        {
          title: "Controles básicos",

          description:
            "FAKE-08 ofrece navegación y opciones dentro de los cartuchos.",

          items: [
            "Izquierda/derecha: cambiar de cartucho.",
            "X: iniciar el cartucho seleccionado.",
            "Start o +: abrir el menú de pausa.",
            "R: cambiar el tamaño de renderizado.",
            "L+R: salir de la aplicación.",
            "El botón PS o los controles del sistema pueden cerrar o cambiar la aplicación según el firmware.",
          ],
        },
        {
          title: "Compatibilidad",

          description:
            "FAKE-08 intenta reproducir PICO-8, pero no garantiza compatibilidad exacta.",

          items: [
            "PICO-8 oficial no está incluido en FAKE-08.",
            "Los cartuchos multicomponente pueden requerir todos sus archivos disponibles.",
            "El audio, texto personalizado y algunas funciones nuevas pueden no estar implementadas o variar.",
            "Las llamadas a flip(), especialmente en tweetcarts, pueden causar problemas al volver al menú.",
            "No instales cartuchos comerciales o protegidos sin autorización.",
          ],
        },
      ],
    },

    website: "https://github.com/jtothebell/fake-08",

    downloads: [
      {
        name: "GitHub Releases",
        url: "https://github.com/jtothebell/fake-08/releases",
      },
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/CQRBACzY#qESX4R4toFrICudKdqZQFw",
      },
    ],
  },
  // PFBNEO
  {
    console: "PS Vita",

    name: "PFBNEO",

    image: "img/PSVita/PFBNEO.jpg",

    description:
      "Emulador de arcade y sistemas clásicos basado en FBNeo dentro del paquete pEMU para PS Vita.",

    guide: {
      function:
        "PFBNEO organiza ROMs de arcade y permite cambiar categorías, ajustar opciones y ejecutar juegos compatibles.",

      compatibility: {
        "PS Vita": "Requiere HENkaku/CFW y el VPK PFBNEO de pEMU.",
        Sistemas:
          "Arcade FBNeo, Neo Geo, CPS1, CPS2 y conjuntos compatibles según la lista del core.",
      },

      requirements: [
        "PS Vita con HENkaku/CFW.",
        "VitaShell u otro instalador compatible.",
        "ROMs completas y compatibles con la versión de FBNeo.",
        "Archivos obtenidos legalmente.",
      ],

      installation: [
        "Descarga pfbneo.vpk desde pEMU v7.2 o el Mirror MEGA.",
        "Transfiere el VPK por USB o FTP e instálalo desde VitaShell.",
        "Abre PFBNEO y usa el navegador para seleccionar ROMs compatibles.",
      ],

      usage:
        "Cambia categorías con L/R, pulsa X para iniciar un juego y usa Start para abrir las opciones del emulador.",

      notes:
        "Las ROMs deben corresponder al conjunto reconocido por FBNeo. No uses sets incompletos ni archivos obtenidos sin autorización.",

      version: "7.2",

      author: "Cpasjuste",

      details: [
        {
          title: "Instalación",

          description:
            "Instala PFBNEO como un VPK independiente dentro de pEMU.",

          items: [
            "Descarga pfbneo.vpk desde GitHub Releases v7.2 o el Mirror MEGA.",
            "Transfiere el archivo a la PS Vita.",
            "Instálalo desde VitaShell.",
            "Abre PFBNEO desde LiveArea.",
          ],
        },
        {
          title: "Navegación y controles",

          description:
            "PFBNEO organiza los juegos en categorías y ofrece menús de opciones.",

          items: [
            "Usa L/R para cambiar de categoría.",
            "Pulsa X para iniciar el juego seleccionado.",
            "Pulsa Select para las opciones del juego.",
            "Pulsa Start para abrir las opciones del emulador.",
            "Para salir, usa Select+Start y elige QUIT.",
          ],
        },
        {
          title: "ROMs compatibles",

          description:
            "La compatibilidad depende de que el conjunto corresponda a FBNeo.",

          items: [
            "Usa ROMs completas y compatibles con la versión instalada.",
            "No renombres ni reemplaces archivos clave del conjunto sin conocer su formato.",
            "Comprueba el rendimiento de cada juego porque pueden existir diferencias de velocidad.",
            "Utiliza únicamente archivos obtenidos legalmente.",
          ],
        },
      ],
    },

    website: "https://github.com/Cpasjuste/pemu",

    downloads: [
      {
        name: "GitHub Releases",
        url: "https://github.com/Cpasjuste/pemu/releases",
      },
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/aBxixZ5Z#xuUdGJZ_w_65uAk6qUFG2g",
      },
    ],
  },
  // PGEN
  {
    console: "PS Vita",

    name: "PGEN",

    image: "img/PSVita/PGEN.jpg",

    description:
      "Emulador de Sega Mega Drive/Genesis dentro de la colección pEMU para PS Vita.",

    guide: {
      function:
        "PGEN carga ROMs Mega Drive/Genesis y permite configurar entradas, video y opciones del emulador.",

      compatibility: {
        "Sega Mega Drive / Genesis":
          "Compatible con ROMs y formatos reconocidos por la build instalada.",
        "PS Vita": "Requiere HENkaku/CFW y el VPK PGEN de pEMU.",
      },

      requirements: [
        "PS Vita con HENkaku/CFW.",
        "VitaShell u otro instalador compatible.",
        "ROMs Mega Drive/Genesis obtenidas legalmente.",
        "Espacio disponible para juegos y guardados.",
      ],

      installation: [
        "Descarga pgen.vpk desde pEMU v7.2 o el Mirror MEGA.",
        "Transfiere e instala el VPK desde VitaShell.",
        "Abre PGEN y navega hasta la carpeta de ROMs.",
      ],

      usage:
        "Cambia categorías con L/R, pulsa X para iniciar y usa Start para abrir el menú principal del emulador.",

      notes:
        "La versión 7.2 corrige soporte de .cue, .chd e .iso en PGEN según el changelog oficial.",

      version: "7.2",

      author: "Cpasjuste",

      details: [
        {
          title: "Instalación",

          description:
            "Instala PGEN como una aplicación independiente dentro de pEMU.",

          items: [
            "Descarga pgen.vpk desde GitHub Releases v7.2.",
            "Transfiere el VPK por USB o FTP.",
            "Instálalo desde VitaShell y abre PGEN.",
            "Accede a la carpeta que contiene tus ROMs.",
          ],
        },
        {
          title: "Controles y opciones",

          description:
            "PGEN permite navegar entre juegos y ajustar la configuración.",

          items: [
            "Usa L/R para cambiar categorías.",
            "Pulsa X para cargar el juego seleccionado.",
            "Pulsa Select para las opciones del juego.",
            "Pulsa Start para abrir las opciones del emulador.",
            "Para salir, usa Select+Start y elige QUIT.",
          ],
        },
        {
          title: "ROMs",

          description: "PGEN admite varios formatos según la build y el medio.",

          items: [
            "Usa ROMs BIN/ZIP u otros formatos compatibles con la versión instalada.",
            "La versión 7.2 mejora el soporte de .cue, .chd e .iso.",
            "Organiza los juegos por carpetas para facilitar el navegador.",
            "No copies juegos protegidos sin autorización.",
          ],
        },
      ],
    },

    website: "https://github.com/Cpasjuste/pemu",

    downloads: [
      {
        name: "GitHub Releases",
        url: "https://github.com/Cpasjuste/pemu/releases",
      },
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/vRZAhKRS#BYkrVgbYilXIz7zBmmSXGg",
      },
    ],
  },
  // PNES
  {
    console: "PS Vita",

    name: "PNES",

    image: "img/PSVita/PNES.jpg",

    description:
      "Emulador de Nintendo Entertainment System dentro del paquete pEMU para PS Vita.",

    guide: {
      function:
        "PNES ejecuta ROMs NES compatibles y ofrece opciones de juego y navegación por categorías.",

      compatibility: {
        "Nintendo Entertainment System": "Soporta ROMs reconocidas por PNES.",
        "PS Vita": "Requiere HENkaku/CFW y el VPK correspondiente.",
      },

      requirements: [
        "PS Vita con HENkaku/CFW.",
        "VitaShell u otro instalador compatible.",
        "ROMs NES obtenidas legalmente.",
        "Espacio disponible para juegos y datos.",
      ],

      installation: [
        "Descarga pnes.vpk desde pEMU v7.2 o el Mirror MEGA.",
        "Transfiere e instala el VPK desde VitaShell.",
        "Abre PNES y navega por tus ROMs autorizadas.",
      ],

      usage:
        "Selecciona una ROM y pulsa X para abrirla. Usa R o Start para consultar opciones según el menú.",

      notes:
        "La compatibilidad puede variar según el juego y el mapper. Usa ROMs completas obtenidas legalmente.",

      version: "7.2",

      author: "Cpasjuste",

      details: [
        {
          title: "Instalación",

          description: "Instala PNES como una aplicación independiente.",

          items: [
            "Descarga pnes.vpk desde GitHub Releases v7.2 o el Mirror MEGA.",
            "Transfiere el VPK por USB o FTP.",
            "Instálalo desde VitaShell.",
            "Abre PNES desde LiveArea.",
          ],
        },
        {
          title: "Cargar ROMs",

          description: "El navegador permite seleccionar ROMs NES compatibles.",

          items: [
            "Organiza tus ROMs legales en una carpeta accesible.",
            "Abre el navegador de PNES y selecciona una ROM.",
            "Pulsa X para iniciar.",
            "Usa R para revisar opciones del juego seleccionado.",
            "Si una ROM no inicia, prueba verificar su formato y el mapper.",
          ],
        },
      ],
    },

    website: "https://github.com/Cpasjuste/pemu",

    downloads: [
      {
        name: "GitHub Releases",
        url: "https://github.com/Cpasjuste/pemu/releases",
      },
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/6YYHmIia#JIdSR9ws9xPO6NXHpJSEBQ",
      },
    ],
  },
  // PSNES
  {
    console: "PS Vita",

    name: "PSNES",

    image: "img/PSVita/PSNES.jpg",

    description:
      "Emulador de Super Nintendo dentro del paquete pEMU para PS Vita.",

    guide: {
      function:
        "PSNES ejecuta ROMs de SNES compatibles y permite navegar por juegos y ajustes.",

      compatibility: {
        "Super Nintendo / SNES": "Compatible con ROMs reconocidas por PSNES.",
        "PS Vita": "Requiere HENkaku/CFW y el VPK correspondiente.",
      },

      requirements: [
        "PS Vita con HENkaku/CFW.",
        "VitaShell u otro instalador compatible.",
        "ROMs SNES obtenidas legalmente.",
        "Espacio disponible para juegos y datos.",
      ],

      installation: [
        "Descarga psnes.vpk desde pEMU v7.2 o el Mirror MEGA.",
        "Transfiere e instala el VPK desde VitaShell.",
        "Abre PSNES y navega por tus ROMs autorizadas.",
      ],

      usage:
        "Selecciona una ROM y pulsa X para abrirla. Usa R para ver opciones del juego seleccionado.",

      notes:
        "Usa ROMs obtenidas legalmente. El rendimiento puede variar según el juego y la configuración.",

      version: "7.2",

      author: "Cpasjuste",

      details: [
        {
          title: "Instalación",

          description: "Instala PSNES como una aplicación independiente.",

          items: [
            "Descarga psnes.vpk desde GitHub Releases v7.2 o el Mirror MEGA.",
            "Transfiere el VPK por USB o FTP.",
            "Instálalo desde VitaShell.",
            "Abre PSNES desde LiveArea.",
          ],
        },
        {
          title: "Cargar ROMs",

          description:
            "El navegador permite seleccionar ROMs SNES compatibles.",

          items: [
            "Organiza tus ROMs legales en una carpeta accesible.",
            "Abre el navegador de PSNES.",
            "Pulsa X para iniciar una ROM.",
            "Usa R para consultar opciones del juego.",
            "Si el rendimiento no es estable, prueba ajustes de video o rendimiento compatibles.",
          ],
        },
      ],
    },

    website: "https://github.com/Cpasjuste/pemu",

    downloads: [
      {
        name: "GitHub Releases",
        url: "https://github.com/Cpasjuste/pemu/releases",
      },
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/rVgk1RhS#GReYA2NpcMv_gLkfmTIADw",
      },
    ],
  },
  // RetroArch
  {
    console: "PS Vita",

    name: "RetroArch Para PSVita",

    image: "img/PSVita/RETROARCH.jpg",

    description:
      "Frontend multiplataforma que ejecuta núcleos Libretro para emular varios sistemas desde una interfaz unificada.",

    guide: {
      function:
        "RetroArch permite cargar núcleos compatibles, explorar ROMs, guardar estados y configurar filtros, entradas y opciones.",

      compatibility: {
        "PS Vita": "Requiere HENkaku/CFW y una build PS Vita compatible.",
        Núcleos: "La disponibilidad y el rendimiento dependen de cada core.",
      },

      requirements: [
        "PS Vita con HENkaku/CFW.",
        "VitaShell u otro instalador compatible.",
        "Núcleos Libretro compatibles.",
        "ROMs obtenidas legalmente.",
        "Espacio libre para datos, núcleos y estados.",
      ],

      installation: [
        "Descarga RetroArch para PS Vita desde el buildbot oficial o el Mirror MEGA.",
        "Instala el VPK y coloca las ROMs autorizadas en ux0:.",
        "Abre RetroArch, carga un core compatible y selecciona la ROM.",
      ],

      usage:
        "Importa o busca una ROM, carga el núcleo correspondiente y selecciona el archivo. Usa el menú rápido para ajustar opciones durante el juego.",

      notes:
        "RetroArch es solo el frontend: necesita núcleos específicos para cada sistema. No descargues packs de ROMs protegidas sin autorización.",

      version: "Consulta stable o nightly en el buildbot",

      author: "Libretro",

      details: [
        {
          title: "Instalación",
          description:
            "Instala la build Vita y extrae los datos adicionales si el paquete lo indica.",
          items: [
            "Descarga RetroArch.vpk y RetroArch_data.7z desde el buildbot de Libretro.",
            "Transfiere e instala el VPK con VitaShell.",
            "Instala los núcleos compatibles disponibles en la build.",
            "Abre RetroArch desde LiveArea.",
          ],
        },
        {
          title: "Cargar ROMs y núcleos",
          description: "Cada sistema debe ejecutarse con un núcleo adecuado.",
          items: [
            "Organiza las ROMs en carpetas dentro de ux0:.",
            "Busca el archivo desde Load Content.",
            "Selecciona el core compatible si no se detecta automáticamente.",
            "Usa el menú rápido para guardar estados, cambiar controles o ajustar video.",
            "Comprueba la compatibilidad de cada núcleo y su rendimiento.",
          ],
        },
      ],
    },

    website: "https://www.retroarch.com/",

    downloads: [
      {
        name: "RetroArch PS Vita",
        url: "https://buildbot.libretro.com/nightly/playstation/vita/",
      },
      {
        name: "GitHub Releases",
        url: "https://github.com/libretro/RetroArch/releases",
      },
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/3YRizLDa#P7PxtzrdsAr7yu_MWZ6DaA",
      },
    ],
  },
  // ScummVM
  {
    console: "PS Vita",

    name: "ScummVM",

    image: "img/PSVita/ScummVM.jpg",

    description:
      "Intérprete de aventuras gráficas clásicas con soporte para muchos motores y juegos compatibles.",

    guide: {
      function:
        "ScummVM permite ejecutar aventuras compatibles desde los archivos originales del juego y administrarlas desde una interfaz unificada.",

      compatibility: {
        "PS Vita": "Requiere HENkaku/CFW y un puerto PS Vita compatible.",
        Juegos:
          "La compatibilidad depende del motor y de la versión de ScummVM.",
      },

      requirements: [
        "PS Vita con HENkaku/CFW.",
        "VitaShell u otro instalador compatible.",
        "Archivos originales de juegos compatibles.",
        "Espacio disponible para juegos y datos.",
      ],

      installation: [
        "Descarga el VPK Vita de ScummVM desde la página oficial, VitaDB o el Mirror MEGA.",
        "Instala el VPK con VitaShell.",
        "Copia tus juegos autorizados a ux0:roms/ y usa Add Game.",
      ],

      usage:
        "Abre ScummVM, añade la carpeta del juego compatible y ejecútalo desde la lista principal.",

      notes:
        "ScummVM necesita los archivos originales de los juegos compatibles. No proporciona juegos ni reemplaza archivos protegidos.",

      version: "Consulta releases oficiales",

      author: "ScummVM Team",

      details: [
        {
          title: "Instalación",
          description:
            "Instala el puerto Vita y organiza los juegos compatibles.",
          items: [
            "Descarga scummvm-vita-vpk desde la página oficial o el Mirror MEGA.",
            "Transfiere e instala el VPK con VitaShell.",
            "Copia los archivos originales de los juegos a una carpeta dentro de ux0:roms/.",
            "Abre ScummVM.",
          ],
        },
        {
          title: "Agregar un juego",
          description:
            "ScummVM detecta juegos según sus archivos y el motor correspondiente.",
          items: [
            "Pulsa Add Game y busca la carpeta del juego.",
            "Selecciona el motor si el juego no se detecta automáticamente.",
            "Guarda el título en la lista principal.",
            "Usa archivos legales y completos.",
          ],
        },
      ],
    },

    website: "https://www.scummvm.org/",

    downloads: [
      {
        name: "Descargas oficiales",
        url: "https://www.scummvm.org/downloads/",
      },
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/XAIiHDLB#iGp3Cx5b8Q6jzumQDhSlkg",
      },
    ],
  },
  // SMS Plus Vita
  {
    console: "PS Vita",

    name: "SMS Plus Vita",

    image: "img/PSVita/SMSPlusVita.jpg",

    description: "Emulador para Sega Master System y Game Gear en PS Vita.",

    guide: {
      function:
        "SMS Plus Vita carga ROMs de Master System y Game Gear y ofrece navegación por categorías.",

      compatibility: {
        "Sega Master System / Game Gear": "ROMs compatibles con el emulador.",
        "PS Vita": "Requiere HENkaku/CFW.",
      },

      requirements: [
        "PS Vita con HENkaku/CFW.",
        "VitaShell u otro instalador compatible.",
        "ROMs obtenidas legalmente.",
        "Espacio disponible para ROMs y datos.",
      ],

      installation: [
        "Descarga smsplusvita.vpk desde GitHub o el Mirror MEGA.",
        "Instala el VPK desde VitaShell.",
        "Coloca las ROMs en ux0:data/SMSPlusVITA/.",
      ],

      usage:
        "Abre SMS Plus Vita, navega con L/R y pulsa X para iniciar un juego.",

      notes:
        "Es un emulador antiguo sin una serie reciente de versiones. Usa formatos reconocidos y conserva una copia de tus ROMs.",

      author: "frangarcj",

      details: [
        {
          title: "Instalación",
          description: "Instala la build Vita y organiza las ROMs.",
          items: [
            "Descarga smsplusvita.vpk desde GitHub o el Mirror MEGA.",
            "Transfiere e instala el VPK con VitaShell.",
            "Copia las ROMs autorizadas a ux0:data/SMSPlusVITA/.",
            "Abre SMS Plus Vita.",
          ],
        },
        {
          title: "Navegar y ejecutar",
          description: "El navegador permite recorrer las ROMs y abrirlas.",
          items: [
            "Usa L/R para moverte por el menú.",
            "Pulsa X sobre una ROM para iniciarla.",
            "Usa el menú del emulador para ajustar opciones compatibles.",
            "No incluyas BIOS o ROMs protegidas sin autorización.",
          ],
        },
      ],
    },

    website: "https://github.com/frangarcj/SMSplusVITA",

    downloads: [
      {
        name: "GitHub Releases",
        url: "https://github.com/frangarcj/SMSplusVITA",
      },
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/PZ5GyRrD#IeLlq5_XYD_JTeVmE_rGoQ",
      },
    ],
  },
  // Snes9xVITA
  {
    console: "PS Vita",

    name: "Snes9xVITA",

    image: "img/PSVita/SNES.jpg",

    description:
      "Emulador nativo de Super Nintendo para PS Vita basado en Snes9x.",

    guide: {
      function:
        "Snes9xVITA carga ROMs SNES compatibles y permite ajustar opciones desde el emulador.",

      compatibility: {
        "Super Nintendo": "ROMs compatibles con Snes9x 1.52.",
        "PS Vita": "Requiere HENkaku/CFW.",
      },

      requirements: [
        "PS Vita con HENkaku/CFW.",
        "VitaShell u otro instalador compatible.",
        "ROMs SNES obtenidas legalmente.",
        "Espacio disponible en ux0:data/Snes9xVITA/.",
      ],

      installation: [
        "Descarga Snes9xVITA desde su release Henkaku o el Mirror MEGA.",
        "Instala Snes9xVITA.vpk con VitaShell.",
        "Coloca las ROMs en ux0:data/Snes9xVITA/.",
      ],

      usage:
        "Abre Snes9xVITA, selecciona una ROM y pulsa el botón de inicio que indique la interfaz.",

      notes:
        "El proyecto mantiene una edición antigua basada en Snes9x 1.52. Usa alternativas modernas como PSNES o pEMU si necesitas compatibilidad actualizada.",

      version: "1.1-Henkaku",

      author: "skogaby / frangarcj",

      details: [
        {
          title: "Instalación",
          description: "Instala el VPK Henkaku y organiza las ROMs.",
          items: [
            "Descarga Snes9xVITA desde GitHub Releases.",
            "Transfiere e instala Snes9xVITA.vpk.",
            "Copia ROMs legales a ux0:data/Snes9xVITA/.",
            "Abre la aplicación.",
          ],
        },
        {
          title: "Ejecutar juegos",
          description:
            "Selecciona una ROM desde el navegador de la aplicación.",
          items: [
            "Abre Snes9xVITA y espera a que muestre la lista.",
            "Selecciona un juego compatible.",
            "Confirma el inicio y ajusta opciones solo si son necesarias.",
            "Recuerda que algunos juegos antiguos pueden tener incompatibilidades.",
          ],
        },
      ],
    },

    website: "https://github.com/frangarcj/Snes9xVITA",

    downloads: [
      {
        name: "GitHub Releases",
        url: "https://github.com/frangarcj/Snes9xVITA/releases",
      },
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/PZ5GyRrD#IeLlq5_XYD_JTeVmE_rGoQ",
      },
    ],
  },
  // YoYo Loader Vita
  {
    console: "PS Vita",

    name: "YoYo Loader",

    image: "img/PSVita/YoYoLoader.jpg",

    description:
      "Cargador para ejecutables Android de juegos creados con GameMaker Studio en PS Vita.",

    guide: {
      function:
        "YoYo Loader carga libyoyo.so desde APK de Android y ejecuta juegos compatibles de forma nativa en PS Vita.",

      compatibility: {
        "Android Bytecode": "Nativo para juegos Android compatibles.",
        "Android YYC": "Puede funcionar según el proyecto y sus dependencias.",
        "PC/Console":
          "No se admite el formato YYC; algunos proyectos bytecode requieren asset swap.",
      },

      requirements: [
        "PS Vita con HENkaku/CFW.",
        "kubridge y, salvo rePatch, FdFix configurados.",
        "libshacccg.suprx disponible.",
        "Un APK autorizado del juego compatible.",
        "ux0:data/gms/GAMENAME/game.apk.",
      ],

      installation: [
        "Instala kubridge, FdFix si corresponde y libshacccg.suprx.",
        "Instala YoYo Loader desde GitHub Releases o el Mirror MEGA.",
        "Copia el APK autorizado renombrado como game.apk dentro de ux0:data/gms/GAMENAME/.",
      ],

      usage:
        "Abre YoYo Loader, selecciona el juego de la lista y utiliza las opciones de optimización si están disponibles.",

      notes:
        "Consulta la lista oficial de compatibilidad. No extraigas juegos comerciales sin autorización ni uses APK de cuentas o fuentes no permitidas.",

      version: "Nightly",

      author: "Rinnegatamante",

      details: [
        {
          title: "Instalación",
          description:
            "Instala los plugins y el loader antes de copiar juegos.",
          items: [
            "Descarga YoYo Loader desde GitHub Releases.",
            "Instala kubridge y FdFix cuando corresponda.",
            "Instala libshacccg.suprx si no está disponible.",
            "Instala el VPK y abre YoYo Loader.",
            "No instales FdFix si tu instalación usa rePatch.",
          ],
        },
        {
          title: "Agregar juegos",
          description: "Cada juego necesita su propio directorio y APK.",
          items: [
            "Crea ux0:data/gms/GAMENAME/.",
            "Copia el APK autorizado y renómbralo como game.apk.",
            "Abre el selector de juegos dentro de YoYo Loader.",
            "Selecciona el título y prueba la compatibilidad.",
            "Usa Optimizar APK si necesitas reducir tamaño o problemas de carga.",
          ],
        },
        {
          title: "Compatibilidad",
          description:
            "No todos los juegos exportados por GameMaker funcionan de inmediato.",
          items: [
            "Los APK Android bytecode y YYC tienen mejor probabilidad de funcionar.",
            "Los exports PC/Console pueden requerir un asset swap.",
            "Los PC/Console YYC no se consideran compatibles.",
            "Consulta la lista oficial antes de instalar o modificar assets.",
            "Solo usa APK y juegos adquiridos legalmente.",
          ],
        },
      ],
    },

    website: "https://github.com/Rinnegatamante/yoyoloader_vita",

    downloads: [
      {
        name: "GitHub Releases",
        url: "https://github.com/Rinnegatamante/yoyoloader_vita/releases",
      },
      {
        name: "Compatibilidad",
        url: "https://www.rinnegatamante.eu/yoyo/",
      },
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/jNAhyZ4L#ZvXOIEfM5rDNhtA4O_cLBw",
      },
    ],
  },
];