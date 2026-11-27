// Si una imagen no existe todavía, se muestra un recuadro de color en su lugar
document.querySelectorAll(".trabajo img").forEach(function (img) {
  img.addEventListener("error", function () {
    img.removeAttribute("src");
    img.alt = "Agrega tu imagen en la carpeta img";
  });
});

// Resalta en el índice la sección que se está viendo
const enlaces = document.querySelectorAll(".indice a");
const secciones = document.querySelectorAll("header[id], section[id]");

window.addEventListener("scroll", function () {
  let actual = "inicio";
  secciones.forEach(function (s) {
    if (window.scrollY >= s.offsetTop - 120) actual = s.id;
  });
  enlaces.forEach(function (a) {
    a.classList.toggle("activo", a.getAttribute("href") === "#" + actual);
  });
});
