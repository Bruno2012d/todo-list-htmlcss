//IMPORTANTE 
//Cosas para anotar en el cuadernillo:
//funcion classList: sirve para agregar elementos creados con 
//javascript a el archivo css para editarlo
//Ej: e.classList.toggle()*pende y apaga: (va alternando, 
//si esta activo y e apaga y si esta apagado se prende)
//    e.classList.remove() *eliminia
//    e.classList.add() *añade
//    e.classList.contains() * comprueba si una classList esta activa
const list = document.getElementById("list")
const container = document.querySelector(".container");
const button = document.getElementById("button");
const input = document.getElementById("input")
const counter = document.getElementById("counter");
button.addEventListener("click", function () {
  if(input.value.trim() != ""){
    const li = document.createElement("li");
    li.textContent = input.value;
    li.addEventListener("click", function() {
      li.classList.toggle("things");
    })
    list.appendChild(li);
    input.value = "";
  }
});
console.log("Works Fine!!");
