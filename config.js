// Configuración compartida entre la presentación (index.html) y la página del celular (responder.html)
window.NUBE_CONFIG = {
  // Canal de ntfy.sh por donde viajan las palabras. Si lo cambias, cámbialo aquí y vuelve a publicar.
  topic: "nube-networking-e2ff519b45",
  // Dirección pública donde queda publicada la carpeta (GitHub Pages). El QR apunta a responder.html dentro de ella.
  urlPublica: "https://ilipski.github.io/networking-emprendedor/",
  pregunta: "¿Cuáles son los desafíos del agro en el futuro?",
  // Respuestas máximas por celular
  maxRespuestas: 3,
  // Largo máximo de cada respuesta
  maxLargo: 22,
};

// Filtro simple de groserías (se aplica al enviar y al mostrar)
window.NUBE_FILTRO = (function () {
  const malas = [
    "weon", "weón", "hueon", "huevon", "huevón", "aweonao", "aweonado", "conchetumare", "ctm", "csm",
    "chucha", "puta", "puto", "mierda", "pico", "raja", "culiao", "culiado", "maraco", "maricon", "maricón",
    "zorra", "pene", "poto", "caca", "verga", "chupala", "chúpala", "idiota", "imbecil", "imbécil", "estupido", "estúpido",
    "tonto", "tonta", "gil", "sexo", "fuck", "shit",
  ];
  const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const set = new Set(malas.map(norm));
  return {
    limpiar(texto) {
      return String(texto || "")
        .replace(/[^\p{L}\p{N}\s-]/gu, " ")
        .replace(/\s+/g, " ")
        .trim();
    },
    esValida(texto) {
      const t = norm(texto);
      if (!t || t.length < 2) return false;
      return !t.split(/[\s-]+/).some((p) => set.has(p));
    },
    clave(texto) {
      return norm(texto).replace(/\s+/g, " ").trim();
    },
  };
})();
