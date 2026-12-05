const ps2APPdePC = [
  //OPL Manager
  {
    console: "PS2",

    name: "OPL Manager",

    image: "img/PS2/OPLManager.jpg",

    description:
      "Herramienta para Windows que detecta juegos de PS2 en un dispositivo y ayuda a descargar carátulas, discos, logotipos y editar la información CFG usada por OPL.",

    website: "https://oplmanager.com/site/index.php",

    downloads: [
      {
        name: "WEB Oficial",
        url: "https://static2.oplmanager.com/releases/OPL_Manager_V24.zip",
      },
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/7IYE3JQT#viGBs1qKb6Wzey-hG6l85A",
      },
    ],

    guide: {
      function:
        "Administra información y material gráfico de juegos para Open PS2 Loader. Puede escanear la ubicación de los juegos, descargar carátulas, imágenes de disco o logotipos y editar los archivos CFG.",

      compatibility: {
        Sistema: "Windows 7 SP1 o superior.",
        Runtime:
          ".NET 6 Runtime; el sitio oficial ofrece instaladores x86 y x64.",
        OPL: "Administra archivos y recursos para juegos usados con OPL.",
      },

      requirements: [
        "PC con Windows 7 SP1 o superior.",
        ".NET 6 Runtime instalado (x86 o x64, según el sistema).",
        "Dispositivo o carpeta con los juegos que se desean gestionar.",
        "Conexión a Internet para descargar recursos gráficos desde los servidores de OPL Manager.",
      ],

      installation: [
        "Descargar OPL Manager v24 desde el sitio oficial y extraer el archivo ZIP.",
        "Instalar .NET 6 Runtime si todavía no está instalado.",
        "Abrir OPL Manager y seleccionar el idioma preferido si se solicita.",
        "Indicar la ruta del dispositivo o carpeta que contiene los juegos; la aplicación puede crear las carpetas necesarias.",
      ],

      usage:
        "Una vez seleccionada la ruta, deja que OPL Manager detecte los juegos. Elige los recursos gráficos que quieres descargar y pulsa comenzar. Para añadir o corregir información, usa Edit CFG y guarda los cambios.",

      notes:
        "El mirror MEGA podría no ser la versión más reciente; se recomienda la descarga oficial v24. Según el sitio oficial, las versiones anteriores a V23 ya no son compatibles con la descarga y subida de ART.",

      version: "V24",

      author: "OPL Manager",

      details: [
        {
          title: "Añadir carátulas e información",

          description: "Este flujo resume los pasos de OPL Manager.",

          items: [
            "Abrir la aplicación y seleccionar el idioma si es el primer inicio.",
            "Indicar la ruta del USB u otra carpeta donde están los juegos.",
            "Esperar a que OPL Manager detecte la biblioteca.",
            "Seleccionar los recursos que se desean obtener, como carátulas, discos o logotipos, y comenzar la descarga.",
            "Usar Edit CFG para corregir o completar los datos del juego.",
          ],
        },
        {
          title: "Tipos de recursos gráficos",

          description:
            "La documentación oficial lista recursos ART y sus tamaños recomendados para OPL.",

          table: {
            headers: ["Recurso", "Nombre", "Tamaño", "Formato"],
            rows: [
              ["Carátula frontal PS2", "COV", "140 × 200", "PNG"],
              ["Lomo PS2", "LAB", "18 × 240", "PNG"],
              ["Carátula trasera PS2", "COV2", "242 × 344", "PNG"],
              ["Disco", "ICO", "64 × 64", "PNG"],
              ["Logotipo", "LGO", "300 × 125", "PNG"],
              ["Fondo", "BG", "640 × 480", "PNG"],
            ],
          },
        },
      ],
    },
  },
  //OPL Server
  {
    console: "PS2",

    name: "OPL Server",

    image: "img/PS2/OPLServer.jpg",

    description:
      "Servidor SMBv1 para conectar Open PS2 Loader a una carpeta compartida del PC y acceder a juegos por la red local.",

    website: "https://github.com/elmariolo/OPL-Server",

    downloads: [
      {
        name: "GitHub Releases",
        url: "https://github.com/elmariolo/OPL-Server/releases/latest",
      },
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/iAhAhbpD#s_n6rtINweFYGjc-H_5OdA",
      },
    ],

    guide: {
      function:
        "Proporciona un servidor SMBv1 dedicado para que OPL acceda a juegos alojados en una carpeta compartida del PC, sin tener que copiarlos a un USB.",

      compatibility: {
        "Sistema operativo":
          "La guía existente indica Windows 7 o superior; el README del proyecto no especifica requisitos detallados.",
        Protocolo: "SMBv1/Samba, según la descripción del proyecto.",
        Red: "La PS2 y el PC deben estar conectados a la misma red local.",
      },

      requirements: [
        "PC Windows que pueda ejecutar OPL Server.",
        "PlayStation 2 con Open PS2 Loader y conexión a la misma red local que el PC.",
        "Carpeta de juegos preparada para OPL, por ejemplo PS2/DVD para juegos en formato ISO.",
        "Configurar el servidor y OPL con el mismo puerto, nombre de recurso compartido e IP del PC.",
      ],

      installation: [
        "Descargar OPL Server desde GitHub Releases y extraerlo.",
        "Elegir la carpeta de juegos para compartir; la versión 2.0 permite seleccionar la ruta y el puerto del servidor.",
        "Iniciar OPLServer.exe y permitir el acceso solo en la red privada de confianza, si el Firewall de Windows solicita autorización.",
        "En OPL, configurar los ajustes de red con la IP del PC, el puerto del servidor y el nombre del recurso compartido.",
        "Guardar los cambios y abrir la sección SMB en OPL para comprobar que aparecen los juegos.",
      ],

      usage:
        "Inicia el servidor en el PC y mantenlo ejecutándose mientras OPL accede a la carpeta compartida. En OPL usa la IP local actual del PC, el puerto configurado en el servidor y el nombre del recurso compartido.",

      notes:
        "SMBv1 es un protocolo antiguo con riesgos de seguridad. Úsalo solo en una red local privada y de confianza; evita exponer el puerto a Internet, habilitar SMB1 globalmente o conceder permisos de escritura/control total a Everyone. La guía usa el puerto 1024 como ejemplo, pero v2.0 permite elegir otro. El mirror MEGA podría no corresponder a la última versión.",

      version: "v2.0 (24 de agosto de 2022)",

      author: "elmariolo",

      details: [
        {
          title: "Preparar la carpeta de juegos",

          description:
            "La configuración de ejemplo usa una carpeta PS2 compartida y coloca las imágenes en subcarpetas según el tipo de juego.",

          items: [
            "Crear o seleccionar la carpeta PS2 que se compartirá con OPL.",
            "Para juegos en ISO, usar la ruta PS2/DVD.",
            "Configurar OPL Manager para trabajar directamente sobre la carpeta PS2 si se van a administrar nombres o carátulas.",
            "La carpeta y los archivos deben tener permisos de lectura para el usuario con el que se ejecuta OPL Server.",
          ],
        },
        {
          title: "Configurar OPL",

          description:
            "Los valores de conexión en OPL deben coincidir con los valores configurados en OPL Server.",

          items: [
            "En Network Settings, habilitar Advanced Options y seleccionar IP como tipo de dirección.",
            "Introducir la IP local del PC y el puerto que usa OPL Server; la configuración de ejemplo usa 1024.",
            "Escribir PS2 como nombre del recurso compartido si esa es la carpeta configurada en el servidor.",
            "Guardar los ajustes y revisar la sección SMB. Si el router cambia la IP del PC, actualizar la dirección en OPL.",
          ],
        },
        {
          title: "Precauciones de red",

          description:
            "Las instrucciones antiguas incluyen ajustes de seguridad que conviene adaptar a la configuración actual de Windows.",

          items: [
            "No expongas SMBv1 ni el puerto del servidor a Internet; limita el uso a una red local confiable.",
            "Si el Firewall solicita una regla, permite el acceso solo en el perfil de red privada y restringe los equipos de origen cuando sea posible.",
            "Evita compartir con Everyone con control total; concede únicamente los permisos mínimos necesarios.",
            "No habilites globalmente el componente de Windows SMB 1.0/CIFS sin confirmar que esta aplicación lo requiere; SMBv1 es un protocolo obsoleto.",
          ],
        },
      ],
    },
  },
  //PSXiSO Compression Tool
  {
    console: "PS2",

    name: "PSXiSO Compression Tool",

    image: "img/PS2/PSXiSOCompressionTool.jpg",

    description:
      "Interfaz para convertir y comprimir imágenes de juegos de PS2 con herramientas como ZISO, CHDMan y MaxCSO. ZSO es la opción recomendada para probar con OPL.",

    website:
      "https://www.psx-place.com/threads/psxiso-compression-tool-chd-zso-cso.37543/",

    downloads: [
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/qA4ABR5Q#EndB6bpNyeAeZBNP6gTP5g",
      },
      {
        name: "Tema de PSX-Place",
        url: "https://www.psx-place.com/threads/psxiso-compression-tool-chd-zso-cso.37543/",
      },
    ],

    guide: {
      function:
        "Facilita la conversión de imágenes de juegos mediante distintas utilidades incluidas o integradas, como chdman, ziso, maxcso y bin2iso. La opción ZSO permite preparar juegos para probarlos con OPL.",

      compatibility: {
        Sistema: "Aplicación de escritorio para Windows (PSXiSO.exe).",
        Entrada: "Admite imágenes ISO y BIN/CUE, según la guía disponible.",
        Salida:
          "La herramienta ofrece opciones relacionadas con ZSO, CHD y CSO; comprueba por separado qué formatos acepta tu versión de OPL.",
      },

      requirements: [
        "PC con Windows para ejecutar PSXiSO.exe.",
        "Imagen propia de un juego compatible, en ISO o BIN/CUE.",
        "Espacio libre suficiente para conservar la imagen original y crear la imagen convertida.",
        "USB FAT32 o una ubicación de red compartida si se copiará el resultado para OPL.",
      ],

      installation: [
        "Descargar y extraer PSXiSO Compression Tool.",
        "Ejecutar PSXiSO.exe desde la carpeta extraída. Si presenta problemas al iniciarse desde una ubicación protegida, probar una carpeta local con permisos adecuados.",
        "Copiar o seleccionar la imagen del juego y elegir el formato de salida que se quiera probar.",
        "Para preparar un juego para OPL, seleccionar ZSO y Output as Filename para conservar el nombre del archivo.",
        "Esperar a que termine la conversión y comprobar que el archivo resultante esté completo antes de copiarlo a la biblioteca.",
      ],

      usage:
        "Selecciona la imagen, elige ZSO y Output as Filename, y pulsa ziso para iniciar la conversión. Luego copia el archivo resultante a la carpeta DVD del USB o del servidor SMB utilizado por OPL.",

      notes:
        "ZSO es la opción recomendada para probar con OPL, pero no se garantiza que todas las salidas (CHD o CSO) sean compatibles con cada versión o dispositivo. Verifica la compatibilidad antes de convertir toda la biblioteca. Conserva una copia de la imagen original: la compresión no garantiza que el resultado quede por debajo del límite de 4 GB por archivo de FAT32.",

      version: "Consultar el tema de PSX-Place",

      author: "PSXiSO / autor del tema en PSX-Place",

      details: [
        {
          title: "Conversión recomendada",

          description:
            "Este procedimiento prepara una imagen ZSO para probarla desde OPL.",

          items: [
            "Abrir PSXiSO.exe y seleccionar la imagen ISO.",
            "Elegir ZSO como formato de salida y activar Output as Filename para conservar el nombre.",
            "Pulsar ziso y esperar a que finalice el proceso.",
            "Copiar el archivo convertido a DVD dentro del USB o de la carpeta compartida por SMB.",
          ],
        },
        {
          title: "Formatos y precauciones",

          description:
            "PSXiSO reúne varias utilidades de conversión; el formato de salida debe elegirse según el loader y el dispositivo de destino.",

          items: [
            "La interfaz permite trabajar con imágenes BIN/CUE e ISO.",
            "Entre las utilidades incluidas se nombran ziso para ZSO, chdman para CHD, maxcso para CSO y bin2iso.",
            "Que una opción aparezca en PSXiSO no significa que OPL pueda cargarla: consulta la documentación de tu versión de OPL.",
            "Mantén las imágenes originales y prueba primero un juego; revisa también el tamaño final si el destino es FAT32.",
          ],
        },
      ],
    },
  },
  //JLojch
  {
    console: "PS2",

    name: "JLojch",

    image: "img/PS2/JLojch.png",

    description:
      "Aplicación para consultar y mantener información de compatibilidad de juegos de PS2 con distintos métodos de carga y emulación.",

    website: "https://github.com/nokiajavi/JLojch",

    downloads: [
      {
        name: "GitHub Releases",
        url: "https://github.com/nokiajavi/JLojch/releases",
      },
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/3UwUxTiQ#cuW5mvjLtWg80hLsEjOqag",
      },
    ],

    guide: {
      function:
        "Permite consultar, añadir, modificar y borrar registros de compatibilidad de juegos de PlayStation 2 para diferentes métodos de carga o emulación.",

      compatibility: {
        HDLoader: "Incluido en la base de compatibilidad.",
        "Open PS2 Loader": "Incluido en la base de compatibilidad.",
        "USBExtreme / USBAdvance": "Incluidos en la base de compatibilidad.",
        ESR: "Incluido en la base de compatibilidad.",
        PCSX2: "Incluido en la base de compatibilidad.",
      },

      requirements: [
        "PC compatible con el instalador Windows o con Java para ejecutar el archivo JAR.",
        "JLojch v4.72 o la versión más reciente disponible en GitHub Releases.",
      ],

      installation: [
        "Descargar el instalador Windows, el archivo JAR o el paquete portable desde GitHub Releases.",
        "En Windows, ejecutar JLojchSetup_v4.72.exe; para la versión JAR, tener Java instalado y abrir JLojch.jar.",
        "Si se usa la versión portable, extraer el archivo RAR y ejecutar la aplicación desde la carpeta extraída.",
      ],

      usage:
        "Busca el juego en JLojch y revisa los datos de compatibilidad asociados a HDLoader, OPL, USBExtreme/USBAdvance, ESR o PCSX2. La aplicación también permite añadir, modificar y eliminar entradas de sus listados.",

      notes:
        "La base de compatibilidad es una referencia para comparar métodos de carga; el resultado puede variar según la revisión de OPL, la consola, el juego y la configuración. Verifica los datos antes de cambiar una instalación funcional.",

      version: "4.72",

      author: "nokiajavi",

      details: [
        {
          title: "Métodos incluidos",

          description:
            "JLojch reúne listados de compatibilidad de varios métodos de carga y emulación de PS2.",

          items: [
            "HDLoader y HDAdvance.",
            "Open PS2 Loader.",
            "USBExtreme y USBAdvance.",
            "ESR.",
            "PCSX2.",
          ],
        },
        {
          title: "Consulta y edición de datos",

          description:
            "La aplicación está diseñada para consultar y contribuir a los listados de compatibilidad.",

          items: [
            "Localizar un juego en los listados para consultar la información disponible.",
            "Comparar el resultado correspondiente al método de carga o emulación que se planea usar.",
            "JLojch permite añadir, modificar o eliminar registros; comprueba cuidadosamente los datos antes de guardarlos.",
            "La release 4.72 ofrece instalador Windows, JAR y paquete portable.",
          ],
        },
      ],
    },
  },
  //USBUtil
  {
    console: "PS2",

    name: "USBUtil",

    image: "img/PS2/USBUTIL.jpg",

    description:
      "Herramienta para preparar juegos de PS2 desde imágenes ISO y gestionarlos en una unidad USB FAT32 mediante el formato de juegos USB de OPL.",

    website:
      "https://www.psx-place.com/resources/usbutil-by-iseko-translated-by-jbliz7665.679/",

    downloads: [
      {
        name: "Recurso de PSX-Place",
        url: "https://www.psx-place.com/resources/usbutil-by-iseko-translated-by-jbliz7665.679/",
      },
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/jBx3QSRZ#Hsn4XZsSHdvyi-sZfNXREQ",
      },
    ],

    guide: {
      function:
        "Crea entradas de juegos para USB desde imágenes ISO, administra la lista guardada en ul.cfg y permite añadir, renombrar o eliminar juegos.",

      compatibility: {
        Almacenamiento: "Unidad USB formateada en FAT32.",
        "Open PS2 Loader":
          "Usa el formato de juegos USB gestionado por USBUtil; configura OPL para detectar juegos USB.",
      },

      requirements: [
        "PC con Windows para ejecutar USBUtil v2.2 rev1.0.exe.",
        "Unidad USB en formato FAT32.",
        "Imagen ISO de un juego de PS2.",
        "Espacio libre en la unidad USB para los archivos generados.",
      ],

      installation: [
        "Descargar y extraer USBUtil.rar.",
        "Abrir USBUtil v2.2 rev1.0.exe desde la carpeta extraída.",
        "Conectar la unidad USB FAT32 al PC y preparar la imagen ISO de origen.",
      ],

      usage:
        "En USBUtil, selecciona Archivo > Crear juego desde ISO, elige una o varias imágenes, selecciona la unidad USB de destino y pulsa Crear. Deja Medio en AUTO y usa un nombre de juego de hasta 32 caracteres. Para continuar una biblioteca existente, abre su archivo ul.cfg.",

      notes:
        "Copia ISOs pequeñas directamente a DVD o usa USBUtil para preparar juegos en el formato USB gestionado por ul.cfg. FAT32 no admite archivos individuales de 4 GB o más; conserva una copia de las ISOs originales y verifica el resultado en OPL.",

      version: "v2.2 rev1.0",

      author: "ISEKO; traducción de JBLiz7665",

      details: [
        {
          title: "Crear juegos desde ISO",

          description:
            "Prepara uno o más juegos en la unidad USB y crea o actualiza su lista ul.cfg.",

          items: [
            "Abrir Archivo > Crear juego desde ISO.",
            "Elegir la carpeta de origen que contiene las ISOs; se puede seleccionar una o varias.",
            "Seleccionar como destino la unidad USB correspondiente.",
            "Opcionalmente, editar el nombre del juego; la guía recomienda no superar 32 caracteres.",
            "Dejar Medio en AUTO, pulsar Crear y esperar a que finalice el proceso.",
            "Cerrar la ventana y comprobar que el juego aparezca en la lista de USBUtil.",
          ],
        },
        {
          title: "Continuar o modificar una lista",

          description:
            "Para añadir juegos a una biblioteca ya preparada, abre el ul.cfg existente desde la unidad de destino.",

          items: [
            "Seleccionar Abrir juegos ul.cfg.",
            "Buscar la carpeta de la unidad USB y abrir el ul.cfg existente.",
            "Añadir más juegos con Archivo > Crear juego desde ISO.",
            "Usar los controles de USBUtil para renombrar o eliminar entradas según sea necesario.",
          ],
        },
      ],
    },
  },
  //PSUManager
  {
    console: "PS2",

    name: "PSUManager",

    image: "img/PS2/PSUManager.png",

    description:
      "Administrador multiplataforma de archivos PSU para partidas guardadas de PlayStation 2. Permite crear y extraer archivos de respaldo de Memory Card.",

    website: "https://git.techwritescode.dev/techwritescode/PSUManager",

    downloads: [
      {
        name: "GitHub Releases",
        url: "https://git.techwritescode.dev/techwritescode/PSUManager/releases",
      },
      {
        name: "Mirror MEGA (pendiente)",
        url: "https://mega.nz/folder/WQQTGJiY#FI9oE-UY4dHyF2WAFclzpA",
      },
    ],

    guide: {
      function:
        "Crea archivos de respaldo .psu a partir de partidas de PS2 y extrae el contenido de archivos .psu existentes. El proyecto incluye una interfaz gráfica y asociación de archivos/contexto en el sistema.",

      compatibility: {
        Windows: "Instalador MSI x64 disponible en la release v1.0.1.",
        Linux:
          "El repositorio incluye instrucciones para compilar e instalar desde el código fuente; el paquete Linux no figura como publicado en la release.",
        Formato: "Archivos de respaldo de partidas de PS2 con extensión .psu.",
      },

      requirements: [
        "PC con Windows x64 para instalar el MSI publicado.",
        "Para compilar en Linux: CMake 3.21 o superior, compilador C++17 y wxWidgets 3.2.",
        "Archivo .psu o carpeta de partida de PS2 que se desea respaldar o extraer.",
      ],

      installation: [
        "Descargar psumanager-v1.0.1-windows-amd64.msi desde la release oficial e instalarlo.",
        "En Linux, seguir las instrucciones de compilación del README; la release indica que el empaquetado Linux no fue publicado.",
        "Abrir PSUManager desde el sistema o asociar los archivos .psu con la aplicación si se desea.",
      ],

      usage:
        "Usa PSUManager para crear un archivo .psu desde una partida de PS2 o para extraer una partida desde un archivo .psu. El menú contextual del sistema también permite acceder a las acciones disponibles para esos archivos.",

      notes:
        "La opción Open extrae la partida a un archivo temporal y la abre con la aplicación predeterminada, pero no detecta cambios ni los escribe de vuelta en el archivo .psu. Guarda y verifica tus respaldos antes de modificar o reemplazar archivos.",

      version: "v1.0.1",

      author: "techwritescode",

      details: [
        {
          title: "Crear y extraer respaldos",

          description:
            "PSUManager está enfocado en el formato de archivo .psu de partidas guardadas de PlayStation 2.",

          items: [
            "Crear archivos .psu para respaldar partidas.",
            "Extraer el contenido de un archivo .psu.",
            "Usar la interfaz gráfica o las acciones del sistema operativo disponibles tras la instalación.",
            "Conservar una copia independiente de los archivos originales antes de realizar cambios.",
          ],
        },
        {
          title: "Integración con el sistema",

          description:
            "El programa ofrece asociación de archivos y acciones desde el menú contextual del sistema.",

          items: [
            "En Windows 11, el menú contextual clásico aparece dentro de Show more options (Mostrar más opciones).",
            "La opción Open abre una extracción temporal con la aplicación predeterminada.",
            "Los cambios realizados sobre esa extracción temporal no se guardan automáticamente dentro del archivo .psu.",
            "El mirror MEGA queda pendiente; usa la release oficial para descargar la versión publicada.",
          ],
        },
      ],
    },
  },
]
