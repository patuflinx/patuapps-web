/* Target Price · cinta de funciones y botón de contacto */
(function () {
  const items = [
    ["🎯", "Precio objetivo por empresa"], ["📉", "Distancia al objetivo"], ["🔔", "Avisos al llegar"],
    ["📈", "Gráfico con tu objetivo"], ["📊", "Resumen diario y semanal"], ["📅", "Fechas de resultados"],
    ["💶", "Precios también en euros"], ["💰", "Rentabilidad por dividendo"], ["🕒", "Objetivos sin revisar"],
    ["🏷️", "Etiquetas y notas"], ["💼", "Marca tu cartera"], ["🙈", "Descarta empresas"],
    ["🧾", "Importa tu hoja de cálculo"], ["📲", "Widget en el iPhone"], ["🖥️", "iPhone y Mac"],
    ["📰", "Resumen al cierre"], ["🛡️", "Idea de put"], ["🔕", "Silencia avisos"], ["👥", "Hasta 3 usuarios"],
  ];
  document.querySelectorAll("[data-ribbon]").forEach((track) => {
    const half = Number(track.dataset.ribbon);
    const html = items.filter((_, i) => i % 2 === half)
      .map(([e, t]) => `<span class="chip-ill"><i>${e}</i>${t}</span>`).join("");
    track.innerHTML = html + html;
    track.setAttribute("aria-hidden", "true");
  });
  document.querySelectorAll("[data-mail-btn]").forEach((a) => {
    a.href = "mailto:" + window.PATU.contactEmail + "?subject=" + encodeURIComponent("Target Price");
  });
})();
