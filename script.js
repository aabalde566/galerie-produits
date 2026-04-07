const button = document.getElementById("toggle");

button.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    button.textContent = "☀️ Mode clair";
  } else {
    button.textContent = "🌙 Mode sombre";
  }
});