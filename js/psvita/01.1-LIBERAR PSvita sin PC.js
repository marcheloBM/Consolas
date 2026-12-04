const psvitaLiberarSinPC = [
  // Liberar PS Vita sin PC
  {
    console: "PS Vita",

    name: "Liberar PS Vita sin PC (HENlo)",

    image: "img/PSVita/LiberarPSVITASinPC.jpg",

    description:
      "Método de navegador para habilitar homebrew en PS Vita sin usar computadora. El desbloqueo persistente con Ensō es un paso opcional y modifica el sistema.",

    guide: {
      function:
        "HENlo permite iniciar HENkaku y preparar VitaDeploy directamente desde la Vita. VitaDeploy puede usarse después para instalar firmware 3.65 y HENkaku Ensō.",

      compatibility: {
        "PS Vita / PS Vita Slim / PS TV":
          "La guía actual admite consolas retail de todas las regiones hasta firmware 3.74; sigue las instrucciones específicas para tu modelo.",
      },

      requirements: [
        "PS Vita retail o PS TV con firmware 3.74.",
        "Conexión a Internet y navegador web en la consola; no se necesita PC para seguir el método HENlo.",
        "Batería cargada, adaptador de corriente y respaldo de partidas y datos importantes.",
        "PS Vita original (PCH-1000) sin tarjeta oficial: crea el almacenamiento interno que exige la guía actual antes de continuar.",
      ],

      installation: [
        "Conecta la Vita a Wi-Fi y, desde su navegador, abre una de las páginas listadas en Descargas; no se necesita PC para iniciar HENlo.",
        "Pulsa Liberar mi Vita y después Liberar. Sigue las instrucciones en pantalla para habilitar HENkaku e instalar VitaDeploy; los pasos detallados y la continuación opcional con Ensō están en Información detallada.",
      ],

      usage:
        "HENlo inicia el entorno homebrew desde el navegador. Si instalas Ensō mediante la guía actual, el entorno queda disponible al encender la consola sin repetir HENlo en cada reinicio.",

      notes:
        "Las páginas web y sus pasos pueden cambiar. Usa vita.hacks.guide como referencia; no ejecutes instaladores de procedencia dudosa. Ensō cambia el arranque y existe riesgo de daño irreversible; respalda los datos, mantén la consola cargada y sigue la guía exactamente. El desbloqueo no entrega juegos comerciales gratis: utiliza homebrew y contenido autorizado.",

      version: "Firmware 3.74; Ensō opcional mediante firmware 3.65",

      author: "Vita Hacks Guide",

      details: [
        {
          title: "Pasos detallados desde el navegador",

          description:
            "El procedimiento se realiza desde el navegador de la Vita. Confirma la versión 3.74, respalda los datos y mantén la consola cargada antes de empezar.",

          items: [
            "En el navegador de la Vita, abre una de las páginas incluidas en Descargas y toca Liberar mi Vita > Liberar.",
            "Cuando aparezca el menú, instala HENkaku y VitaDeploy siguiendo las indicaciones en pantalla. AutoPlugin2 es opcional; si la pantalla no coincide, sigue el procedimiento vigente y no instales paquetes de una página que no puedas verificar.",
            "En Ajustes > HENkaku Settings, habilita Unsafe Homebrew. Si necesitas ajustar el modo de espera, elige temporalmente un tiempo suficiente para completar el proceso; durante cualquier instalación mantén la consola despierta y conectada al adaptador.",
          ],
        },
        {
          title: "VitaDeploy y firmware 3.65",

          description:
            "Ensō es opcional y requiere modificar el arranque. La instalación actual de VitaDeploy puede instalarlo junto con el cambio real a firmware 3.65.",

          items: [
            "En VitaDeploy, selecciona Install a different OS > Quick 3.65 Install. No instales Ensō por separado ni combines procedimientos distintos.",
            "Mantén Internet activo, lee cada aviso, confirma con el botón indicado y espera el reinicio. No dejes que la consola entre en reposo ni interrumpas la instalación.",
            "Después del reinicio, comprueba HENkaku Settings. Version Spoofing a 3.74 solo cambia la versión reportada; el firmware instalado continúa siendo 3.65.",
          ],
        },
        {
          title: "Aplicaciones opcionales",

          description:
            "Una vez habilitado HENkaku, puedes instalar estas herramientas si las necesitas. No son requisitos para liberar la consola; revisa sus requisitos y obténlas de fuentes confiables.",

          items: [
            "VitaShell: administrador de archivos.",
            "iTLS Installer y Adrenaline son herramientas opcionales con requisitos propios; consulta sus guías antes de instalarlas.",
            "PKGj no es necesario para liberar la consola; úsalo únicamente para contenido que tengas derecho a descargar. No descargues copias no autorizadas de juegos comerciales.",
          ],
        },
      ],
    },

    website: null,

    downloads: [
      {
        name: "Español Por Nosotros",
        url: "https://marchelobm.github.io/PSVita/PSVita",
      },
      {
        name: "Español (Alternativo)",
        url: "https://lptutoriales.es/henlo",
      },
      {
        name: "HENlo en inglés (oficial)",
        url: "https://deploy.psp2.dev/",
      },
    ],
  },
];