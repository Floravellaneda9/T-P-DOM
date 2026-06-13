let usuario=document.getElementById("usuario");
let contraseña=document.getElementById("contraseña");
let btn=document.getElementById("btn");
let mensaje=document.getElementById("mensaje");

const usuarioValido="flore";
const contraseñaValida="1234";

usuario.addEventListener("input", ()=>{
    mensaje.textContent="";
});

contraseña.addEventListener("input", ()=>{
    mensaje.textContent="";
});


btn.addEventListener("click", ()=>{
    if(usuario.value ==="" || contraseña.value ===""){
        alert("Por favor, complete todos los campos");
        mensaje.textContent="Por favor, complete todos los campos";
        mensaje.style.color="red";
    } else if(usuario.value === usuarioValido && contraseña.value === contraseñaValida){
        alert("Bienvenido");
        mensaje.textContent="Bienvenido";
        mensaje.style.color="green";
    } else {
        alert("Usuario o contraseña incorrectos");
        mensaje.textContent="Usuario o contraseña incorrectos";
        mensaje.style.color="red";
    }
});