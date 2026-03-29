const sello = document.getElementById("sello");
const carta = document.getElementById("carta");

sello.addEventListener("click", () => {
    carta.classList.toggle("abierta");
});