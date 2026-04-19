
const list = document.querySelector(".container");
const button = document.getElementById("button");

button.addEventListener("click", function () {
  if(input.value !== "" || input.value != " "){
    const input = document.getElementById("input");
    const li = document.createElement("li");
    li.textContent = "• " + input.value;
    list.appendChild(li);
    input.value = "";
  }
});
console.log("Works Fine!!");
