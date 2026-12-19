const status = document.querySelector("#page-status");

document.querySelectorAll("[data-action]").forEach((button) => {
  button.addEventListener("click", () => {
    status.textContent = button.dataset.action;
  });
});

const patientQuery = document.querySelector("#patient-query");
if (patientQuery) {
  patientQuery.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && patientQuery.value.trim()) {
      status.textContent = `Searching MediVerse for: ${patientQuery.value.trim()}`;
      patientQuery.value = "";
    }
  });
}
