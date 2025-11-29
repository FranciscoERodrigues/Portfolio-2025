const button = document.getElementById("toggleDark");
const body = document.body;
const icon = document.querySelector(".icon");

button.addEventListener("click", () => {
    body.classList.toggle("dark-mode");

    if (body.classList.contains("dark-mode")) {
        icon.textContent = "☀️"; // modo escuro → mostra sol
    } else {
        icon.textContent = "🌙"; // modo claro → mostra lua
    }
});