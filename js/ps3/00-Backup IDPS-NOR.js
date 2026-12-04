const ps3Backup = [
  // Backup IDPS, ACT.DAT y NOR
  {
    console: "PS3",
    name: "Backup PS3 (IDPS, ACT.DAT y NOR)",
    image: "img/PS3/backup-idps-nor.jpg",

    description:
      "Guía para realizar copias de seguridad de IDPS, ACT.DAT y la memoria NOR de PlayStation 3.",

    website: "https://www.ps3xploit.me/",

    downloads: [
      {
        name: "PS3Xploit Oficial",
        url: "https://www.ps3xploit.me/",
      },
    ],

    guide: {
      function:
        "Permite respaldar el identificador único de la consola (IDPS), el archivo ACT.DAT asociado a la activación de PSN y la memoria flash NOR.",

      compatibility: {
        HEN: "✅ Compatible",
        USB: "✅ FAT32",
        Internet: "✅ Requerido",
      },

      requirements: [
        "PlayStation 3 compatible",
        "HEN instalado",
        "Pendrive FAT32",
        "Conexión a Internet",
      ],

      installation: [
        "Conectar un USB FAT32.",
        "Abrir el navegador de Internet.",
        "Acceder al host de PS3Xploit.",
        "Ejecutar la utilidad deseada.",
        "Guardar los archivos generados en un lugar seguro.",
      ],

      usage:
        "Los respaldos obtenidos permiten conservar información única de la consola para recuperación y mantenimiento.",

      notes:
        "Se recomienda guardar varias copias en diferentes dispositivos y nunca compartir archivos como IDPS o ACT.DAT.",

      version: "Actual",
      author: "PS3Xploit Team",

      details: [
        {
          title: "¿Qué es IDPS?",
          description: "Identificador único de cada consola PlayStation 3.",
          items: [
            "Es exclusivo de cada consola.",
            "Se utiliza para identificar el sistema.",
            "Es recomendable realizar un respaldo.",
            "Conservar siempre una copia segura.",
          ],
        },

        {
          title: "¿Qué es ACT.DAT?",
          description: "Archivo asociado a la activación de contenido digital.",
          items: [
            "Se genera al activar una cuenta PSN.",
            "Contiene datos de activación.",
            "Es útil para respaldos personales.",
            "Debe guardarse junto al IDPS.",
          ],
        },

        {
          title: "Backup IDPS y ACT.DAT",
          description:
            "Proceso para obtener una copia de seguridad del IDPS y ACT.DAT.",
          items: [
            "Abrir el Navegador de Internet.",
            "Acceder al host de PS3Xploit o Nuestra WEB.",
            "Entrar en Utilidades.",
            "Seleccionar Backup IDPS.",
            "Presionar Initialize ACT/IDPS Dumper.",
            "Esperar la carga completa.",
            "Seleccionar Dump ACT.DAT & IDPS.",
            "Esperar la generación de los archivos.",
          ],
        },

        {
          title: "Verificar archivos generados",
          description: "Comprobar que el respaldo se realizó correctamente.",
          items: [
            "Retirar el USB.",
            "Conectarlo al PC.",
            "Comprobar que existen los archivos act.dat.",
            "Comprobar que existe idps.hex.",
            "Guardar varias copias de seguridad.",
          ],
        },

        {
          title: "Backup NOR",
          description:
            "Crear una copia de seguridad completa de la memoria NOR.",
          items: [
            "Abrir el Navegador de Internet.",
            "Acceder al host de PS3Xploit  o Nuestra WEB.",
            "Entrar en Utilidades.",
            "Seleccionar Backup NOR USB.",
            "Presionar Initialize Exploitation.",
            "Esperar la finalización del proceso.",
            "No apagar la consola durante la extracción.",
          ],
        },

        {
          title: "Comprobar Backup NOR",
          description: "Verificar la copia de seguridad de la memoria flash.",
          items: [
            "Retirar el USB.",
            "Conectarlo al PC.",
            "Comprobar que el archivo NOR fue generado.",
            "Guardar copias en distintos dispositivos.",
            "Conservar el respaldo original sin modificar.",
          ],
        },

        {
          title: "Recomendaciones",
          description: "Buenas prácticas para conservar los respaldos.",
          items: [
            "Guardar una copia en el PC.",
            "Guardar una copia en la nube.",
            "No modificar los archivos originales.",
            "No compartir IDPS ni ACT.DAT.",
            "Mantener los respaldos identificados con el modelo de consola.",
          ],
        },
      ],
    },
  },
]