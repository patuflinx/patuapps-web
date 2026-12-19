/* Abono Compartido · cinta de funciones y botón de contacto */
(function () {
  const items = [
    ["⚽️", "Cualquier equipo de Primera o Segunda"], ["🎟️", "Quién va a cada partido"], ["🎁", "Deja tu abono a quien quieras"],
    ["👥", "Hasta 5 personas y 3 abonos"], ["🙋", "O tú solo"], ["📅", "Calendario de la temporada"],
    ["🌦️", "Tiempo en el estadio"], ["🌧️", "Aviso si va a llover"], ["💺", "Tu asiento en el plano"],
    ["🏟️", "Tu propia foto del estadio"], ["⏱️", "Marcador en la pantalla bloqueada"], ["🔔", "Avisos de gol"],
    ["📺", "Dónde lo televisan"], ["🏆", "Quién va más y quién trae suerte"], ["📸", "Foto y resumen de cada partido"],
    ["☁️", "Compartido por iCloud"], ["🔐", "Lo tuyo, con Face ID"], ["⌚️", "Apple Watch y widget"],
    ["📄", "Exporta a PDF"], ["🎨", "Con los colores de tu equipo"],
  ];
  document.querySelectorAll("[data-ribbon]").forEach((track) => {
    const half = Number(track.dataset.ribbon);
    const html = items.filter((_, i) => i % 2 === half)
      .map(([e, t]) => `<span class="chip-ill"><i>${e}</i>${t}</span>`).join("");
    track.innerHTML = html + html;
    track.setAttribute("aria-hidden", "true");
  });

  document.querySelectorAll("[data-mail-btn]").forEach((a) => {
    a.href = "mailto:" + window.PATU.contactEmail + "?subject=" + encodeURIComponent("Abono Compartido");
  });
})();
