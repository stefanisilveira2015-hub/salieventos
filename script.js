document.addEventListener("DOMContentLoaded", function () {
  // Envío del formulario
  const formulario = document.getElementById("form-contacto");

  if (formulario) {
    formulario.addEventListener("submit", function (evento) {
      evento.preventDefault();

      const nombreInput = document.getElementById("nombre");
      const nombre = nombreInput ? nombreInput.value : "";
      alert("¡Gracias " + nombre + "! Tu consulta fue enviada a Salieventos.");

      formulario.reset();
    });
  }

  // Ampliar fotos al hacer clic
  const modalElemento = document.getElementById("modal-imagen");
  const modalImg = document.getElementById("modal-img");
  const modalTitulo = document.getElementById("modal-titulo");
  const fotos = document.querySelectorAll(".foto-ampliable");

  if (modalElemento && modalImg && modalTitulo && fotos.length > 0) {
    if (typeof bootstrap !== "undefined" && bootstrap.Modal) {
      const modal = bootstrap.Modal.getOrCreateInstance(modalElemento);

      fotos.forEach(function (foto) {
        foto.addEventListener("click", function () {
          modalImg.src = foto.src;
          modalImg.alt = foto.alt;
          modalTitulo.textContent = foto.alt;
          modal.show();
        });
      });
    }
  }

  // Cerrar menú en celular al tocar un enlace
  const botonMenu = document.querySelector(".navbar-toggler");
  const menuElemento = document.getElementById("menu");

  if (botonMenu && menuElemento) {
    if (typeof bootstrap === "undefined" || !bootstrap.Collapse) {
      botonMenu.addEventListener("click", function () {
        const estaAbierto = menuElemento.classList.toggle("show");
        botonMenu.setAttribute("aria-expanded", estaAbierto ? "true" : "false");
      });
    }

    const enlacesMenu = menuElemento.querySelectorAll(".nav-link");
    enlacesMenu.forEach(function (enlace) {
      enlace.addEventListener("click", function () {
        if (typeof bootstrap !== "undefined" && bootstrap.Collapse) {
          if (menuElemento.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(menuElemento, { toggle: false }).hide();
          }
        } else {
          menuElemento.classList.remove("show");
          botonMenu.setAttribute("aria-expanded", "false");
        }
      });
    });
  }
});