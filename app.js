const authForm = document.querySelector("#auth-form");
const nameField = document.querySelector("#name-field");
const confirmField = document.querySelector("#confirm-field");
const fullNameInput = document.querySelector("#full-name");
const passwordInput = document.querySelector("#password");
const confirmPasswordInput = document.querySelector("#confirm-password");
const submitButton = document.querySelector("#submit-button");
const modeToggle = document.querySelector("#mode-toggle");
const accountPrompt = document.querySelector("#account-prompt");
const forgotPasswordButton = document.querySelector("#forgot-password");
const formMessage = document.querySelector("#form-message");
const passwordToggle = document.querySelector("#password-toggle");
const assistantPanel = document.querySelector("#assistant-panel");
const assistantLauncher = document.querySelector("#assistant-launcher");
const emailInput = document.querySelector("#email");

let isCreatingAccount = false;
const rolePassword = "admin@12345678";

function showMessage(message, kind = "info") {
  formMessage.textContent = message;
  formMessage.dataset.kind = kind;
}

function setAccountMode(createAccount) {
  isCreatingAccount = createAccount;
  nameField.hidden = !createAccount;
  confirmField.hidden = !createAccount;
  fullNameInput.required = createAccount;
  confirmPasswordInput.required = createAccount;
  passwordInput.autocomplete = createAccount ? "new-password" : "current-password";
  document.querySelector("#welcome-title").textContent = createAccount
    ? "Create your account."
    : "Your wellbeing starts here.";
  document.querySelector(".intro").textContent = createAccount
    ? "A few details and your MediVerse space is ready."
    : "Sign in to continue to your personal healthcare space.";
  submitButton.firstChild.textContent = createAccount ? "Create account " : "Sign in ";
  accountPrompt.firstChild.textContent = createAccount
    ? "Already have an account? "
    : "New to MediVerse? ";
  modeToggle.textContent = createAccount ? "Sign in" : "Create an account";
  forgotPasswordButton.hidden = createAccount;
  showMessage("");
}

modeToggle.addEventListener("click", () => {
  setAccountMode(!isCreatingAccount);
});

authForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const selectedRole = authForm.elements.role.value;
  const email = emailInput.value.trim().toLowerCase();
  const emailParts = email.split("@");
  const localPart = emailParts[0] || "";
  const hasRoleEmail =
    emailParts.length === 2 &&
    emailParts[1] === "mediverse.com" &&
    localPart.startsWith(selectedRole);

  if (!selectedRole) {
    showMessage("Please select an account type.", "error");
    return;
  }

  if (!hasRoleEmail) {
    emailInput.setCustomValidity(
      `Use a ${selectedRole} email ending in @mediverse.com.`,
    );
    emailInput.reportValidity();
    return;
  }

  emailInput.setCustomValidity("");

  if (passwordInput.value !== rolePassword) {
    passwordInput.setCustomValidity("Use the demo password admin@12345678.");
    passwordInput.reportValidity();
    return;
  }

  passwordInput.setCustomValidity("");

  if (isCreatingAccount && passwordInput.value !== confirmPasswordInput.value) {
    confirmPasswordInput.setCustomValidity("Passwords do not match.");
    confirmPasswordInput.reportValidity();
    return;
  }

  confirmPasswordInput.setCustomValidity("");
  window.location.href =
    selectedRole === "doctor"
      ? "./doctor.html"
      : selectedRole === "patient"
        ? "./patient.html"
        : "./staff.html";
});

authForm.querySelectorAll('input[name="role"]').forEach((roleInput) => {
  roleInput.addEventListener("change", () => {
    emailInput.placeholder =
      roleInput.value === "doctor"
        ? "doctorname@mediverse.com"
        : `${roleInput.value}name@mediverse.com`;
  });
});

emailInput.addEventListener("input", () => {
  emailInput.setCustomValidity("");
});

passwordInput.addEventListener("input", () => {
  passwordInput.setCustomValidity("");
});

confirmPasswordInput.addEventListener("input", () => {
  confirmPasswordInput.setCustomValidity("");
});

forgotPasswordButton.addEventListener("click", () => {
  showMessage("Password recovery will be available when account services are connected.");
});

passwordToggle.addEventListener("click", () => {
  const isVisible = passwordInput.type === "text";
  passwordInput.type = isVisible ? "password" : "text";
  passwordToggle.setAttribute("aria-label", isVisible ? "Show password" : "Hide password");
  passwordToggle.setAttribute("aria-pressed", String(!isVisible));
});

function setAssistantOpen(isOpen) {
  assistantPanel.hidden = !isOpen;
  assistantLauncher.setAttribute("aria-expanded", String(isOpen));
  if (isOpen) {
    document.querySelector("#assistant-input").focus();
  }
}

assistantLauncher.addEventListener("click", () => {
  setAssistantOpen(assistantPanel.hidden);
});

document.querySelector("#assistant-close").addEventListener("click", () => {
  setAssistantOpen(false);
  assistantLauncher.focus();
});

document.querySelector("#assistant-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = document.querySelector("#assistant-input");
  if (!input.value.trim()) {
    input.focus();
    return;
  }

  showMessage("The MediVerse assistant is a visual preview and is not connected yet.");
  input.value = "";
  setAssistantOpen(false);
  assistantLauncher.focus();
});
