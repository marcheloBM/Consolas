const ps2InterfacesPersonalizadas = [
  //XtremeEliteBoot (XEBPlus)
  {
    console: "PS2",

    name: "XtremeEliteBoot (XEBPlus)",

    image: "img/PS2/XtremeEliteBoot.jpg",

    description:
      "Dashboard y lanzador homebrew para PlayStation 2, con interfaz personalizable y acceso a aplicaciones ELF desde USB.",

    website:
      "https://www.psx-place.com/threads/xtremeeliteboot-s-dashboard-special-xmas-showcase.38959/",

    downloads: [
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/vF5DlDgQ#XaER7fdgIrl7ApnsaTDgLA",
      },
    ],

    guide: {
      function:
        "Inicia XEBPlus como dashboard para navegar y abrir aplicaciones homebrew de PS2. Permite cambiar el tema y puede añadirse como acceso desde FMCB/FunTuna u OPL.",

      compatibility: {
        Sistema: "PlayStation 2 capaz de ejecutar archivos ELF homebrew.",
        Almacenamiento: "La guía usa una unidad USB FAT32.",
        "Archivo de inicio": "XEBPLUS/XEBPLUS_XMAS.ELF en el paquete descrito.",
        Integración:
          "Puede configurarse como acceso de FMCB/FunTuna o como ruta de inicio desde OPL.",
      },

      requirements: [
        "PlayStation 2 con un método para ejecutar homebrew, como FMCB o FunTuna.",
        "USB en formato FAT32.",
        "Paquete de XtremeEliteBoot extraído, conservando la carpeta XEBPLUS.",
      ],

      installation: [
        "Extraer XtremeEliteBoot y copiar la carpeta XEBPLUS a la raíz del USB.",
        "Conectar el USB a la PS2 y abrir XEBPLUS/XEBPLUS_XMAS.ELF desde un lanzador ELF.",
        "Opcionalmente, crear un acceso en FMCB/FunTuna o configurar en OPL la ruta MASS:/XEBPLUS/XEBPLUS_XMAS.ELF.",
        "Si se modifica el menú de FMCB/FunTuna, guardar la configuración en la Memory Card correspondiente y probar el acceso.",
      ],

      usage:
        "Ejecuta XEBPLUS_XMAS.ELF y navega por el dashboard para iniciar las aplicaciones disponibles. Para cambiar el tema, selecciona una carpeta dentro de XEBPLUS/THM y configura su nombre en XEBPLUS/CFG/xebplus.cfg.",

      notes:
        "Conserva la estructura de carpetas del paquete. Verifica las rutas antes de asignar XEBPlus como inicio automático; si la unidad o carpeta cambia, el acceso configurado puede dejar de funcionar.",

      version: "XEBPlus XMAS (según el paquete enlazado)",

      author: "Proyecto XtremeEliteBoot",

      details: [
        {
          title: "Agregar XEBPlus al menú de FMCB/FunTuna",

          description:
            "Puedes registrar un acceso directo en un espacio disponible del menú OSDSYS.",

          items: [
            "Abrir Configure OSDSYS options en la herramienta de configuración de FMCB/FunTuna.",
            "Seleccionar un ítem vacío y asignarle un nombre, por ejemplo XtremeEliteBoot.",
            "Configurar Path1 como MASS:/XEBPLUS/XEBPLUS_XMAS.ELF.",
            "Guardar la configuración en la Memory Card que utiliza la consola y reiniciar para probar el acceso.",
          ],
        },
        {
          title: "Configurar el inicio automático desde OPL",

          description:
            "Como alternativa, configura una tecla de inicio de OPL para ejecutar el ELF de XEBPlus.",

          items: [
            "En los ajustes de OPL, abrir Configure E1 Launch Keys.",
            "Seleccionar Auto y establecer la ruta MASS:/XEBPLUS/XEBPLUS_XMAS.ELF.",
            "Guardar los cambios y confirmar que el archivo siga en esa ubicación del USB.",
          ],
        },
        {
          title: "Cambiar el tema de XEBPlus",

          description:
            "XEBPlus guarda sus temas en XEBPLUS/THM y selecciona el tema por nombre desde su archivo de configuración.",

          items: [
            "Abrir XEBPLUS/THM y elegir la carpeta del tema que se desea usar.",
            "Abrir XEBPLUS/CFG/xebplus.cfg.",
            'Editar el valor XEBPlusTheme="nombre_de_carpeta" con el nombre exacto de la carpeta elegida.',
            "Guardar el archivo y reiniciar XEBPlus para comprobar el cambio.",
          ],
        },
      ],
    },
  },
  //Project Titan Magenta Edition
  {
    console: "PS2",

    name: "Project Titan Magenta Edition",

    image: "img/PS2/ProjectTitan.jpg",

    description:
      "Sistema operativo experimental y plataforma de aplicaciones nativas para PS2, con su propia cadena de arranque, kernel, servicios de runtime e integración para ejecutar juegos.",

    website:
      "https://github.com/sobecapaklebs-dev/project-titan-magenta-edition",

    downloads: [
      {
        name: "GitHub Release",
        url: "https://github.com/sobecapaklebs-dev/project-titan-magenta-edition/releases",
      },
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/SExTxAbB#id2Cx6wdTkbl5YdnPiJSzg",
      },
    ],

    guide: {
      function:
        "Project Titan instala un entorno de sistema para PS2 con bootloader, kernel, shell, servicios, runtime de aplicaciones y paquetes TPKG. También integra backends Titan Neutrino y Titan UL para ejecutar juegos; no es solo un lanzador ni una interfaz visual para OPL.",

      compatibility: {
        Plataforma:
          "Proyecto diseñado para PlayStation 2; consulta las notas de cada release para los requisitos y dispositivos compatibles.",
        Estado:
          "Sistema en desarrollo activo y experimental; la documentación exige validar el funcionamiento en hardware real.",
        Instalación:
          "Incluye un paquete de instalación y otro installerless con una cadena de arranque basada en Memory Card y USB.",
      },

      requirements: [
        "PlayStation 2 compatible con el flujo de instalación descrito en la release.",
        "Memory Card y unidad USB preparadas según las instrucciones oficiales.",
        "Copia de seguridad de los datos y archivos de arranque actuales antes de probar otro entorno de sistema.",
        "Revisar las notas de release y la documentación de arquitectura antes de elegir el método de instalación.",
      ],

      installation: [
        "Descargar los paquetes desde la página oficial de Releases y leer las instrucciones de la versión elegida.",
        "Preferir TITAN_INSTALL.zip para los flujos de instalación o actualización admitidos por el proyecto.",
        "Usar el paquete Installerless solo si se va a seguir su procedimiento manual específico; su cadena documentada es Memory Card BOOT.ELF → Titan Bootloader → USB kernel.elf → Project Titan.",
        "No mezclar archivos de versiones distintas ni reemplazar el arranque existente sin preparar un método de recuperación.",
        "Verificar el resultado y la compatibilidad en la consola real; las pruebas de PC no garantizan el comportamiento en hardware PS2.",
      ],

      usage:
        "Una vez iniciado Titan, explora su shell y servicios del sistema, administra aplicaciones instalables TPKG y utiliza los backends incluidos para juegos. Las funciones disponibles dependen de la versión instalada.",

      notes:
        "Project Titan es un sistema operativo/plataforma de PS2, no un frontend de OPL. El proyecto está en desarrollo y requiere pruebas en hardware real. La release publicada se titula RC4.5 Big Update, sus archivos llevan nombres R4.4 y el README de la rama principal menciona 0.3.91-rc15; confirma en Releases cuál paquete corresponde a la versión que vas a instalar.",

      version: "RC4.5 Big Update (paquetes publicados como R4.4)",

      author: "sobecapaklebs-dev",

      details: [
        {
          title: "Componentes de Project Titan",

          description:
            "El proyecto reúne varios componentes del sistema y servicios compartidos para aplicaciones y juegos.",

          items: [
            "Titan Bootloader, shell y runtime de sistema.",
            "Servicios de almacenamiento, entrada, audio, red, gráficos, perfiles y notificaciones.",
            "Formato TPKG para instalar aplicaciones compatibles con Titan.",
            "Titan Neutrino y Titan UL como backends integrados de ejecución de juegos.",
            "SDK y APIs para desarrollar aplicaciones nativas para la plataforma Titan.",
          ],
        },
        {
          title: "Paquetes de la release",

          description:
            "La release consultada distribuye un paquete instalable y una alternativa de instalación manual.",

          items: [
            "TITAN_INSTALL.zip está destinado a los flujos de instalación o actualización admitidos.",
            "El paquete Installerless requiere seguir la disposición de archivos y la cadena de arranque documentadas.",
            "Los videos enlazados son referencias adicionales de instalación y presentación; para los pasos vigentes, prevalecen las instrucciones de la release.",
          ],
        },
        {
          title: "Estado y comprobación",

          description:
            "Titan es una plataforma compleja y experimental; una interfaz que arranca no implica que todos sus servicios o juegos sean compatibles.",

          items: [
            "Comprueba la versión de la release, nombres de archivo y changelog antes de copiar paquetes.",
            "Respalda la Memory Card y el contenido del USB antes de cambiar el bootloader o kernel.",
            "Confirma las funciones en hardware PS2 y revisa avisos de compatibilidad específicos.",
          ],
        },
      ],
    },
  },
]