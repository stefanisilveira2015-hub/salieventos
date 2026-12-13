document.addEventListener("DOMContentLoaded", function () {
  // 1. Envío del formulario de contacto
  const formulario = document.getElementById("form-contacto");

  if (formulario) {
    formulario.addEventListener("submit", function (evento) {
      evento.preventDefault();

      const nombre = document.getElementById("nombre").value;
      alert("¡Gracias " + nombre + "! Tu consulta fue enviada a Salieventos.");

      formulario.reset();
    });
  }

  // 2. Ampliar imágenes de los carruseles al hacer clic
  const modalElemento = document.getElementById("modal-imagen");
  const modalImg = document.getElementById("modal-img");
  const modalTitulo = document.getElementById("modal-titulo");

  if (modalElemento && modalImg && modalTitulo && typeof bootstrap !== "undefined") {
    const modal = new bootstrap.Modal(modalElemento);
    const fotos = document.querySelectorAll(".foto-ampliable");

    fotos.forEach(function (foto) {
      foto.addEventListener("click", function () {
        modalImg.src = foto.src;
        modalImg.alt = foto.alt;
        modalTitulo.textContent = foto.alt;
        modal.show();
      });
    });
  }
});