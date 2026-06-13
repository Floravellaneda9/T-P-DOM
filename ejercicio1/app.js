let titulo=document.getElementById("titulo");
let btn=document.getElementById("btn");

btn.addEventListener("click",()=>{
    titulo.textContent="bienvenido al dom";
    titulo.style.color="blue";
});
