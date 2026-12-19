// Runs in the browser and handles mobile navigation, project dialogs, and contact previews.
const mobileMenu = document.querySelector("#mobile-menu");
const mobileMenuToggle = mobileMenu.querySelector("summary");
const projectDialog = document.querySelector("#project-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogCategory = document.querySelector("#dialog-category");
const dialogImage = document.querySelector("#dialog-image");
const dialogDescription = document.querySelector("#dialog-description");

// Close the menu and move keyboard focus to the chosen section. The anchor handles scrolling.
mobileMenu.addEventListener("click", (event) => {
  const link = event.target.closest("a[href^='#']");
  if (!link) return;

  const section = document.querySelector(link.hash);
  section.setAttribute("tabindex", "-1");
  mobileMenu.open = false;
  section.focus({ preventScroll: true });
});

// Dismiss the menu on an outside click or Escape. Escape returns focus to the toggle.
document.addEventListener("click", (event) => {
  if (!mobileMenu.contains(event.target)) {
    mobileMenu.open = false;
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobileMenu.open) {
    mobileMenu.open = false;
    mobileMenuToggle.focus();
  }
});

// Fill the shared dialog with the selected project card's details.
document.querySelectorAll("[data-project]").forEach((button) => {
  button.addEventListener("click", () => {
    const project = button.closest("article");
    const image = project.querySelector("img");

    dialogTitle.textContent = button.textContent.trim();
    dialogCategory.textContent = project.querySelector("p").textContent;
    dialogImage.src = image.currentSrc || image.src;
    dialogImage.alt = image.alt;
    dialogDescription.textContent = button.dataset.description;

    projectDialog.showModal();
  });
});

// Preview the form fields on the page and keep the entries in the browser.
const contactForm = document.querySelector("#contact-form");
const contactPreview = document.querySelector("#contact-preview");
const contactPreviewSender = document.querySelector("#contact-preview-sender");
const contactPreviewMessage = document.querySelector("#contact-preview-message");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = new FormData(contactForm);

  contactPreviewSender.textContent = `${fields.get("name")} · ${fields.get("email")}`;
  contactPreviewMessage.textContent = fields.get("message");
  contactPreview.hidden = false;
  contactPreview.focus();
});

// Enable the button once the local preview handler is ready.
contactForm.querySelector("button[type='submit']").disabled = false;
