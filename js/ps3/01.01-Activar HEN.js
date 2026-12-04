const ps3HEN = [
  // Activar HEN
  {
    console: "PS3",
    name: "Activar HEN",
    image: "img/PS3/activar-HEN.jpg",
    description:
      "Guía para instalar y activar HEN en consolas PlayStation 3 compatibles con HFW.",

    website: "https://www.ps3xploit.me/",

    downloads: [
      {
        name: "PS3Xploit Oficial",
        url: "https://www.ps3xploit.me/",
      },
      {
        name: "Mirror MEGA",
        url: "https://mega.nz/folder/mRRUySZJ#HZCB43qooux9ibJZdZWEKQ",
      },
    ],

    guide: {
      function:
        "Permite instalar y activar HEN para ejecutar homebrew, emuladores, gestores de archivos y aplicaciones en PlayStation 3.",

      compatibility: {
        HFW: "✅ Requerido",
        FAT32: "✅ Compatible",
        Internet: "✅ Requerido",
      },

      requirements: [
        "Consola PS3 compatible con HEN",
        "Firmware HFW instalado",
        "Conexión a Internet",
        "Pendrive FAT32 (opcional)",
      ],

      installation: [
        "Actualizar la consola a HFW compatible.",
        "Abrir el navegador de Internet de PS3.",
        "Acceder al instalador de HEN.",
        "Instalar HEN.",
        "Reiniciar la consola.",
      ],

      usage:
        "Después de cada reinicio de la consola debes ejecutar 'Enable HEN' para volver a activar las funciones homebrew.",

      notes:
        "Se recomienda iniciar sesión y activar la consola antes de instalar HEN para evitar problemas posteriores con licencias y contenido digital.",

      version: "Última versión disponible",
      author: "PS3Xploit Team",

      details: [
        {
          title: "Activar la consola",
          description:
            "Se recomienda activar la consola antes de instalar HEN.",
          items: [
            "Iniciar sesión en PlayStation Network.",
            "Entrar en Administración de cuentas.",
            "Seleccionar Activación del sistema.",
            "Activar Juegos.",
            "Activar PSP si se desea.",
          ],
        },

        {
          title: "Instalar HFW",
          description: "Preparar e instalar Hybrid Firmware.",
          items: [
            "Descargar el archivo HFW.",
            "Crear la ruta PS3/UPDATE/.",
            "Copiar PS3UPDAT.PUP.",
            "Conectar el USB.",
            "Actualizar desde Ajustes > Actualización del sistema.",
          ],
        },

        {
          title: "Instalar HEN desde Nuestra WEB",
          description: "Proceso de instalación mediante navegador.",
          items: [
            "Abrir Navegador de Internet.",
            "Poedemos acceder a https://marchelobm.github.io/PS3/index.html.",
            "Ejecutar HEN Auto Installer.",
            "Esperar la instalación.",
            "Reiniciar la consola.",
          ],
        },

        {
          title: "Instalar HEN desde WEB Oficial",
          description: "Proceso de instalación mediante navegador.",
          items: [
            "Abrir Navegador de Internet.",
            "Poedemos acceder a https://ps3xploit.me/.",
            "HEN Auto Installer solo tendremos que esperar a cargar y reinicie nuestra consola.",
            "HEN Installer/Enabler descargar y instalara el HEN en nuestra consola.",
            "Esperar la instalación.",
            "Reiniciar la consola.",
          ],
        },

        {
          title: "Método Alternativo (Uso a Distancia)",
          description: "Instalación alternativa mediante Remote Play.",
          items: [
            "Abrir HEN Alternate Installer.",
            "Esperar a que cargue.",
            "Salir al XMB.",
            "Entrar en Uso a Distancia.",
            "Seguir las instrucciones en pantalla.",
          ],
        },

        {
          title: "Activar HEN",
          description: "Activación diaria después de reiniciar la consola.",
          items: [
            "Buscar el icono Enable HEN.",
            "Ejecutar Enable HEN.",
            "Esperar el mensaje de éxito.",
            "La consola estará lista para usar homebrew.",
          ],
        },

        {
          title: "Solución de problemas",
          description: "Errores comunes durante la instalación.",
          items: [
            "Borrar caché del navegador.",
            "Borrar cookies.",
            "Restablecer ajustes del navegador.",
            "Reintentar la instalación.",
            "Usar Modo Seguro para reinstalar HFW si es necesario.",
          ],
        },
      ],
    },
  },
  // HEN Portable (Android)
  {
    console: "PS3",
    name: "HEN Portable (Android)",
    image: "img/PS3/hen-portable.jpg",

    description:
      "Permite instalar HEN utilizando un teléfono Android como servidor web local, sin necesidad de un PC.",

    website: null,

    downloads: [
      {
        name: "APK Servidor Web",
        url: "https://mega.nz/folder/SQgW2RRT#uuEVCwwPgJqJDysQcT28aw",
      },
      {
        name: "WEB Offline (Archivos)",
        url: "https://mega.nz/folder/bIQWBApA#zJkPd28oyZRspAMJrT0Tlg",
      },
    ],

    guide: {
      function:
        "Convierte un dispositivo Android en un host local para instalar HEN desde la red doméstica.",

      compatibility: {
        Android: "✅ Requerido",
        HEN: "✅ Compatible",
        WiFi: "✅ Requerido",
      },

      requirements: [
        "Teléfono Android",
        "Aplicación servidor web",
        "Archivos WEB Offline",
        "PS3 conectada a la misma red",
      ],

      installation: [
        "Descargar la WEB Offline.",
        "Instalar la aplicación servidor web.",
        "Extraer los archivos descargados.",
        "Configurar el directorio web.",
        "Iniciar el servidor.",
      ],

      usage:
        "La dirección IP mostrada por Android deberá abrirse desde el navegador de la PS3 para ejecutar la instalación.",

      notes:
        "Ideal cuando la consola no puede acceder a la web oficial o cuando se desea disponer de una instalación local.",

      version: "Portable",
      author: "MarcheBMPC",

      details: [
        {
          title: "Archivos necesarios",
          description: "Descargar los componentes requeridos.",
          items: [
            "WEB Offline.",
            "APK servidor web.",
            "Aplicación para descomprimir ZIP o RAR.",
            "Conexión WiFi local.",
          ],
        },

        {
          title: "Preparar los archivos",
          description: "Extraer los archivos descargados.",
          items: [
            "Descargar WEB Offline.",
            "Extraer el contenido del ZIP.",
            "Recordar la ubicación de la carpeta.",
            "Instalar el servidor web Android.",
          ],
        },

        {
          title: "Configurar el servidor web",
          description: "Asignar la carpeta que utilizará Android como host.",
          items: [
            "Abrir la aplicación servidor web.",
            "Entrar en Settings.",
            "Seleccionar Home Directory.",
            "Buscar la carpeta extraída.",
            "Configurar la carpeta como raíz del servidor.",
          ],
        },

        {
          title: "Ajustar el puerto",
          description: "Configuraciones opcionales del servidor.",
          items: [
            "El puerto por defecto es 8080.",
            "Puede dejarse sin cambios.",
            "También puede modificarse manualmente.",
          ],
        },

        {
          title: "Iniciar servidor",
          description: "Publicar la WEB Offline dentro de la red local.",
          items: [
            "Presionar Start Server.",
            "Esperar que el servidor inicie.",
            "Anotar la dirección IP mostrada.",
            "Comprobar que Android y PS3 estén en la misma red.",
          ],
        },

        {
          title: "Instalar HEN",
          description: "Utilizar el host local desde la consola.",
          items: [
            "Abrir el navegador de Internet de PS3.",
            "Introducir la dirección IP proporcionada por Android.",
            "Esperar que cargue la página.",
            "Seleccionar Auto HEN.",
            "Esperar a que finalice el proceso.",
          ],
        },

        {
          title: "Finalizar instalación",
          description: "Últimos pasos después de cargar el exploit.",
          items: [
            "Esperar el reinicio automático.",
            "Buscar el icono Enable HEN.",
            "Activar HEN.",
            "Verificar que la instalación fue correcta.",
          ],
        },
      ],
    },
  },
]