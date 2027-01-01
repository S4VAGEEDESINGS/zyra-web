// Configuración editable de la web de Zyra.
// Cambia estos valores y vuelve a subir la web (no hace falta tocar el resto del código).

window.ZYRA_CONFIG = {
  // Versión mostrada en la web
  version: "2.1.23",

  // Repositorio de GitHub con las releases (ej: "tu-usuario/zyra").
  // Si lo rellenas, el botón de descarga cogerá automáticamente el
  // último instalador .exe publicado en GitHub Releases.
  githubRepo: "S4VAGEEDESINGS/zyra",

  // URL directa de descarga (opcional). Se usa si no hay githubRepo
  // o si la API de GitHub falla.
  downloadUrl: "",

  // Enlaces de donación. Añade los que quieras; si el array está vacío,
  // la sección de donaciones se oculta automáticamente.
  donations: [
    // { label: "PayPal", url: "https://paypal.me/tu-usuario" },
    // { label: "Ko-fi", url: "https://ko-fi.com/tu-usuario" },
    // { label: "Buy Me a Coffee", url: "https://buymeacoffee.com/tu-usuario" },
  ],

  // Email de contacto / soporte (opcional)
  supportEmail: "",
};
