/*
 * Catálogo de apps de PatuApps.
 * Para publicar una app nueva: añade una entrada aquí y crea su carpeta (p. ej. /miapp/index.html)
 * copiando /kebuy como plantilla. La portada y el pie de todas las páginas se generan con esta lista.
 */
window.PATU = {
  company: "PatuApps",
  // Cambia este correo por el de soporte real antes de publicar la web.
  contactEmail: "hola@patuapps.es",
  year: new Date().getFullYear(),
  apps: [
    {
      id: "kebuy",
      name: "KeBuy",
      tagline: "La lista de la compra que se comparte sola.",
      description:
        "Listas compartidas con tu familia, un dibujo para cada producto, buscador inteligente y en seis idiomas.",
      icon: "kebuy/img/kebuy-icon.png",
      url: "kebuy/",
      accent: "#2E8B3E",
      accentSoft: "#E3F2E5",
      platforms: ["iPhone", "Apple Watch"],
      status: "soon", // "soon" = Muy pronto · "live" = Disponible · "private" = Uso privado
      appStoreUrl: "", // pon aquí el enlace del App Store cuando esté publicada
    },
    {
      id: "miabono",
      name: "Mi Abono",
      tagline: "Tu abono, bien repartido.",
      description:
        "Los abonos de temporada de la familia: quién va a cada partido, turnos justos, calendario, tiempo y estadísticas.",
      icon: "miabono/img/miabono-icon.png",
      url: "miabono/",
      accent: "#2B53C9",
      accentSoft: "#E5ECFF",
      platforms: ["iPhone", "Apple Watch"],
      status: "private", // "private" = Uso privado: escaparate, sin descarga
      appStoreUrl: "",
    },
    {
      id: "kemenjo",
      name: "KeMenjo",
      tagline: "Come bien, a tu ritmo.",
      description:
        "Diario de comidas con escáner, calorías que te faltan, peso con tendencia y estadísticas. Tus datos, en tu iPhone.",
      icon: "kemenjo/img/kemenjo-icon.png",
      url: "kemenjo/",
      accent: "#34B05F",
      accentSoft: "#E3F6EA",
      platforms: ["iPhone", "Apple Watch"],
      status: "soon", // "soon" = Muy pronto · "live" = Disponible · "private" = Uso privado
      appStoreUrl: "",
    },
    {
      id: "mielectrico",
      name: "Mi Eléctrico",
      tagline: "Tu eléctrico, bajo control.",
      description:
        "El cuaderno de tu coche eléctrico: limpiezas, mantenimiento, neumáticos, electricidad, ahorro y estadísticas. Tus datos, en tu iPhone.",
      icon: "mielectrico/img/mielectrico-icon.png",
      url: "mielectrico/",
      accent: "#2F7BFF",
      accentSoft: "#E3EEFF",
      platforms: ["iPhone"],
      status: "soon", // "soon" = Muy pronto · "live" = Disponible · "private" = Uso privado
      appStoreUrl: "",
    },
    {
      id: "podcastexpress",
      name: "Podcast Express",
      tagline: "De tu voz al episodio.",
      description:
        "Graba tu podcast con el iPhone y déjalo listo de un toque: sin silencios ni toses, volumen igualado, intro, notas y publicación. Con el tiempo de grabación en el Apple Watch.",
      icon: "podcastexpress/img/podcastexpress-icon.png",
      url: "podcastexpress/",
      accent: "#A50044",
      accentSoft: "#FBE3EC",
      platforms: ["iPhone", "Apple Watch"],
      status: "soon", // "soon" = Muy pronto · "live" = Disponible · "private" = Uso privado
      appStoreUrl: "",
    },
    {
      id: "targetprice",
      name: "Target Price",
      tagline: "Compra a tu precio.",
      description:
        "Tus empresas, tu precio objetivo de compra y un aviso en el móvil cuando lo alcanzan. Para iPhone y Mac.",
      icon: "targetprice/img/targetprice-icon.png",
      url: "targetprice/",
      accent: "#12935a",
      accentSoft: "#DFF5E9",
      platforms: ["iPhone", "Mac"],
      status: "private", // "private" = Uso privado: escaparate, sin descarga
      appStoreUrl: "",
    },
    {
      id: "kelent",
      name: "KeLent",
      tagline: "Tus lentillas, bajo control.",
      description:
        "Organiza graduación, pedidos, inventario, tiempo de uso y estadísticas desde el iPhone y el Apple Watch.",
      icon: "kelent/img/kelent-icon.png",
      url: "kelent/",
      accent: "#0caaa4",
      accentSoft: "#dff6f3",
      platforms: ["iPhone", "Apple Watch"],
      status: "soon", // "soon" = Muy pronto · "live" = Disponible · "private" = Uso privado
      appStoreUrl: "",
    },
    {
      id: "abonocompartido",
      name: "Abono Compartido",
      tagline: "Tu abono, con tu gente.",
      description:
        "Tu abono de temporada de cualquier equipo de Primera o Segunda: quién va a cada partido, cesiones, calendario, tiempo, avisos de gol y estadísticas. Solo o en grupo.",
      icon: "abonocompartido/img/abonocompartido-icon.png",
      url: "abonocompartido/",
      accent: "#1d9e57",
      accentSoft: "#e2f5ea",
      platforms: ["iPhone", "Apple Watch"],
      status: "soon", // "soon" = Muy pronto · "live" = Disponible · "private" = Uso privado
      appStoreUrl: "",
    },
  ],
  // Huecos visibles en la portada para las próximas apps.
  upcoming: 0,
};
