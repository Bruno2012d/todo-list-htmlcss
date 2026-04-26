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
const toggle = document.querySelectorAll("#list li.active");
function updateCounter(){
  const total = document.querySelectorAll("#list li").length;
  const done = document.querySelectorAll("#list li.active").length;
  setTimeout(updateCounter, 0);
  counter.textContent = `Already Done ${done}/${total}`;
}
button.addEventListener("click", function () {
  if(input.value.trim() != ""){
    const li = document.createElement("li");
    li.textContent = input.value;
    li.addEventListener("click", function() {
      li.classList.toggle("active");
    })
    list.appendChild(li);
    input.value = "";
    updateCounter();
  }
});
counter.textContent = `Already Done ${li.classList.contains("active")}/${list.lenght}`;
console.log("Works Fine!!");
