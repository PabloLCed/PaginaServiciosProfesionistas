
/* =========================================
   1. ELEMENTOS DEL DOCUMENTO
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const loginModal = document.getElementById("loginModal");
const loginTriggers = document.querySelectorAll("[data-open-login]");
const closeTriggers = document.querySelectorAll("[data-close-login]");

const loginForm = document.getElementById("loginForm");
const contactForm = document.getElementById("contactForm");

const loginFeedback = document.getElementById("loginFeedback");
const contactFeedback = document.getElementById("contactFeedback");

let previousFocus = null;


/* =========================================
   2. AÑO AUTOMÁTICO DEL FOOTER
========================================= */

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


/* =========================================
   3. MENÚ RESPONSIVO
========================================= */

if (menuToggle && navLinks) {

  // Abrir y cerrar el menú
  menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Cerrar menú" : "Abrir menú"
    );

  });


  // Cerrar el menú al seleccionar una sección
  navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

      navLinks.classList.remove("active");

      menuToggle.setAttribute("aria-expanded", "false");

      menuToggle.setAttribute("aria-label", "Abrir menú");

    });

  });


  // Cerrar el menú al seleccionar iniciar sesión
  loginTriggers.forEach(button => {

    button.addEventListener("click", () => {

      navLinks.classList.remove("active");

      menuToggle.setAttribute("aria-expanded", "false");

    });

  });

}


/* =========================================
   4. MODAL DE INICIO DE SESIÓN
========================================= */

// Función para abrir el modal
function openLoginModal() {

  if (!loginModal) return;

  previousFocus = document.activeElement;

  loginModal.classList.add("active");

  loginModal.setAttribute("aria-hidden", "false");

  loginModal.removeAttribute("inert");

  document.body.style.overflow = "hidden";

  const emailInput = loginModal.querySelector('input[type="email"]');

  if (emailInput) {
    emailInput.focus();
  }

}


// Función para cerrar el modal
function closeLoginModal() {

  if (!loginModal) return;

  loginModal.classList.remove("active");

  loginModal.setAttribute("aria-hidden", "true");

  loginModal.setAttribute("inert", "");

  document.body.style.overflow = "";

  if (previousFocus && typeof previousFocus.focus === "function") {
    previousFocus.focus();
  }

}


// Asignar apertura a todos los botones de inicio de sesión
loginTriggers.forEach(button => {

  button.addEventListener("click", openLoginModal);

});


// Asignar cierre a los botones y al fondo del modal
closeTriggers.forEach(button => {

  button.addEventListener("click", closeLoginModal);

});


// Cerrar modal con Escape
document.addEventListener("keydown", event => {

  if (
    event.key === "Escape" &&
    loginModal &&
    loginModal.classList.contains("active")
  ) {

    closeLoginModal();

  }

});


/* =========================================
   5. FORMULARIO DE CONTACTO
========================================= */

if (contactForm) {

  contactForm.addEventListener("submit", event => {

    event.preventDefault();

    if (!contactForm.checkValidity()) {

      contactForm.reportValidity();

      return;

    }

    contactFeedback.textContent =
      "Los datos son válidos. El formulario todavía no está conectado a un servicio de envío.";

    contactFeedback.className = "form-feedback";

    contactFeedback.setAttribute("role", "status");

  });

}


/* =========================================
  6. FORMULARIO DE INICIO DE SESIÓN
========================================= */

if (loginForm) {

  loginForm.addEventListener("submit", event => {

    event.preventDefault();

    if (!loginForm.checkValidity()) {

      loginForm.reportValidity();

      return;

    }

    loginFeedback.textContent =
      "El inicio de sesión todavía no está habilitado. Próximamente podrás acceder a tu cuenta.";

    loginFeedback.className = "form-feedback";

    loginFeedback.setAttribute("role", "status");

  });

}
