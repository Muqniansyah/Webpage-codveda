// DROPDOWN
const dropdown = document.getElementById("dropdown");
const dropdownResult = document.getElementById("dropdownResult");

dropdown.addEventListener("change", function () {
  dropdownResult.textContent = "You selected: " + this.value;
});

// MODAL
const modal = document.getElementById("modal");
const openModal = document.getElementById("openModal");
const closeModal = document.getElementById("closeModal");

openModal.addEventListener("click", () => {
  modal.style.display = "block";
});

closeModal.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

// FORM VALIDATION
const form = document.getElementById("contactForm");
const message = document.getElementById("formMessage");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();

  if (name === "" || email === "") {
    message.style.color = "red";
    message.textContent = "Please fill in all fields!";
  } else {
    message.style.color = "green";
    message.textContent = "Form submitted successfully!";
    form.reset();
  }
});
