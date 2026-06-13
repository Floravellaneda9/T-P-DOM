let tarjeta = document.getElementById("tarjeta");
let btn = document.getElementById("btnToggle");

btn.addEventListener("click",() => {
    const estaOculto = tarjeta.classList.toggle("oculto");
    btn.textContent = estaOculto ? "Mostrar" : "Ocultar";


});