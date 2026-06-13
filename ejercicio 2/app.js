let cuadrado=document.getElementById("cuadrado");
let btnrojo=document.getElementById("rojo");
let btnamarillo=document.getElementById("amarillo");
let btnverde=document.getElementById("verde");  

btnrojo.addEventListener("click", ()=>{
    cuadrado.style.backgroundColor="red";
});
btnamarillo.addEventListener("click", ()=>{
    cuadrado.style.backgroundColor="yellow";
});
btnverde.addEventListener("click", ()=>{
    cuadrado.style.backgroundColor="green";
});