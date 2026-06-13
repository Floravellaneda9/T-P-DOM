let nombre = document.getElementById("nombre");
let btn = document.getElementById("btn");
let aviso = document.getElementById("aviso");
let lista = document.getElementById("lista");

btn.addEventListener("click",()=> {
    let li = document.createElement("li");
    li.textContent = nombre.value;
    lista.appendChild(li);
    nombre.value = "";
    aviso.textContent = "";
    li.innerHTML += `<button id="eliminar">Eliminar</button>`;

    let eliminarBtn = li.querySelector("#eliminar");
    eliminarBtn.addEventListener("click", () => {
        lista.removeChild(li);
    });
});
    
    