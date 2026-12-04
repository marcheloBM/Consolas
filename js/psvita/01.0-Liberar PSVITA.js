const psvitaLiberar = [
  // Liberar PS Vita 3.74
  {
    console: "PS Vita",

    name: "Liberar PS Vita 3.74 (HENlo y Ensō)",

    image: "img/PSVita/LiberarPSVITA.jpg",

    description:
      "Guía de referencia para iniciar homebrew en firmware 3.74 con HENlo y, si se decide continuar, instalar HENkaku Ensō mediante VitaDeploy.",

    guide: {
      function:
        "HENlo permite habilitar homebrew en PS Vita 3.74. La guía actual continúa con VitaDeploy para instalar firmware 3.65 y HENkaku Ensō, que mantiene el entorno homebrew tras reiniciar.",

      compatibility: {
        "PS Vita / PS Vita Slim / PS TV":
          "La guía vita.hacks.guide admite consolas retail de todas las regiones hasta firmware 3.74; sigue las advertencias específicas del modelo.",
      },

      requirements: [
        "PS Vita retail o PS TV con firmware 3.74; confirma la versión en Ajustes > Sistema > Información del sistema.",
        "Conexión a Internet en la consola para usar HENlo y VitaDeploy.",
        "Batería cargada y adaptador de corriente; evita que la consola entre en reposo durante la instalación.",
        "Respaldo de partidas y datos importantes antes de modificar el sistema.",
        "PS Vita original (PCH-1000) sin tarjeta de memoria oficial: sigue la guía actual para crear almacenamiento interno antes de continuar.",
      ],

      installation: [
        "Lee la guía actual de HENlo y confirma que tu Vita está en 3.74; respalda los datos antes de modificarla.",
        "Sigue el flujo HENlo desde el navegador. Si deseas instalar el CFW persistente, usa la opción Quick 3.65 Install de VitaDeploy; el procedimiento detallado y sus advertencias están en Información detallada.",
      ],

      usage:
        "Después del reinicio, comprueba el firmware y la configuración HENkaku. Ensō carga el entorno homebrew al iniciar la consola, sin volver a ejecutar HENlo después de cada reinicio.",

      notes:
        "Para firmware 3.74, sigue HENlo. VitaDeploy Quick 3.65 Install cambia realmente el firmware a 3.65; el spoofing de versión no mantiene el sistema en 3.74. Instalar Ensō modifica el arranque y existe riesgo de daño irreversible si algo falla; respalda los datos y sigue la documentación oficial exactamente. El desbloqueo no proporciona juegos comerciales gratis: utiliza homebrew y contenido que tengas derecho a usar.",

      version: "Inicio en 3.74; VitaDeploy instala 3.65 con HENkaku Ensō",

      author: "Vita Hacks Guide",

      details: [
        {
          title: "Pasos de instalación para firmware 3.74",

          description:
            "La guía actual utiliza HENlo para instalar HENkaku y VitaDeploy, y luego ofrece el cambio a firmware 3.65 con Ensō.",

          items: [
            "Lee la guía actual de HENlo y sus advertencias. Si la consola es usada o no sabes si tuvo modificaciones previas, sigue primero la sección de restauración indicada allí.",
            "En el navegador de la Vita, sigue el procedimiento HENlo para habilitar HENkaku e instalar VitaDeploy.",
            "Abre Ajustes > HENkaku Settings, habilita Unsafe Homebrew y cierra Ajustes.",
            "Para el CFW persistente, abre VitaDeploy y selecciona Install a different OS > Quick 3.65 Install. Mantén la consola conectada a Internet y despierta, lee cada aviso y confirma solo si aceptas el cambio.",
            "Espera a que termine la instalación de firmware 3.65 con HENkaku Ensō y deja que la consola se reinicie; no la apagues ni interrumpas el proceso.",
          ],
        },
        {
          title: "Flujo de firmware y Ensō",

          description:
            "En firmware 3.74, el método actual comienza con HENlo. Instalar Ensō con VitaDeploy implica cambiar el firmware a 3.65.",

          items: [
            "Para 3.74, vita.hacks.guide indica usar HENlo y después instalar VitaDeploy.",
            "Quick 3.65 Install instala firmware 3.65 y Ensō; no es solo un cambio de versión mostrada.",
            "No instales enso365, AutoPlugin2, Adrenaline ni otras aplicaciones como parte obligatoria del desbloqueo; son pasos opcionales y tienen sus propias instrucciones.",
          ],
        },
        {
          title: "Seguridad y preparación",

          description:
            "La instalación de Ensō modifica el arranque y exige especial cuidado.",

          items: [
            "Mantén la batería cargada, el adaptador conectado y evita el modo reposo durante el proceso.",
            "Haz un respaldo de partidas y datos importantes antes de modificar la consola.",
            "Si usas una Vita original sin tarjeta oficial, consulta la instrucción para crear almacenamiento interno antes de instalar HENlo.",
          ],
        },
        {
          title: "Aplicaciones opcionales",

          description:
            "Estas aplicaciones no son necesarias para completar el desbloqueo; instala solo las que necesites y consulta sus requisitos.",

          items: [
            "Ensō Installer: no lo instales por separado; VitaDeploy Quick 3.65 Install ya instala firmware 3.65 con Ensō.",
            "Adrenaline es opcional y tiene sus propios requisitos; consulta su documentación y utiliza únicamente contenido autorizado.",
            "PKGj no es necesario para liberar la consola. Respeta los derechos de autor y no descargues contenido comercial sin autorización.",
          ],
        },
      ],
    },

    website: null,

    downloads: [
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/SQAGUCYC#s0KAts6hhcW9-KLOd1HCsg",
      },
      {
        name: "Guía actualizada: HENlo para 3.74",
        url: "https://vita.hacks.guide/using-henlo",
      },
      {
        name: "Instalar Ensō y firmware 3.65",
        url: "https://vita.hacks.guide/installing-enso",
      },
    ],
  },
];