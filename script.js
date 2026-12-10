
/* =====================================
   ZURDO - FUNCIONES E INTERACTIVIDAD
===================================== */

/* CONFIGURACIÓN DE CONTACTO */

// IMPORTANTE:
// Sustituye este número por tu WhatsApp real.
// Usa el código de país y el número, sin + ni espacios.
// Ejemplo de formato: 18095551234

const WHATSAPP_NUMBER = "1809XXXXXXXX";

const WHATSAPP_MESSAGE =
  "Hola, quiero conocer más sobre los productos ZURDO.";


/* PANTALLA DE CARGA */

const loader = document.getElementById("loader");

window.addEventListener("load", () => {
  setTimeout(() => {
    loader.classList.add("hidden");
  }, 900);
});


/* MENÚ DE NAVEGACIÓN */

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {

  const isOpen = navbar.classList.toggle("active");

  menuToggle.classList.toggle("active", isOpen);

  menuToggle.setAttribute("aria-expanded", String(isOpen));

  document.body.classList.toggle("menu-open", isOpen);

});


/* CERRAR MENÚ AL SELECCIONAR */

document.querySelectorAll(".navbar a").forEach(link => {

  link.addEventListener("click", () => {

    navbar.classList.remove("active");
    menuToggle.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");

    document.body.classList.remove("menu-open");

  });

});


/* ENCABEZADO AL DESPLAZARSE */

const header = document.getElementById("header");

function updateHeader() {

  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }

}

window.addEventListener("scroll", updateHeader);


/* ANIMACIONES AL ENTRAR EN PANTALLA */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");

        observer.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => {
    observer.observe(element);
  });

} else {

  revealElements.forEach(element => {
    element.classList.add("visible");
  });

}


/* LUZ QUE SIGUE EL CURSOR */

const cursorGlow = document.querySelector(".cursor-glow");

if (cursorGlow && window.matchMedia("(pointer: fine)").matches) {

  window.addEventListener("mousemove", event => {

    cursorGlow.style.left = event.clientX + "px";
    cursorGlow.style.top = event.clientY + "px";

  });

}


/* BOTÓN VOLVER ARRIBA */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

  if (window.scrollY > 500) {

    backToTop.classList.add("show");

  } else {

    backToTop.classList.remove("show");

  }

});

backToTop.addEventListener("click", () => {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});


/* AÑO AUTOMÁTICO */

document.getElementById("year").textContent =
  new Date().getFullYear();


/* CONFIGURAR ENLACES DE WHATSAPP */

function configureWhatsApp() {

  const links = document.querySelectorAll(".whatsapp-contact");

  const validNumber = /^\d{10,15}$/.test(WHATSAPP_NUMBER);

  links.forEach(link => {

    if (validNumber) {

      const message = encodeURIComponent(WHATSAPP_MESSAGE);

      link.href =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

      link.target = "_blank";
      link.rel = "noopener noreferrer";

    } else {

      link.href = "#contacto";

      link.addEventListener("click", event => {

        event.preventDefault();

        alert(
          "Configura tu número de WhatsApp en el archivo script.js para activar este botón."
        );

      });

    }

  });

}

configureWhatsApp();


/* CONSULTA DIRECTA DEL PRODUCTO */

document.querySelectorAll(".whatsapp-product").forEach(button => {

  button.addEventListener("click", event => {

    event.preventDefault();

    const productNumber = WHATSAPP_NUMBER;

    if (!/^\d{10,15}$/.test(productNumber)) {

      alert(
        "Primero debes configurar el número de WhatsApp en script.js."
      );

      return;

    }

    const productMessage = encodeURIComponent(
      "Hola, estoy interesado en el Gel de Baño ZURDO. ¿Me pueden dar más información?"
    );

    window.open(
      `https://wa.me/${productNumber}?text=${productMessage}`,
      "_blank",
      "noopener,noreferrer"
    );

  });

});


/* EFECTO DE PROFUNDIDAD EN LAS TARJETAS */

const cards = document.querySelectorAll(".product-card, .benefit-card");

cards.forEach(card => {

  card.addEventListener("mouseenter", () => {
    card.style.transition = "transform 0.35s ease, box-shadow 0.35s ease";
  });

});


/* MENSAJE EN CONSOLA */

console.log(
  "%c ZURDO ",
  "background:#087bff;color:white;font-size:25px;font-weight:bold;padding:10px;"
);

console.log(
  "Bienvenido al sitio oficial de ZURDO."
);
                                             
