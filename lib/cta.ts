// Todos los botones llevan al App Store. Enlace sin país: Apple abre la tienda del país de cada persona.
export const APP_STORE_URL = "https://apps.apple.com/app/id6796825429";
export const CTA_HREF = APP_STORE_URL;
export const CTA_LABEL = "Descargar gratis";
export const CTA_NOTE = "Gratis en el App Store para iPhone.";

export const CTA_PROPS = CTA_HREF.startsWith("http")
  ? { target: "_blank", rel: "noopener noreferrer" }
  : {};

// Enlace del Canal de WhatsApp de la comunidad. Vacío = no se muestra el botón.
export const WHATSAPP_URL = "https://chat.whatsapp.com/BtpukUEsAQP7riUhxMUWvL";
