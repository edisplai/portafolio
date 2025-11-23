const abrir = document.querySelector("#abrirMenu");
const cerrar = document.querySelector("#cerrarMenu");
const nav = document.querySelector("#nav");

abrir.addEventListener("click", () => {
    nav.classList.add("visible");
})
cerrar.addEventListener("click", () => { 
    nav.classList.remove("visible");
});