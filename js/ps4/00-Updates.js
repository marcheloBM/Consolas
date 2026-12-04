const ps4Update = [
  // Actualizar o Reinstalar PS4
  {
    console: "PS4",
    name: "Actualizar o Reinstalar PS4",
    image: "img/PS4/update-ps4.jpg",

    description:
      "Guía para actualizar o reinstalar el software del sistema de PlayStation 4 mediante USB y Modo Seguro.",

    website: "https://www.playstation.com/",

    downloads: [
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/aUxD0L4L#la4NaqIURDRFvgnMHtIlbw",
      },
      {
        name: "Web No Oficial",
        url: "https://darthsternie.net/ps4-firmwares/",
      },
    ],

    guide: {
      function:
        "Permite actualizar o reinstalar el firmware de PlayStation 4 usando un dispositivo USB.",

      compatibility: {
        PS4: "✅ Compatible",
        USB: "✅ exFAT",
        OFW: "✅ Compatible",
      },

      requirements: [
        "PlayStation 4",
        "USB en formato exFAT",
        "Archivo PS4UPDATE.PUP",
      ],

      installation: [
        "Descargar el firmware.",
        "Preparar el USB.",
        "Copiar el archivo PS4UPDATE.PUP.",
        "Entrar al Modo Seguro.",
      ],

      usage:
        "Permite actualizar el sistema o reinstalar completamente el software de PlayStation 4.",

      notes:
        "La reinstalación elimina el contenido almacenado en la consola, mientras que la actualización mantiene los datos del usuario si el sistema funciona correctamente.",

      version: "Tutorial",
      author: "MarcheBMPC",

      details: [
        {
          title: "Requisitos",
          description: "Material necesario.",

          items: ["USB exFAT.", "PS4UPDATE.PUP.", "PlayStation 4."],
        },

        {
          title: "Preparar USB",
          description: "Estructura correcta.",

          items: ["PS4", "UPDATE", "PS4UPDATE.PUP"],
        },

        {
          title: "Modo Seguro",
          description: "Acceso al Recovery Mode.",

          items: [
            "Apagar la consola.",
            "Mantener presionado POWER.",
            "Escuchar el segundo pitido.",
            "Conectar mando por USB.",
          ],
        },

        {
          title: "Actualizar Sistema",
          description: "Mantener instalación actual.",

          items: [
            "Seleccionar opción 3.",
            "Actualizar software del sistema.",
            "Detectar USB.",
            "Seguir instrucciones.",
          ],
        },

        {
          title: "Reinstalar Sistema",
          description: "Instalación limpia.",

          items: [
            "Seleccionar opción 7.",
            "Reinstalar software del sistema.",
            "Detectar PS4UPDATE.PUP.",
            "Esperar finalización.",
          ],
        },

        {
          title: "Archivo PUP",
          description: "Firmware utilizado.",

          items: [
            "PS4UPDATE.PUP",
            "Versión de actualización.",
            "Versión de reinstalación.",
          ],
        },

        {
          title: "Cuándo utilizarlo",
          description: "Casos recomendados.",

          items: [
            "Error de sistema.",
            "Disco duro reemplazado.",
            "Consola bloqueada.",
            "Actualizar firmware.",
          ],
        },

        {
          title: "Ventajas",
          description: "Beneficios principales.",

          items: [
            "Instalación limpia.",
            "Recuperación del sistema.",
            "Actualización manual.",
            "Compatible con todas las PS4.",
          ],
        },

        {
          title: "Tutoriales Relacionados",
          description: "Guías recomendadas.",

          items: [
            "Modo Seguro PS4",
            "Instalar GoldHEN",
            "PS4 Xplorer",
            "Homebrew Store",
          ],
        },
      ],
    },
  },
];