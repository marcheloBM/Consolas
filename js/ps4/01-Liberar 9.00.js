const ps4Liberar = [
  // Liberar PS4
  {
    console: "PS4",
    name: "Liberar PS4",
    image: "img/PS4/liberar-ps4.jpg",

    description:
      "Guía para utilizar el exploit compatible con PlayStation 4 y ejecutar GoldHEN en versiones soportadas del sistema.",

    website: null,

    downloads: [
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/KY4hAISY#S3eo7XFGwx1HYH3fAVYyBw",
      },
    ],

    guide: {
      function:
        "Permite cargar GoldHEN y habilitar funciones homebrew en consolas PS4 compatibles.",

      compatibility: {
        5.05: "✅ Compatible",
        6.72: "✅ Compatible",
        "7.00": "✅ Compatible",
        7.02: "✅ Compatible",
        "7.50": "✅ Compatible",
        7.51: "✅ Compatible",
        7.55: "✅ Compatible",
        "9.00": "✅ Compatible",
        "11.00": "✅ Compatible",
      },

      requirements: [
        "PlayStation 4 compatible",
        "Conexión a Internet",
        "USB exFAT (según versión)",
        "GoldHEN",
      ],

      installation: [
        "Comprobar la versión del sistema.",
        "Configurar el acceso al host.",
        "Ejecutar el exploit compatible.",
        "Cargar GoldHEN.",
      ],

      usage:
        "Permite cargar GoldHEN desde un host compatible utilizando el navegador de PS4.",

      notes:
        "Si la consola utiliza una versión no compatible será necesario actualizar manualmente a una versión soportada antes de continuar.",

      version: "Tutorial",
      author: "MarcheBMPC",

      details: [
        {
          title: "Versiones Compatibles",
          description: "Firmwares soportados.",
          items: [
            "5.05",
            "6.72",
            "7.00",
            "7.02",
            "7.50",
            "7.51",
            "7.55",
            "9.00",
            "11.00",
          ],
        },

        {
          title: "Comprobar Firmware",
          description: "Verificar versión instalada.",
          items: [
            "Ajustes.",
            "Sistema.",
            "Información del sistema.",
            "Revisar versión actual.",
          ],
        },

        {
          title: "Preparar la Consola",
          description: "Evitar actualizaciones automáticas.",
          items: [
            "Conectar Internet.",
            "Cancelar descargas automáticas.",
            "Deshabilitar actualizaciones.",
            "Preparar el exploit.",
          ],
        },

        {
          title: "Disable Updates",
          description: "Bloquear actualizaciones automáticas.",
          items: [
            "Abrir host compatible.",
            "Buscar Payloads.",
            "Ejecutar Disable Updates.",
            "Confirmar el bloqueo.",
          ],
        },

        {
          title: "Cargar GoldHEN",
          description: "Activar el exploit.",
          items: [
            "Abrir navegador.",
            "Entrar al host compatible.",
            "Seleccionar firmware.",
            "Ejecutar GoldHEN.",
          ],
        },

        {
          title: "Resultado",
          description: "Funciones habilitadas.",
          items: ["Homebrew.", "FPKG.", "FTP.", "Debug Settings."],
        },

        {
          title: "USB 9.00",
          description: "Uso recomendado para firmware 9.00.",
          items: [
            "Preparar USB.",
            "Conectar cuando se solicite.",
            "Esperar la carga.",
            "Retirar cuando finalice.",
          ],
        },

        {
          title: "Ventajas",
          description: "Funciones desbloqueadas.",
          items: [
            "Ejecución de Homebrew.",
            "Instalación FPKG.",
            "Servidor FTP.",
            "Herramientas avanzadas.",
          ],
        },

        {
          title: "Aplicaciones Relacionadas",
          description: "Primeras herramientas recomendadas.",

          items: [
            "GoldHEN",
            "Homebrew Store",
            "PS4 Xplorer",
            "ItemzFlow",
            "Apollo Save Tool",
          ],
        },
      ],
    },
  },
];