// ================= MODAL =================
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

// ================= FORM =================
const form = document.getElementById("registerForm");
const result = document.getElementById("result");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const gender = document.getElementById("gender").value;

  if (name === "" || email === "" || gender === "") {
    alert("Semua field wajib diisi!");
    return;
  }

  result.innerHTML = `
    <h3>Data Pendaftaran</h3>
    <p><strong>Nama:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Jenis Kelamin:</strong> ${gender}</p>
  `;

  result.style.display = "block";
  modal.style.display = "none";
  form.reset();
});
