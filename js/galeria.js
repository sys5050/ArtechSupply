const principal = document.getElementById("imagen-principal");
const contenedorZoom = document.querySelector(".zoom");
const botones = document.querySelectorAll(".miniaturas button");

// Cambiar la imagen principal desde las miniaturas
botones.forEach(function (boton) {
  function mostrar() {
    const img = boton.querySelector("img");
    principal.src = img.src;
    principal.alt = img.alt;
    botones.forEach(function (b) { b.classList.remove("activa"); });
    boton.classList.add("activa");
  }
  boton.addEventListener("click", mostrar);
  boton.addEventListener("mouseenter", mostrar);
});

// Zoom: la ampliación sigue la posición del ratón
contenedorZoom.addEventListener("mousemove", function (e) {
  const caja = contenedorZoom.getBoundingClientRect();
  const x = ((e.clientX - caja.left) / caja.width) * 100;
  const y = ((e.clientY - caja.top) / caja.height) * 100;
  principal.style.transformOrigin = x + "% " + y + "%";
});

contenedorZoom.addEventListener("mouseleave", function () {
  principal.style.transformOrigin = "center center";
});