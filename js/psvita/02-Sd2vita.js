const psvitaSD2Vita = [
  // SD2Vita
  {
    console: "PS Vita",

    name: "SD2Vita: microSD",

    image: "img/PSVita/Sd2vita.jpg",

    description:
      "Configura un adaptador físico SD2Vita para usar una tarjeta microSD como almacenamiento ux0 en una PS Vita con homebrew habilitado.",

    guide: {
      function:
        "SD2Vita permite montar una microSD en la ranura de tarjetas de juego de la Vita. Requiere el adaptador y un plugin de almacenamiento compatible; no funciona por sí sola como una tarjeta oficial.",

      compatibility: {
        "PS Vita / PS Vita Slim":
          "Requiere HENkaku/CFW compatible y un plugin SD2Vita configurado. La compatibilidad depende del adaptador, plugin y firmware.",
      },

      requirements: [
        "PS Vita con HENkaku/CFW y VitaShell.",
        "Adaptador físico SD2Vita y tarjeta microSD.",
        "PC con lector de tarjetas para el método de preparación con zzBlank.img, o la aplicación UX0toSD para el método alternativo.",
        "Copia de seguridad completa del almacenamiento ux0 y de los datos importantes antes de cambiar los puntos de montaje.",
      ],

      installation: [
        "Elige el método con PC o la alternativa UX0toSD descritos en Información detallada; ambos requieren preparar la microSD y configurar el almacenamiento.",
        "Antes de cambiar los puntos de montaje, respalda ux0. Después del reinicio, comprueba en VitaShell que SD2Vita aparece como ux0 y muestra la capacidad esperada.",
      ],

      usage:
        "Para transferir archivos por USB, abre VitaShell, pulsa Start y selecciona SD2Vita como USB device para acceder a ux0. Elige Memory Card para acceder a la tarjeta oficial montada como uma0, si está disponible.",

      notes:
        "Win32DiskImager escribe una imagen de disco y puede borrar por completo la unidad equivocada; confirma la microSD por letra y capacidad y conserva un respaldo. Los nombres de las opciones y las rutas de montaje pueden variar entre versiones de AutoPlugin2; revisa la configuración antes de reiniciar. No combines el clonado manual con UX0toSD en la misma operación. Utiliza únicamente aplicaciones y contenido que tengas derecho a usar.",

      version: "Depende del adaptador SD2Vita y del plugin de almacenamiento",

      details: [
        {
          title: "Método con PC: preparar e instalar",

          description:
            "Este método prepara la microSD en Windows, copia el contenido de ux0 y configura el plugin SD2Vita.",

          items: [
            "Respalda todo el contenido de ux0 en el PC, incluidos los archivos ocultos, y conserva la copia sin modificar.",
            "Con Win32DiskImager, escribe zzBlank.img en la microSD correcta. La operación borra los datos de la unidad seleccionada; confirma su letra y capacidad antes de escribir.",
            "Expulsa y vuelve a conectar la microSD, y formatéala en exFAT. Usa el tamaño de asignación predeterminado hasta 128 GB y 64 KB para tarjetas mayores de 128 GB.",
            "Copia el respaldo completo de ux0 a la raíz de la microSD, incluidos los archivos ocultos; no lo pongas dentro de otra carpeta.",
            "En AutoPlugin2, abre Plugins para PS Vita y selecciona Instalar/Configurar plugin SD2Vita. Configura SD2Vita como ux0 y, si utilizas una tarjeta oficial, asígnala a uma0; guarda la configuración.",
            "Inserta el adaptador cuando lo indique el instalador y confirma el reinicio. No retires la tarjeta durante el arranque.",
            "Después del reinicio, abre VitaShell y comprueba los archivos y la capacidad de almacenamiento.",
          ],
        },
        {
          title: "ux0, uma0 y USB",

          description:
            "La configuración habitual monta SD2Vita como ux0 y deja la tarjeta oficial en uma0.",

          items: [
            "ux0: almacenamiento principal en SD2Vita.",
            "uma0: tarjeta oficial, si se utiliza y el plugin la monta allí.",
            "En VitaShell > Start > USB device selecciona SD2Vita o Memory Card según el almacenamiento que quieras mostrar al PC.",
          ],
        },
        {
          title: "Método alternativo UX0toSD",

          description:
            "UX0toSD CloneTool permite clonar desde la consola; el proceso puede tardar bastante.",

          items: [
            "Instala la aplicación UX0toSD compatible con tu CFW y sigue sus indicaciones para elegir SD2Vita como destino.",
            "Mantén la consola cargada y espera a que termine la copia antes de retirar el adaptador o apagarla.",
            "Usa este procedimiento como alternativa al copiado manual por PC, no como un paso adicional del mismo método.",
          ],
        },
        {
          title: "Recomendaciones para la migración",

          description:
            "Sigue estas precauciones para proteger los datos y comprobar que la migración haya terminado correctamente.",

          items: [
            "Usa exFAT para la microSD. Conserva un respaldo y copia ux0 completo, incluidos los archivos ocultos.",
            "La compatibilidad de UX0toSD CloneTool depende de la configuración y el proceso puede tardar bastante. Úsalo solo como alternativa al método con PC.",
            "Después de la migración, comprueba en VitaShell que ux0 muestra los archivos y la capacidad esperada antes de borrar o reutilizar la tarjeta original.",
          ],
        },
      ],
    },

    website: null,

    downloads: [
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/mZpRWBLQ#zZFTw-Unbf1AvDUVErNzsA",
      },
    ],
  },

];