const ps2BlueRetro = [
  //BlueRetro
  {
    console: "PS2",

    name: "Wireless Controller Adapter BlueRetro",

    image: "img/PS2/BlueRetro.jpg",

    description:
      "Firmware y plataforma Bluetooth para adaptadores físicos BlueRetro compatibles con PS2, que permiten conectar mandos inalámbricos a la consola.",

    website: "https://github.com/darthcloud/BlueRetro",

    downloads: [
      {
        name: "GitHub Release",
        url: "https://github.com/darthcloud/BlueRetro/releases",
      },
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/uQRlBSZD#Bl1MOXK-UdYvC0waNsxcKw",
      },
    ],

    guide: {
      function:
        "BlueRetro es un adaptador Bluetooth para consolas retro. En PS2, un receptor físico compatible conecta mandos inalámbricos y ofrece configuración de botones, perfiles y actualización de firmware OTA.",

      compatibility: {
        Hardware:
          "Se necesita un receptor/adaptador BlueRetro físico compatible con PS2; el firmware por sí solo no convierte la consola ni el mando.",
        "Revisión de placa":
          "El firmware se distribuye en paquetes distintos para HW1 y HW2; confirma la revisión de tu adaptador antes de descargar o actualizar.",
        Mandos:
          "El proyecto lista mandos Wii, Switch, PS3, PS4/PS5, Xbox One/Series y dispositivos HID; revisa la guía de emparejamiento para el modelo exacto.",
        Configuración:
          "La Web Bluetooth de BlueRetro se admite en Chrome de escritorio o Android.",
      },

      requirements: [
        "PlayStation 2 y adaptador/receptor BlueRetro compatible con su puerto de mando.",
        "Mando Bluetooth compatible y cargado.",
        "Para configurar o actualizar: dispositivo con Chrome de escritorio o Android y Bluetooth LE.",
        "Archivo de firmware correspondiente exactamente a la revisión HW1 o HW2 del adaptador.",
      ],

      installation: [
        "Conectar el adaptador BlueRetro compatible al puerto de mando de la PS2 y encender la consola.",
        "Para emparejar, activar el modo de búsqueda del adaptador y poner el mando Bluetooth en modo de sincronización.",
        "Si se actualiza el firmware, desconectar todos los mandos del adaptador antes de iniciar la conexión OTA.",
        "Abrir la página oficial de OTA en Chrome y conectar con BlueRetro mediante Web Bluetooth.",
        "Extraer el ZIP del firmware y elegir el archivo BlueRetro_*.bin que corresponda a la revisión de hardware del adaptador.",
        "Pulsar Update Firmware y esperar hasta que el proceso llegue al 100 % y el dispositivo se desconecte de la página.",
      ],

      usage:
        "Una vez emparejado, usa el mando inalámbrico como controlador de la PS2. La página Advance Config permite ajustar tipo de salida, botones, ejes y perfiles; desconecta los mandos antes de entrar al modo de configuración Bluetooth.",

      notes:
        "El repositorio de BlueRetro fue archivado el 14 de diciembre de 2025 y ya no recibe mantenimiento. No instales un firmware HW1 en una placa HW2 ni al revés. La guía oficial advierte que OTA puede tardar unos 10 minutos en una laptop y más desde un teléfono; no desconectes el adaptador durante la actualización.",

      version: "v25.04 (repositorio archivado)",

      author: "BlueRetro / darthcloud",

      details: [
        {
          title: "Emparejar un mando Bluetooth",

          description:
            "El comportamiento predeterminado pone al adaptador en modo de búsqueda cuando no hay mandos conectados.",

          items: [
            "Encender la PS2 con el adaptador conectado; el LED pulsante indica modo de búsqueda.",
            "Poner el mando compatible en modo de sincronización y completar el emparejamiento.",
            "En conexiones posteriores, normalmente basta con encender el mando o pulsar un botón.",
            "Si el adaptador está en modo manual, activa el emparejamiento con el botón BOOT según la guía del modelo.",
          ],
        },
        {
          title: "Actualizar firmware por OTA",

          description:
            "La actualización se realiza desde el sitio de BlueRetro usando Web Bluetooth.",

          items: [
            "Desconectar todos los mandos del adaptador.",
            "En Chrome de escritorio o Android, abrir blueretro.io/ota.html y conectar el dispositivo.",
            "Descomprimir el ZIP de firmware correspondiente a HW1 o HW2.",
            "Seleccionar el archivo BlueRetro_*.bin adecuado para ese adaptador y pulsar Update Firmware.",
            "Esperar a que llegue al 100 % y a que BlueRetro se desconecte de la página; esa desconexión indica que terminó.",
            "No apagar ni desconectar el adaptador durante el proceso.",
          ],
        },
        {
          title: "Configuración adicional",

          description:
            "La configuración avanzada también permite personalizar controles y guardar perfiles.",

          items: [
            "Usar Advance Config para elegir el tipo de salida y ajustar botones o ejes.",
            "Usar Presets para cargar mapeos predefinidos y guardar los cambios para cada mando.",
            "Consultar la guía de emparejamiento para confirmar pasos específicos del controlador Bluetooth.",
          ],
        },
      ],
    },
  },
]