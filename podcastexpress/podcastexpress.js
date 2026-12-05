/* Podcast Express · cinta de funciones y botón de contacto */
(function () {
  const items = [
    ["🎙️", "Graba como en una llamada"], ["📜", "Guion en letra grande"], ["⌚", "Tiempo en el Apple Watch"],
    ["🔊", "Soundboard de 18 sonidos"], ["🤫", "Fuera silencios"], ["😷", "Fuera toses"],
    ["🌬️", "Menos ruido"], ["🔈", "Volumen a −16 LUFS"], ["🎵", "Intro y outro"],
    ["🖼️", "Carátula en el archivo"], ["📑", "Capítulos"], ["⚡", "Express de un toque"],
    ["🎧", "MP3 o M4A"], ["📝", "Notas con formato"], ["🔗", "Enlaces desde Safari"],
    ["🛒", "Afiliado de Amazon"], ["✨", "Títulos propuestos"], ["🚀", "Publica en RSS.com"],
    ["🌐", "Publica en WordPress"], ["🗂️", "Archivo de notas"], ["🔎", "Busca en lo que dijiste"],
    ["🎚️", "Varios podcasts"], ["☁️", "Copias en iCloud Drive"], ["🎨", "Temas de color"],
  ];
  document.querySelectorAll("[data-ribbon]").forEach((track) => {
    const half = Number(track.dataset.ribbon);
    const html = items.filter((_, i) => i % 2 === half)
      .map(([e, t]) => `<span class="chip-ill"><i>${e}</i>${t}</span>`).join("");
    track.innerHTML = html + html;
    track.setAttribute("aria-hidden", "true");
  });

  document.querySelectorAll("[data-mail-btn]").forEach((a) => {
    a.href = "mailto:" + window.PATU.contactEmail + "?subject=" + encodeURIComponent("Podcast Express");
  });
})();
