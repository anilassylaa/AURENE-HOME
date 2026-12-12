script.js

document.addEventListener("DOMContentLoaded", () => {

  const menuButton = document.querySelector(
    "[data-menu-button], .menu-toggle, #menu-toggle"
  );
  const menu = document.querySelector(
    "[data-menu], .nav-links, #nav-links"
  );

  if (menuButton && menu) {
    menuButton.addEventListener("click", () => {
      const isOpen = menu.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menu.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
      });
    });
  }


  document.querySelectorAll("[data-gallery]").forEach((gallery) => {
    const images = [...gallery.querySelectorAll("[data-gallery-image]")];
    const previous = gallery.querySelector("[data-gallery-prev]");
    const next = gallery.querySelector("[data-gallery-next]");
    let current = 0;

    if (!images.length) return;

    function showImage(index) {
      current = (index + images.length) % images.length;

      images.forEach((image, imageIndex) => {
        image.hidden = imageIndex !== current;
      });
    }

    previous?.addEventListener("click", () => showImage(current - 1));
    next?.addEventListener("click", () => showImage(current + 1));

    showImage(0);
  });

  document.querySelectorAll("[data-password-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      const targetId = button.getAttribute("data-password-toggle");
      const passwordInput = document.getElementById(targetId);

      if (!passwordInput) return;

      const showPassword = passwordInput.type === "password";
      passwordInput.type = showPassword ? "text" : "password";
      button.textContent = showPassword ? "Fshehe" : "Shfaq";
      button.setAttribute("aria-label", showPassword ? "Fshehe fjalëkalimin" : "Shfaq fjalëkalimin");
    });
  });

  document.querySelectorAll("[data-auth-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const message = form.querySelector("[data-form-message]");
      const email = form.querySelector('input[type="email"]');
      const password = form.querySelector('input[name="password"]');
      const confirmPassword = form.querySelector(
        'input[name="confirmPassword"]'
      );

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      if (password && password.value.length < 8) {
        showMessage(message, "Fjalëkalimi duhet t’i ketë së paku 8 karaktere.", true);
        password.focus();
        return;
      }

      if (confirmPassword && password.value !== confirmPassword.value) {
        showMessage(message, "Fjalëkalimet nuk përputhen.", true);
        confirmPassword.focus();
        return;
      }

      const formType = form.dataset.authForm;

      if (formType === "register") {
        showMessage(message, "Formulari u plotësua saktë. Lidhe regjistrimin me serverin.", false);
      } else {
        showMessage(message, "Formulari u plotësua saktë. Lidhe kyçjen me serverin.", false);
      }

      console.log("Formulari u validua për:", email?.value);
    });
  });

  function showMessage(element, text, isError) {
    if (!element) {
      alert(text);
      return;
    }

    element.textContent = text;
    element.classList.toggle("error", isError);
    element.classList.toggle("success", !isError);
  }
});