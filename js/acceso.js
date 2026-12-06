const formAcceso = document.getElementById("form-acceso");
const mensajeAcceso = document.getElementById("mensaje-acceso");

formAcceso.addEventListener("submit", function (e) {
  e.preventDefault();
  mensajeAcceso.textContent = "Esto es una demostración: no se ha enviado ningún dato.";
  formAcceso.reset();
});